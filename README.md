<p align="center">
  <a href="https://apmwebsite.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="https://apmwebsite.vercel.app/release/v12/logo-dark.png"><img alt="APM" src="https://apmwebsite.vercel.app/release/v12/logo-light.png" width="140"></picture></a>
</p>

<h1 align="center">APM for Chrome<br><sub>Fill logins, one-time codes and passkeys from your APM vault.</sub></h1>

<p align="center">
  <a href="https://github.com/apms-org/extension/releases/latest"><picture><source media="(prefers-color-scheme: dark)" srcset="https://apmwebsite.vercel.app/release/v12/extension-dark.png"><img alt="Download the Chrome extension" src="https://apmwebsite.vercel.app/release/v12/extension-light.png" height="44"></picture></a>
</p>

<p align="center">
  <a href="https://apmwebsite.vercel.app"><b>Website</b></a> &nbsp;·&nbsp; <a href="https://apmwebsite.vercel.app/docs/extension"><b>Docs</b></a> &nbsp;·&nbsp; <a href="https://apmwebsite.vercel.app/docs/extension/privacy-and-permissions"><b>Privacy</b></a> &nbsp;·&nbsp; <a href="https://github.com/apms-org/cli"><b>pm</b></a>
</p>

The extension never opens `vault.dat` and never holds your master password or a passkey's private key. It asks the APM app, or `pm`, on your own computer, and that does the decrypting and signing.

<table>
<tr>
<td width="50%" align="center" valign="top">
<h3>Fill from the field</h3>
<p>A menu under the login field with the logins for this site.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-autofill.png"><img alt="Fill from the field" src="https://apmwebsite.vercel.app/release/v12/x-autofill.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>This site</h3>
<p>Fill, copy a username or password, or save a new login.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-popup-site.png"><img alt="This site" src="https://apmwebsite.vercel.app/release/v12/x-popup-site.png" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<h3>Save as you sign in</h3>
<p>APM offers to save new logins and changed passwords.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-save.png"><img alt="Save as you sign in" src="https://apmwebsite.vercel.app/release/v12/x-save.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>Passkeys</h3>
<p>Created and signed by APM. The extension never sees the private key.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-passkey.png"><img alt="Passkeys" src="https://apmwebsite.vercel.app/release/v12/x-passkey.png" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<h3>One-time codes</h3>
<p>Live codes, searchable, one click to copy.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-popup-codes.png"><img alt="One-time codes" src="https://apmwebsite.vercel.app/release/v12/x-popup-codes.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>Your whole vault</h3>
<p>Search every item and filter by type or space.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-popup-vault.png"><img alt="Your whole vault" src="https://apmwebsite.vercel.app/release/v12/x-popup-vault.png" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<h3>Generator</h3>
<p>Passwords, passphrases and PINs with a strength rating.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-popup-generator.png"><img alt="Generator" src="https://apmwebsite.vercel.app/release/v12/x-popup-generator.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>Connection</h3>
<p>Pairs with the desktop app, or starts <code>pm</code> when the app is closed.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-settings.png"><img alt="Connection" src="https://apmwebsite.vercel.app/release/v12/x-settings.png" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<h3>Autofill settings</h3>
<p>Choose what appears on pages and how websites match.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-settings-autofill.png"><img alt="Autofill settings" src="https://apmwebsite.vercel.app/release/v12/x-settings-autofill.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>Passkey settings</h3>
<p>Turn passkeys on or off and show them in the login menu.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-settings-passkeys.png"><img alt="Passkey settings" src="https://apmwebsite.vercel.app/release/v12/x-settings-passkeys.png" width="100%"></a>
</td>
</tr>
<tr>
<td width="50%" align="center" valign="top">
<h3>Security settings</h3>
<p>No filling on plain HTTP or in other sites' frames unless you allow it.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-settings-security.png"><img alt="Security settings" src="https://apmwebsite.vercel.app/release/v12/x-settings-security.png" width="100%"></a>
</td>
<td width="50%" align="center" valign="top">
<h3>Shortcuts</h3>
<p>Open, fill, generate and lock from the keyboard.</p>
<a href="https://apmwebsite.vercel.app/release/v12/x-settings-shortcuts.png"><img alt="Shortcuts" src="https://apmwebsite.vercel.app/release/v12/x-settings-shortcuts.png" width="100%"></a>
</td>
</tr>
</table>

## Install

1. Download [`apm-extension-12.0.0.zip`](https://github.com/apms-org/extension/releases/download/v12.0.0/apm-extension-12.0.0.zip) and unzip it into a folder you will keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select that folder.
4. Open the APM app, or run `pm extension link` once, and confirm the pairing code.

You need APM 12 on the same computer. Works in Chrome, Edge, Brave, Arc, Vivaldi and Chromium.

## Firefox

The Firefox build of the same extension is waiting for Mozilla's review. Its source is in [`firefox/`](firefox).

## Develop

```sh
git clone https://github.com/apms-org/extension.git
cd extension/chrome
pnpm install
pnpm build   # writes dist/
pnpm test
```

See [`chrome/README.md`](chrome/README.md) for how pairing and native messaging work.

## License

[GPL-3.0](LICENSE)
