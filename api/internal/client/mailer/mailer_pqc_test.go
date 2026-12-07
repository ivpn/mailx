package mailer

import (
	"bytes"
	"net/mail"
	"strings"
	"testing"

	"github.com/ProtonMail/gopenpgp/v3/constants"
	"github.com/ProtonMail/gopenpgp/v3/crypto"
	"github.com/ProtonMail/gopenpgp/v3/profile"
	"ivpn.net/email/api/internal/model"
)

// Recipients can add IETF post-quantum OpenPGP keys (v6, ML-KEM + X25519/X448), and
// forwards must be encrypted to them in both PGP/MIME and PGP/Inline.
func TestForward_PostQuantumKeys(t *testing.T) {
	keys := []struct {
		name  string
		level int8
	}{
		{"ML-KEM-768+X25519", constants.StandardSecurity},
		{"ML-KEM-1024+X448", constants.HighSecurity},
	}

	for _, k := range keys {
		t.Run(k.name, func(t *testing.T) {
			key, err := crypto.PGPWithProfile(profile.PQC()).KeyGeneration().AddUserId("Test", "real@domain.com").New().GenerateKeyWithSecurity(k.level)
			if err != nil {
				t.Fatalf("GenerateKeyWithSecurity() error = %v", err)
			}
			publicKey, err := key.GetArmoredPublicKey()
			if err != nil {
				t.Fatalf("GetArmoredPublicKey() error = %v", err)
			}

			t.Run("PGP/MIME", func(t *testing.T) {
				rcp := model.Recipient{Email: "real@domain.com", PGPEnabled: true, PGPKey: publicKey}
				parsed := writeForward(t, rcp)

				if ct := parsed.Header.Get("Content-Type"); !strings.HasPrefix(ct, "multipart/encrypted") {
					t.Fatalf("Content-Type = %q, want PGP/MIME", ct)
				}
				parts := leafParts(t, parsed.Header.Get("Content-Type"), "", parsed.Body)
				if len(parts) != 2 {
					t.Fatalf("got %d parts, want 2", len(parts))
				}
				inner := decryptWith(t, key, parts[1].data, crypto.Armor)
				for _, want := range []string{"<p>Deals</p>", `filename="deals.pdf"`} {
					if !strings.Contains(inner, want) {
						t.Errorf("decrypted message doesn't contain %q", want)
					}
				}
			})

			t.Run("PGP/Inline", func(t *testing.T) {
				rcp := model.Recipient{Email: "real@domain.com", PGPEnabled: true, PGPKey: publicKey, PGPInline: true}
				parsed := writeForward(t, rcp)

				parts := leafParts(t, parsed.Header.Get("Content-Type"), parsed.Header.Get("Content-Transfer-Encoding"), parsed.Body)
				if len(parts) != 3 {
					t.Fatalf("got %d parts, want the body and 2 attachments", len(parts))
				}
				if body := decryptWith(t, key, parts[0].data, crypto.Armor); !strings.Contains(body, "attachment-1.pdf.pgp: deals.pdf") {
					t.Errorf("decrypted body = %q, want the attachment note", body)
				}
				if got := decryptWith(t, key, parts[1].data, crypto.Bytes); got != "%PDF-1.4" {
					t.Errorf("attachment decrypts to %q, want %q", got, "%PDF-1.4")
				}
			})
		})
	}
}

func writeForward(t *testing.T, rcp model.Recipient) *mail.Message {
	t.Helper()

	var buf bytes.Buffer
	if _, err := buildRulesForwardMessage(t, testRulesRawEmail, "Shop", rcp, model.Settings{}, model.RuleOutcome{}).WriteTo(&buf); err != nil {
		t.Fatalf("WriteTo() error = %v", err)
	}
	parsed, err := mail.ReadMessage(&buf)
	if err != nil {
		t.Fatalf("mail.ReadMessage() error = %v", err)
	}
	return parsed
}
