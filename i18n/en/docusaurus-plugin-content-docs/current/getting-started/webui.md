# WebUI

## First startup {#web-ui}

1. Start Certimate and find the one-time installer token in the terminal or container logs. For Docker Compose, run `docker compose logs certimate`.
2. Open `http://127.0.0.1:8090` in your browser. If you changed the listening address, use the configured address.
3. On the setup page, enter the token, administrator email, and password. Use a password between 10 and 72 characters long.
4. Click **Initialize administrator**, then sign in with the new account.

The token expires after 30 minutes. If it expires, restart the uninitialized instance and check the startup log for a new token.

An instance with an administrator opens the sign-in page. When upgrading, sign in with your existing account.

![Certimate v0.5 administrator setup page](/gh/installer-v05.en.png)

## Console navigation {#navigation}

- **Workflows** is where you create, run, and inspect certificate automation.
- **Certificates** shows stored certificates, validity, and renewal status.
- **Credentials** stores connection settings for DNS, deployment, and notification providers.
- **ACME** manages certificate authorities, accounts, and shared configuration.
- **Plugins** is where you install provider plugins.
- **Settings** includes account security, appearance, persistence, and diagnostics.

## Browser support {#browser-support}

Use Chrome 128 or later, or another browser that supports the same web features.
