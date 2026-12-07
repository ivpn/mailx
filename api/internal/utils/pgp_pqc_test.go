package utils

import (
	"bytes"
	"regexp"
	"strings"
	"testing"

	"github.com/ProtonMail/go-crypto/openpgp/packet"
	"github.com/ProtonMail/gopenpgp/v3/constants"
	"github.com/ProtonMail/gopenpgp/v3/crypto"
	"github.com/ProtonMail/gopenpgp/v3/profile"
	gomail "ivpn.net/email/api/internal/utils/gomail.v2"
)

// pgpKeyFormat is a recipient key format and how mail encrypted to it must look.
type pgpKeyFormat struct {
	name       string
	profile    *profile.Custom
	level      int8
	keyVersion int
	algo       packet.PublicKeyAlgorithm
	pkeskVer   int
	seipdVer   int
}

var pgpKeyFormats = []pgpKeyFormat{
	// Classic keys must keep getting SEIPD v1, which every OpenPGP client can read
	{"v4 Curve25519", profile.Default(), constants.StandardSecurity, 4, packet.PubKeyAlgoECDH, 3, 1},
	{"v6 X25519 (RFC 9580)", profile.RFC9580(), constants.StandardSecurity, 6, packet.PubKeyAlgoX25519, 6, 2},
	{"v6 ML-KEM-768+X25519", profile.PQC(), constants.StandardSecurity, 6, packet.PubKeyAlgoMlkem768X25519, 6, 2},
	{"v6 ML-KEM-1024+X448", profile.PQC(), constants.HighSecurity, 6, packet.PubKeyAlgoMlkem1024X448, 6, 2},
}

func generatePGPKey(t *testing.T, f pgpKeyFormat) *crypto.Key {
	t.Helper()

	key, err := crypto.PGPWithProfile(f.profile).KeyGeneration().AddUserId("test", "test@example.com").New().GenerateKeyWithSecurity(f.level)
	if err != nil {
		t.Fatalf("GenerateKeyWithSecurity() error = %v", err)
	}
	if key.GetVersion() != f.keyVersion {
		t.Fatalf("key version = %d, want %d", key.GetVersion(), f.keyVersion)
	}
	return key
}

func armoredPublicKey(t *testing.T, key *crypto.Key) string {
	t.Helper()

	public, err := key.GetArmoredPublicKey()
	if err != nil {
		t.Fatalf("GetArmoredPublicKey() error = %v", err)
	}
	return public
}

// checkPGPMessage checks the message's key and data packets, then that the key decrypts it to want.
func checkPGPMessage(t *testing.T, f pgpKeyFormat, key *crypto.Key, data []byte, want string) {
	t.Helper()

	var pkesk *packet.EncryptedKey
	var seipd *packet.SymmetricallyEncrypted
	r := packet.NewReader(bytes.NewReader(data))
	for seipd == nil {
		p, err := r.Next()
		if err != nil {
			t.Fatalf("reading packets: %v", err)
		}
		switch v := p.(type) {
		case *packet.EncryptedKey:
			pkesk = v
		case *packet.SymmetricallyEncrypted:
			seipd = v
		}
	}
	if pkesk == nil {
		t.Fatal("no public-key encrypted session key packet")
	}
	if pkesk.Algo != f.algo || pkesk.Version != f.pkeskVer {
		t.Errorf("PKESK = v%d algorithm %d, want v%d algorithm %d", pkesk.Version, pkesk.Algo, f.pkeskVer, f.algo)
	}
	if seipd.Version != f.seipdVer {
		t.Errorf("SEIPD = v%d, want v%d", seipd.Version, f.seipdVer)
	}

	dec, err := crypto.PGP().Decryption().DecryptionKey(key).New()
	if err != nil {
		t.Fatalf("Decryption() error = %v", err)
	}
	res, err := dec.Decrypt(data, crypto.Bytes)
	if err != nil {
		t.Fatalf("Decrypt() error = %v", err)
	}
	if got := res.String(); !strings.Contains(got, want) {
		t.Errorf("decrypted = %q, want it to contain %q", got, want)
	}
}

func dearmorPGPMessage(t *testing.T, armored string) []byte {
	t.Helper()

	msg, err := crypto.NewPGPMessageFromArmored(armored)
	if err != nil {
		t.Fatalf("NewPGPMessageFromArmored() error = %v", err)
	}
	return msg.Bytes()
}

func TestIsValidPGPPublicKey_KeyFormats(t *testing.T) {
	for _, f := range pgpKeyFormats {
		t.Run(f.name, func(t *testing.T) {
			key := generatePGPKey(t, f)

			if !IsValidPGPPublicKey(armoredPublicKey(t, key)) {
				t.Error("public key rejected")
			}
			private, err := key.Armor()
			if err != nil {
				t.Fatalf("Armor() error = %v", err)
			}
			if IsValidPGPPublicKey(private) {
				t.Error("private key accepted")
			}
		})
	}
}

var pgpMIMEArmorRe = regexp.MustCompile(`(?s)-----BEGIN PGP MESSAGE-----.*?-----END PGP MESSAGE-----`)

func TestEncrypt_KeyFormats(t *testing.T) {
	for _, f := range pgpKeyFormats {
		t.Run(f.name, func(t *testing.T) {
			key := generatePGPKey(t, f)
			public := armoredPublicKey(t, key)

			t.Run("PGP/Inline", func(t *testing.T) {
				armored, err := EncryptWithPGPInline("inline body", public)
				if err != nil {
					t.Fatalf("EncryptWithPGPInline() error = %v", err)
				}
				checkPGPMessage(t, f, key, dearmorPGPMessage(t, armored), "inline body")
			})

			t.Run("attachment", func(t *testing.T) {
				data, err := EncryptFileWithPGP([]byte("%PDF-1.4 attachment"), public)
				if err != nil {
					t.Fatalf("EncryptFileWithPGP() error = %v", err)
				}
				checkPGPMessage(t, f, key, data, "%PDF-1.4 attachment")
			})

			t.Run("PGP/MIME", func(t *testing.T) {
				orig := gomail.NewMessage()
				orig.SetHeader("Subject", "Hello")
				orig.SetBody("text/plain", "mime body")
				em, err := EncryptWithPGPMIME(orig, "alias@mailx.net", "Sender", "Hello", "real@example.com", public)
				if err != nil {
					t.Fatalf("EncryptWithPGPMIME() error = %v", err)
				}
				var buf bytes.Buffer
				if _, err := em.WriteTo(&buf); err != nil {
					t.Fatalf("WriteTo() error = %v", err)
				}
				armored := pgpMIMEArmorRe.Find(buf.Bytes())
				if armored == nil {
					t.Fatal("no PGP message in the PGP/MIME body")
				}
				data := dearmorPGPMessage(t, strings.ReplaceAll(string(armored), "\r\n", "\n"))
				checkPGPMessage(t, f, key, data, "mime body")
			})
		})
	}
}
