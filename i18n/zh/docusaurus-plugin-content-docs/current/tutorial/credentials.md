# 授权凭据

授权凭据保存 Certimate 连接其他服务时使用的身份验证信息，例如账号密码、接口密钥或 API 令牌。

打开**授权凭据**，按用途选择标签页，再点击**新建授权**。选择提供商，填写所需字段，然后点击**提交**。找不到提供商时，点击**浏览插件市场**并[安装对应的插件](./plugins.md)。内置集成和插件示例见[提供商参考](../reference/providers.md)。

## 测试连接 {#test-connection}

提供商支持连接测试时，授权表单会显示**测试连接**。新建授权时可先测试再保存。对于已保存的凭据，打开**编辑授权**并点击**测试连接**，即可检查已保存的配置。修改连接设置后，再点击**测试连接**即可检查表单中的当前值。测试不会保存修改。点击**提交**或**保存更改**才会保存。

- **连接测试通过**表示服务在测试中接受了凭据。要确认指定 DNS 区域或部署目标的操作权限，请运行使用该凭据的工作流。
- **连接测试未通过**表示某项检查发现了问题，例如服务拒绝认证、Certimate 无法连接服务，或 TLS 校验失败。可查看**连接**、**认证**和**诊断信息**定位问题。
- **连接测试无法判定**表示 Certimate 无法确定凭据是否有效。测试探针权限不足、服务超时或返回异常时，都可能出现此结果。
- 如果没有看到**测试连接**，请确认提供商是否支持该功能。对于插件提供的集成，请检查对应插件是否已安装并更新。

测试通知渠道时，先保存凭据，再打开**编辑授权**，在修改表单前点击**测试通知**。Certimate 会向配置的目标发送一条测试通知。

---

## 如何获取提供商的授权凭证？ {#how-to-retrieve-providers-credentials}

### 阿里云 {#aliyun-credentials}

如何获取请参考阿里云[官方用户手册](https://help.aliyun.com/zh/ram/user-guide/create-an-accesskey-pair)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - 使用系统策略：
    - `AliyunDNSFullAccess`
  - 使用自定义策略：
    - `alidns:DescribeDomains`
    - `alidns:DescribeDomainRecords`
    - `alidns:AddDomainRecord`
    - `alidns:UpdateDomainRecord`
    - `alidns:DeleteDomainRecord`
- 部署证书：
  - 使用系统策略：
    - `AliyunYundunCertFullAccess`
    - 相应服务或资源的读写权限。
  - 使用自定义策略：
    - `yundun-cert:ListUserCertificateOrder`
    - `yundun-cert:GetUserCertificateDetail`
    - `yundun-cert:UploadUserCertificate`
    - 相应服务或资源的读写权限。

### 腾讯云 {#tencentcloud-credentials}

如何获取请参考腾讯云[官方用户手册](https://cloud.tencent.com/document/product/598/40488)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - 使用系统策略：
    - `QcloudDNSPodFullAccess`
  - 使用自定义策略：
    - `dnspod:CreateRecord`
    - `dnspod:ModifyRecord`
    - `dnspod:DeleteRecord`
- 部署证书：
  - 使用系统策略：
    - `QcloudSSLFullAccess`
    - 相应服务或资源的读写权限。
  - 使用自定义策略：
    - `ssl:DescribeCertificates`
    - `ssl:DescribeCertificate`
    - `ssl:DescribeCertificateDetail`
    - `ssl:UploadCertificate`
    - 相应服务或资源的读写权限。

### 华为云 {#huaweicloud-credentials}

如何获取请参考华为云[官方用户手册](https://support.huaweicloud.com/usermanual-ca/ca_01_0003.html)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - 使用系统策略：
    - `DNSFullAccess`
  - 使用自定义策略：
    - `dns:zone:list`
    - `dns:recordset:list`
    - `dns:recordset:get`
    - `dns:recordset:create`
    - `dns:recordset:update`
    - `dns:recordset:delete`
- 部署证书：
  - 使用系统策略：
    - `SCMFullAccess`
    - 相应服务或资源的读写权限。
  - 使用自定义策略：
    - `scm:cert:list`
    - `scm:cert:get`
    - `scm:cert:download`
    - `scm:cert:upload`
    - 相应服务或资源的读写权限。

### 火山引擎 {#volcengine-credentials}

如何获取请参考火山引擎[官方用户手册](https://www.volcengine.com/docs/6291/65568)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - 使用系统策略：
    - `DNSFullAccess`
  - 使用自定义策略：
    - `dns:ListZones`
    - `dns:CreateRecord`
    - `dns:UpdateRecord`
    - `dns:DeleteRecord`
- 部署证书：
  - 使用系统策略：
    - `SSLFullAccess`
    - 相应服务或资源的读写权限。
  - 使用自定义策略：
    - `ImportCertificate`
    - 相应服务或资源的读写权限。

### AWS {#aws-credentials}

如何获取请参考 AWS [官方用户手册](https://docs.aws.amazon.com/zh_cn/IAM/latest/UserGuide/id_credentials_access-keys.html)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - `route53:ListHostedZones`
  - `route53:ListHostedZonesByName`
  - `route53:GetHostedZone`
  - `route53:ListResourceRecordSets`
  - `route53:ChangeResourceRecordSets`
  - `route53:GetChange`
- 部署证书：
  - `acm:ListCertificates`
  - `acm:GetCertificate`
  - `acm:ImportCertificate`
  - 相应服务或资源的读写权限。

### Azure {#azure-credentials}

如何获取请参考 Azure [官方用户手册](https://learn.microsoft.com/zh-cn/azure/azure-monitor/logs/api/register-app-for-token)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - `Microsoft.Network/dnsZones/read`
  - `Microsoft.Network/dnsZones/TXT/*`
- 部署证书：
  - `Microsoft.KeyVault/vaults/certificates/read`
  - `Microsoft.KeyVault/vaults/certificates/write`
  - 相应服务或资源的读写权限。

### Google Cloud {#googlecloud-credentials}

如何获取请参考 GCP [官方用户手册](https://docs.cloud.google.com/iam/docs/keys-create-delete?hl=zh-cn)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - 使用系统策略：
    - `DnsRecordSetAdmin`
  - 使用自定义策略：
    - `dns.changes.create`
    - `dns.changes.get`
    - `dns.changes.list`
    - `dns.resourceRecordSets.create`
    - `dns.resourceRecordSets.update`
    - `dns.resourceRecordSets.delete`
    - `dns.resourceRecordSets.list`
    - `dns.managedZones.get`
    - `dns.managedZones.list`

### Oracle Cloud {#oraclecloud-credentials}

如何获取请参考 OCI [官方用户手册](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/apisigningkey.htm)。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - `dns-zones`
  - `dns-records`

### Cloudflare {#cloudflare-credentials}

请参考以下流程获取：

1. 登录 Cloudflare 控制台，进入控制台域名管理页面。
2. 点击账号头像，依次点击「我的个人资料」->「API 令牌」->「创建令牌」，选择使用「编辑区域 DNS」模板。
3. 配置权限，并填入域名后，点击“继续”按钮。

必要的最小化权限：

- 申请证书（DNS-01 质询）：
  - `Zone / Zone / Read`
  - `Zone / DNS / Edit`
