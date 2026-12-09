# Providers

Certimate v0.5 uses a provider for each operation. The same service can use different providers for DNS challenges, certificate deployment, and cleanup. For example, Cloudflare DNS is built in, and an official plugin deploys certificates to the Cloudflare edge.

**Built-in** providers ship with Certimate. **Official plugins** are distributed through the Certimate marketplace and show the **Official distribution** label. [Install the plugin](../tutorial/plugins.md#install) before using its provider. See the [official plugin catalog](../official-plugins/) for the full list and searchable plugin IDs.

## After upgrading from v0.4 {#after-upgrading}

Plugins now provide some previously built-in DNS-01, deployment, notification, and certificate cleanup providers. Before you run a workflow again, install the required plugins and check the providers and credentials in its nodes and notification channels. Certimate resolves supported legacy provider IDs after the corresponding plugin loads. See [Migrate to v0.5](../migrations/migrate-to-v0-5.md).

## DNS-01 challenge {#supported-dns-providers}

**Built-in.** Alibaba Cloud DNS, Alibaba Cloud ESA in NS mode, Tencent Cloud DNSPod, Tencent Cloud EdgeOne in NS mode, AWS Route 53, AWS Lightsail, Azure DNS, and Cloudflare.

**Official plugins.** Examples include Huawei Cloud DNS, Volcano Engine DNS, ACME-DNS, RFC 2136 dynamic updates, and custom HTTP endpoints for ACME challenges. See [official DNS-01 plugins](../official-plugins/#dns).

### What if my domain registrar isn't listed? {#unlisted-domain-registrars}

DNS-01 uses the service that hosts your authoritative DNS records. If that service has no suitable provider, change your domain's authoritative name servers or delegate the ACME challenge through a CNAME record to a supported DNS service. You can also run an ACME-DNS service and install the `acmedns-dns` plugin.

## HTTP-01 challenge {#supported-http-providers}

**Built-in.** Local hosts, remote hosts over SSH, FTP, and S3-compatible object storage.

## Certificate deployment {#supported-hosting-providers}

**Built-in.** The table lists the deployment targets that ship with Certimate.

| Platform | Built-in deployment targets |
| --- | --- |
| Hosts and general interfaces | Local hosts, remote hosts over SSH with SFTP or SCP, FTP, S3-compatible object storage, and Webhook |
| Alibaba Cloud | OSS, CDN, DCDN, ESA, ESA SaaS Manager, ALB, CLB, NLB, WAF, Anti-DDoS Pro, ApsaraVideo Live, ApsaraVideo VOD, Function Compute, API Gateway, Global Accelerator, MSE, and separate options to upload to or deploy through Certificate Management Service (CAS) |
| Tencent Cloud | COS, CDN, ECDN, EdgeOne, EdgeOne Makers (formerly EdgeOne Pages), CLB, WAF, Anti-DDoS Pro, CSS, VOD, SCF, TSE, GAAP, GA2, and separate options to upload, deploy, or update through SSL Certificate Service |
| AWS | ACM, IAM, CloudFront, ALB, CLB, NLB, API Gateway, and Amplify |
| Azure | Key Vault |

Local and SSH deployment can run scripts to reload services after deployment. Presets include reloading Nginx, binding certificates in Windows IIS, and replacing Synology DSM certificates.

**Official plugins.** Examples include 1Panel, Kubernetes Secret, Cloudflare Edge Certificates, and Huawei Cloud CDN. See [official certificate deployment plugins](../official-plugins/#deploy).

## Notifications {#supported-notification-channels}

**Built-in.** Email (SMTP) and Webhook. Webhook supports custom requests and presets such as Bark, Gotify, and ntfy.

**Official plugins.** Dedicated channels include DingTalk, Lark, WeCom, Slack, and Telegram. Bark, Gotify, and ntfy also have dedicated notification plugins. See [official notification plugins](../official-plugins/#notify).

## ACME certificate authorities {#supported-certificate-authorities}

**Built-in.** Let's Encrypt production and staging, Actalis, DigiCert, GlobalSign Atlas, Google Trust Services, LiteSSL, Sectigo, SSL.com, and ZeroSSL. Use the custom ACME option to connect to another ACME v2 directory. See the [ACME guide](../tutorial/acme.md).

## Certificate cleanup {#supported-purge-providers}

**Official plugins.** To remove expired certificates, install the plugin for the service that stores them. Alibaba Cloud CAS, AWS ACM, Azure Key Vault, and Tencent Cloud SSL Certificate Service each have a cleanup plugin. See [official certificate cleanup plugins](../official-plugins/#purge).

## More providers {#more-providers}

The [official plugin catalog](../official-plugins/) lists plugins and their IDs by operation. The [plugin marketplace](../tutorial/plugins.md) shows the versions and platforms available for installation. The provider picker in a workflow or credential form shows the options available in your instance.
