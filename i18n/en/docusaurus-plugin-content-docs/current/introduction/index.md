# Introduction

:::note
You are reading the documentation for Certimate v0.5! The content may not be applicable to previous versions.
:::

An open-source and free self-hosted SSL certificates ACME tool, automates the full-cycle of issuance, deployment, renewal, and monitoring visually.

- **Self-hosted**: Private deployment. All data is stored locally, to ensure data privacy and security.
- **Cross Platforms**: Compatible with various operating systems, including Windows/Linux/macOS.
- **Zero Dependencies**: No need to install databases, runtimes, or any frameworks. Ready to use out of the box.
- **Low Resource Usage**: Extremely lightweight, requiring only ~20 MB of memory.
- **Easy to Use**: Automates certificate management with a visual workflow — all with just a few simple configurations.

---

## 💡 Features {#features}

- Flexible workflow orchestration, fully automation from certificate application to deployment.
- Supports requesting single/multiple/wildcard domain certificates, IP address certificates, with options for RSA or ECC key.
- Supports DNS-01 challenge and HTTP-01 challenge both.
- Supports various certificate formats such as PEM, PFX, JKS.
- Connect to DNS services through built-in providers and plugins. See [Supported DNS providers](../reference/providers.md#supported-dns-providers).
- Deploy certificates to destinations such as Kubernetes, CDNs, WAFs, and load balancers. See [Supported deployment providers](../reference/providers.md#supported-hosting-providers).
- Supports multiple notification channels including email, Discord, Slack, Telegram, DingTalk, Feishu, WeCom, and more.
- Supports multiple ACME CAs including Let's Encrypt, Actalis, Google Trust Services, SSL.com, ZeroSSL, and more.
- More features waiting to be discovered.

---

## 🚀 Quick Start {#quick-start}

**Run Certimate in 1 minute!**

Download a v0.5 build or pre-release build from [GitHub Releases](https://github.com/certimate-go/certimate/releases). Extract it and run the following command:

```bash
./certimate serve
```

Visit `http://127.0.0.1:8090` in your browser.

On first startup with an empty data directory, get the one-time installer token from the log and [initialize the administrator in the WebUI](../getting-started/webui.md#web-ui).

---

## 🖥️ Screenshot {#screenshot}

See the [WebUI guide](../getting-started/webui.md).

---

## 😖 Something missing? {#somthing-missing}

This website provides the full user manual for the project, and can be used as a reference. If you feel that there's anything missing, please let us know or [raise a Pull Request](https://github.com/certimate-go/docs/pulls) to add it.
