<template>
    <div class="container mx-auto max-w-screen-lg sm:p-10 p-5">
        <p class="py-5">
            <button @click="goBack" class="flex items-center gap-2">
                <i class="icon arrow-left-line icon-accent"></i>
                Back
            </button>
        </p>
        <h1>Mailx FAQ</h1>
        <p class="text-sm">Last updated: 7 December 2026</p>

        <h2>Aliases: How do I add an email alias?</h2>
        <p>Click the 'Aliases' tab on the left side of the page.</p>
        <p>Click the 'New Alias' button on the top-right of the page, then choose an option.</p>
        <p>Add an optional 'Description' and one or more 'Recipients' from the list.</p>
        <p>Expand 'Custom settings' to select the 'Format' (Words, Random, or UUID), 'Domain', and optional 'From name'.</p>
        <p>Click the 'Create and copy to clipboard' button to add the alias to your account.</p>

        <h2>Aliases: What is a Wildcard Alias?</h2>
        <p>A 'Wildcard Alias' offers a way to use one address to receive mail for virtually infinite aliases.  If access to the Internet is not available and an alias is required, remember the Wildcard suffix and add an on-the-fly prefix to create a valid email alias.</p>
        <p>Note: The 'Wildcard Alias' limit per domain is two.</p>
        <p>To create a 'Wildcard Alias', navigate to the 'Wildcard' page, and click the 'New Wildcard' button.</p>
        <p>Choose an 'Alias separator' - 'Period (.)' (default) or 'Plus (+)' - and an easy to remember suffix, and add an optional 'Description' and optional 'From name'.  Select one or more 'Recipient(s)', and choose the 'Domain'.</p>
        <p>Click the 'Create and copy to clipboard' button to add the alias to your account.</p>
        <p>To make use of the 'Wildcard Alias', add a prefix to your alias using the separator you chose.  For example, with the 'Period (.)' separator, use 'dentist' plus your 'Wildcard Alias' address for an instant alias: dentist.remember_this@domain. With the 'Plus (+)' separator, use: dentist+remember_this@domain</p>

        <h2>Aliases: How do I send a message using as email alias?</h2>
        <p>On the 'Aliases' page, choose an alias, and click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Send' option.</p>
        <p>In the 'To email:' field, enter the email address for your intended recipient.</p>
        <p>Click the 'Show address' button, and click the address to copy it.</p>
        <p>In your preferred mail client or webmail system associated with a verified 'Recipient' email address, send your message to this email address.</p>
        <p>Your recipient will see the alias, and your real email address remains private.</p>

        <h2>Aliases: How do I change the email alias properties after it has been created?</h2>
        <p>On the 'Aliases' page, choose an alias, and click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Edit' option.</p>
        <p>Update the optional 'Description', optional 'From name', and/or the 'Recipient(s)' list, then click the 'Save' button.</p>

        <h2>Account: What happens if my account expires?</h2>
        <p>Your Mailx account enters limited access mode. Existing aliases continue to forward email as normal with no time limit. You cannot create new aliases, wildcard aliases, or recipients.</p>
        <p>To restore full access, you need to add time to your IVPN account.</p>
        <p>You can delete your account at any time, including in limited access mode. Deleting your account permanently removes all aliases, recipients, and associated data.</p>

        <h2>Aliases: How do I delete an alias?</h2>
        <p>On the 'Aliases' page, choose an alias, and click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Delete' option.</p>
        <p>A confirmation box will appear.  Click 'OK' to delete the alias, or click 'Cancel'.</p>

        <h2>Aliases: What happens to deleted aliases?</h2>
        <p>A deleted email alias can be restored within 90 days. During this period, the alias remains inactive and cannot forward emails. This is a privacy feature to prevent any access, intentional or otherwise, to incoming messages associated with any deleted alias.</p>
        <p>In Aliases list, use the "Show: Active | Deleted | All" button to filter aliases by their status.</p>

        <h2>Aliases: How do I stop an alias from receiving messages?</h2>
        <p>On the 'Aliases' page, choose an alias, and toggle the 'Status' switch to the left position.</p>
        <p>The switch's background becomes gray.  Incoming messages will be blocked.</p>

        <hr>

        <h2>Recipients: How do I add a new recipient email address?</h2>
        <p>Click the 'Recipients' tab on the left side of the page.</p>
        <p>Click the 'New Recipient' button on the top-right of the page, then choose an option.</p>
        <p>Mailx supports 10 recipient addresses, and each address needs to be verified.  Unverified recipients will not receive any forwarded emails, and will be deleted after seven days.</p>

        <h2>Recipients: How does the PGP option work?</h2>
        <p>Adding a PGP public key to a Recipient mail address enables PGP encryption between the Mailx forwarding server and your real email inbox.  This increases the level of privacy for forwarded messages against the access level of your mail provider.  A mail provider has full access to all email messages, and the value of PGP-encrypted content is significantly less than plain text content.</p>
        <p>PGP encryption is not available for outgoing/Send messages, or replies.</p>
        <p>Note: This option does not provide end-to-end encryption (E2EE) for email messages from their source (i.e. original sender) to the destination (i.e. your real inbox).</p>

        <h2>Recipients: How do I enable the PGP option for forwarded messages?</h2>
        <p>Add a PGP key to a recipient address via the 'Recipients' tab.</p>
        <p>Click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Add PGP Key' option.  Paste the public key, and click the 'Add PGP Public Key' button to confirm.</p>
        <p>Toggle the 'Encryption' switch ON or OFF to govern whether forwarded messages are encrypted or not between the Mailx server and your inbox.</p>

        <h2>Recipients: Which PGP keys are supported?</h2>
        <p>Any OpenPGP public key that can encrypt, including RSA and ECC (Curve25519) keys, and the newer v6 keys (RFC 9580).</p>
        <p>Post-quantum keys that follow the IETF OpenPGP standard are also supported: ML-KEM-768+X25519 and ML-KEM-1024+X448.  Forwarded messages are then encrypted with these post-quantum algorithms.</p>
        <p>Limitations:</p>
        <ul class="list-disc pl-6 leading-7">
            <li>Post-quantum keys created with GnuPG 2.5 use a different format (LibrePGP) and are not supported.</li>
            <li>To read messages encrypted to a post-quantum key, your mail app must support post-quantum keys.  Many mail apps don't support them yet.</li>
            <li>Private, expired and revoked keys, and keys that can only sign, are rejected.</li>
            <li>Only PGP encryption is available.  Other formats, such as age, are not supported.</li>
        </ul>

        <h2>Recipients: How do I remove a PGP key?</h2>
        <p>Click the 'Recipients' tab on the left side of the page.</p>
        <p>Click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Delete PGP Key' option.</p>
        <p>A confirmation box will appear.  Click 'OK' to delete the key, or click 'Cancel'.</p>

        <h2>Recipients: How do I delete a recipient email address?</h2>
        <p>Click the 'Recipients' tab on the left side of the page.</p>
        <p>Click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Delete' option.</p>
        <p>A confirmation box will appear.  Click 'OK' to delete the recipient, or click 'Cancel'.</p>

        <hr>

        <h2>Blocklist: What is the Blocklist?</h2>
        <p>The 'Blocklist' lets you stop unwanted senders from reaching you.  Emails from a blocked email address or domain are discarded before they are forwarded to your recipients.</p>
        <p>The blocklist applies to all aliases on your account, including wildcard and catch-all aliases.  It only affects incoming emails - sending and replying from your aliases is not affected.</p>
        <p>Senders are not notified when their emails are blocked.</p>

        <h2>Blocklist: How do I block a sender?</h2>
        <p>Click the 'Blocklist' tab on the left side of the page.</p>
        <p>Choose 'Email' to block a single address (e.g. name@example.com), or 'Domain' to block every address at that domain (e.g. example.com).  Enter the value and click the 'Add to blocklist' button.</p>
        <p>Blocking a domain also blocks all of its subdomains.  For example, blocking 'example.com' also blocks emails from 'mail.example.com'.  Values are not case-sensitive.</p>
        <p>Note: The blocklist limit is 1,000 entries.</p>

        <h2>Blocklist: How do I see how many emails were blocked?</h2>
        <p>The 'Blocked' column on the 'Blocklist' page shows how many emails each entry has blocked.  This counter is always on and does not require diagnostics.</p>
        <p>Blocked emails are also included in the 'Blocks' stats of the alias they were sent to, on the 'Aliases' page.</p>
        <p>To see the details of each blocked email (sender, alias, and the matching blocklist entry), enable 'Diagnostics' on the 'Settings' page.  Blocked emails will then be listed on the 'Diagnostics' page, where diagnostic logs are kept for 7 days.  Emails blocked while diagnostics was disabled are not listed.</p>

        <h2>Blocklist: How do I unblock a sender?</h2>
        <p>On the 'Blocklist' page, choose an entry, and click the ellipsis menu button under the 'Actions' column on the right side.  Click the 'Delete' option.</p>
        <p>A confirmation box will appear.  Click 'OK' to remove the entry, or click 'Cancel'.</p>
        <p>Emails from this sender will be forwarded again from then on.  Emails that were blocked earlier are not stored and cannot be recovered.</p>

        <hr>

        <h2>Browser extension: Where can I download the Mailx browser extension?</h2>
        <p>The Mailx browser extension is available for:</p>
        <ul class="list-disc pl-6 leading-7 [&>li]:mb-2">
            <li><a target="_blank" rel="noopener noreferrer" href="https://chromewebstore.google.com/detail/mailx/ogdmgaidomgkpefdgciobijgbobjmkpk">Chrome</a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="https://addons.mozilla.org/en-US/firefox/addon/mailx/">Firefox</a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="https://microsoftedge.microsoft.com/addons/detail/mailx/bpddflmpdckdchojiejdngkgphjgpjai">Edge</a></li>
        </ul>

        <hr>

        <h2>Account: How do I delete my account?</h2>
        <p>Click the 'Account' tab on the left side of the page.</p>
        <p>Click the 'Delete Account' button at the bottom of the page.</p>
        <p>A confirmation windows will appear.  Entering an 8-symbol code is required for confirmation.  After entering the code, click the 'Delete Account' button.  A 'Cancel' button is also available on this confirmation window.</p>

        <br>

        <Footer />
    </div>
</template>

<script setup lang="ts">
import Footer from './Footer.vue'
import { useGoBack } from '../lib/useGoBack.ts'

const goBack = useGoBack()
</script>

<style scoped>
h2 {
    @apply mt-12;
}

p {
    @apply leading-7;
}

hr {
    @apply my-10;
}
</style>