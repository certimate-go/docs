# 提供商

Certimate v0.5 按操作选择提供商。同一服务的 DNS 质询、证书部署和过期证书清除可能分别使用不同的提供商。例如，Cloudflare DNS 是内置提供商，Cloudflare 边缘证书部署由官方插件提供。

**内置**提供商随 Certimate 一起安装。**官方插件**由 Certimate 官方市场分发，需要在[插件市场](../tutorial/plugins.md#install)安装，市场卡片带有**官方分发**标记。完整名单和可用于搜索的标识见[官方插件目录](../official-plugins/)。

## 从 v0.4 升级后 {#after-upgrading}

部分原内置的 DNS-01、部署、通知和证书清除提供商已改由插件提供。重新运行工作流前，先安装对应插件，再检查节点和通知渠道所用的提供商及授权凭据。Certimate 会在对应插件加载后解析支持的旧提供商标识。参见[迁移到 v0.5](../migrations/migrate-to-v0-5.md)。

## DNS-01 质询 {#supported-dns-providers}

**内置。** 阿里云云解析 DNS、阿里云 ESA（NS 模式）、腾讯云 DNSPod、腾讯云 EdgeOne（NS 模式）、AWS Route 53、AWS Lightsail、Azure DNS 和 Cloudflare。

**官方插件。** 华为云云解析 DNS、火山引擎 DNS、ACME-DNS、RFC 2136 动态更新和自定义 ACME 质询 HTTP 接口等。参见[官方 DNS-01 插件](../official-plugins/#dns)。

### 我的域名注册商不在清单内？ {#unlisted-domain-registrars}

DNS-01 使用托管权威 DNS 记录的服务商。如果该服务商缺少适用的提供商，可更换域名的权威名称服务器，或通过 CNAME 将 ACME 质询委派给受支持的 DNS 服务。也可以部署 ACME-DNS 服务并安装 `acmedns-dns` 插件。

## HTTP-01 质询 {#supported-http-providers}

**内置。** 本地主机、远程 SSH 主机、FTP 和 S3 兼容对象存储。

## 证书部署 {#supported-hosting-providers}

**内置。** 下表按平台列出 Certimate 自带的部署目标。

| 平台 | 内置部署目标 |
| --- | --- |
| 主机和通用接口 | 本地主机、远程 SSH 主机（SFTP 或 SCP）、FTP、S3 兼容对象存储、Webhook |
| 阿里云 | OSS、CDN、DCDN、ESA、ESA SaaS 管理器、ALB、CLB、NLB、WAF、DDoS 高防、直播、视频点播、函数计算、API 网关、全球加速、MSE、上传证书到数字证书管理服务（CAS）、通过 CAS 部署证书 |
| 腾讯云 | COS、CDN、ECDN、EdgeOne、EdgeOne Makers（原 EdgeOne Pages）、CLB、WAF、DDoS 高防、CSS、VOD、SCF、TSE、GAAP、GA2、上传证书到 SSL 证书服务、通过 SSL 证书服务部署或更新证书 |
| AWS | ACM、IAM、CloudFront、ALB、CLB、NLB、API Gateway、Amplify |
| Azure | Key Vault |

本地主机和远程 SSH 主机支持用脚本在部署后重载服务。可用预设包括重载 Nginx、绑定 Windows IIS 证书和替换群晖 DSM 证书。

**官方插件。** 1Panel、Kubernetes Secret、Cloudflare 边缘证书和华为云 CDN 等。参见[官方证书部署插件](../official-plugins/#deploy)。

## 通知 {#supported-notification-channels}

**内置。** 邮件（SMTP）和 Webhook。Webhook 可以自定义请求内容，也提供 Bark、Gotify 和 ntfy 等预设。

**官方插件。** 钉钉、飞书、企业微信、Slack 和 Telegram 等专用渠道。Bark、Gotify 和 ntfy 也有独立的通知插件。参见[官方通知插件](../official-plugins/#notify)。

## ACME 证书颁发机构 {#supported-certificate-authorities}

**内置。** Let's Encrypt（生产与测试环境）、Actalis、DigiCert、GlobalSign Atlas、Google Trust Services、LiteSSL、Sectigo、SSL.com 和 ZeroSSL。自定义 ACME 可接入其他 ACME v2 目录。参见 [ACME 指南](../tutorial/acme.md)。

## 过期证书清除 {#supported-purge-providers}

**官方插件。** 清除过期证书时，为存放证书的服务安装对应插件。阿里云 CAS、AWS ACM、Azure Key Vault 和腾讯云 SSL 证书服务各有清除插件。参见[官方过期证书清除插件](../official-plugins/#purge)。

## 更多提供商 {#more-providers}

[官方插件目录](../official-plugins/)可按操作查找插件名称和标识。[插件市场](../tutorial/plugins.md)显示当前可安装的版本和平台支持情况。工作流或授权表单中的提供商列表会显示实例当前可用的选项。
