# Credentials

Credentials store the authentication details Certimate uses to connect to other services, such as usernames and passwords, API keys, or tokens.

Open **Credentials**, choose the tab for how you'll use the credential, and select **Create credential**. Choose a provider, fill in its fields, and select **Submit**. If you can't find the provider, use **Browse marketplace** and [install the corresponding plugin](./plugins.md). See the [provider reference](../reference/providers.md) for built-in options and examples of plugins.

## Test a connection {#test-connection}

When the provider supports connection testing, **Test connection** appears in the credential form. You can test a new credential before saving it. For a saved credential, open **Edit** and select **Test connection** to check its saved configuration. After changing the connection settings, select **Test connection** again to check the values currently in the form. Testing leaves the saved credential untouched. Use **Submit** or **Save changes** to keep the values.

- **Connection test passed** means that the service accepted the credential during the check. Verify permissions for the actual DNS zone or deployment target by running the workflow that uses it.
- **Connection test failed** means a check found a problem, such as rejected authentication, a service Certimate couldn't reach, or a TLS verification error. Use the **Connectivity**, **Authentication**, and **Diagnostics** details to identify what to fix.
- **Connection test inconclusive** means Certimate couldn't determine whether the credential was valid. This can happen if the test was denied access to its probe, the service timed out, or the service returned an unexpected error.
- If **Test connection** is missing, check whether the provider supports the test. For a plugin-based provider, check that its plugin is installed and up to date.

To test a notification channel, save the credential, reopen it for editing, and select **Test notify** before making any edits. This sends a test notification to the configured destination.

---

## How to retrieve provider's credentials? {#how-to-retrieve-providers-credentials}

### Alibaba Cloud {#aliyun-credentials}

Please refer to the [official user manual](https://www.alibabacloud.com/help/en/acr/create-and-obtain-an-accesskey-pair).

Least privileges:

- Request certificates (DNS-01 challenge):
  - Use system policy:
    - `AliyunDNSFullAccess`
  - Use custom policy:
    - `alidns:DescribeDomains`
    - `alidns:DescribeDomainRecords`
    - `alidns:AddDomainRecord`
    - `alidns:UpdateDomainRecord`
    - `alidns:DeleteDomainRecord`
- Deploy certificates:
  - Use system policy:
    - `AliyunYundunCertFullAccess`
    - Full access to the related services or resources.
  - Use custom policy:
    - `yundun-cert:ListUserCertificateOrder`
    - `yundun-cert:GetUserCertificateDetail`
    - `yundun-cert:UploadUserCertificate`
    - Full access to the related services or resources.

### Tencent Cloud {#tencentcloud-credentials}

Please refer to the [official user manual](https://cloud.tencent.com/document/product/598/40488?lang=en).

Least privileges:

- Request certificates (DNS-01 challenge):
  - Use system policy:
    - `QcloudDNSPodFullAccess`
  - Use custom policy:
    - `dnspod:CreateRecord`
    - `dnspod:ModifyRecord`
    - `dnspod:DeleteRecord`
- Deploy certificates:
  - Use system policy:
    - `QcloudSSLFullAccess`
    - Full access to the related services or resources.
  - Use custom policy:
    - `ssl:DescribeCertificates`
    - `ssl:DescribeCertificate`
    - `ssl:DescribeCertificateDetail`
    - `ssl:UploadCertificate`
    - Full access to the related services or resources.

### Huawei Cloud {#huaweicloud-credentials}

Please refer to the [official user manual](https://support.huaweicloud.com/intl/en-us/usermanual-ca/ca_01_0003.html).

Least privileges:

- Request certificates (DNS-01 challenge):
  - Use system policy:
    - `DNSFullAccess`
  - Use custom policy:
    - `dns:zone:list`
    - `dns:recordset:list`
    - `dns:recordset:get`
    - `dns:recordset:create`
    - `dns:recordset:update`
    - `dns:recordset:delete`
- Deploy certificates:
  - Use system policy:
    - `SCMFullAccess`
    - Full access to the related services or resources.
  - Use custom policy:
    - `scm:cert:list`
    - `scm:cert:get`
    - `scm:cert:download`
    - `scm:cert:upload`
    - Full access to the related services or resources.

### Volc Engine {#volcengine-credentials}

Please refer to the [official user manual](https://www.volcengine.com/docs/6291/65568).

Least privileges:

- Request certificates (DNS-01 challenge):
  - Use system policy:
    - `DNSFullAccess`
  - Use custom policy:
    - `dns:ListZones`
    - `dns:CreateRecord`
    - `dns:UpdateRecord`
    - `dns:DeleteRecord`
- Deploy certificates:
  - Use system policy:
    - `SSLFullAccess`
    - Full access to the related services or resources.
  - Use custom policy:
    - `ImportCertificate`
    - Full access to the related services or resources.

### AWS {#aws-credentials}

Please refer to the [official user manual](https://docs.aws.amazon.com/en_us/IAM/latest/UserGuide/id_credentials_access-keys.html)。

Least privileges:

- Request certificates (DNS-01 challenge):
  - `route53:ListHostedZones`
  - `route53:ListHostedZonesByName`
  - `route53:GetHostedZone`
  - `route53:ListResourceRecordSets`
  - `route53:ChangeResourceRecordSets`
  - `route53:GetChange`
- Deploy certificates:
  - `acm:ListCertificates`
  - `acm:GetCertificate`
  - `acm:ImportCertificate`
  - Full access to the related services or resources.

### Azure {#azure-credentials}

Please refer to the [official user manual](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/api/register-app-for-token)。

Least privileges:

- Request certificates (DNS-01 challenge):
  - `Microsoft.Network/dnsZones/read`
  - `Microsoft.Network/dnsZones/TXT/*`
- Deploy certificates:
  - `Microsoft.KeyVault/vaults/certificates/read`
  - `Microsoft.KeyVault/vaults/certificates/write`
  - Full access to the related services or resources.

### Google Cloud {#googlecloud-credentials}

Please refer to the [official user manual](https://docs.cloud.google.com/iam/docs/keys-create-delete/)。

Least privileges:

- Request certificates (DNS-01 challenge):
  - Use system policy:
    - `DnsRecordSetAdmin`
  - Use custom policy:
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

Please refer to the [official user manual](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/apisigningkey.htm)。

Least privileges:

- Request certificates (DNS-01 challenge):
  - `dns-zones`
  - `dns-records`

### Cloudflare {#cloudflare-credentials}

Please refer to the following process to obtain:

1. Log in to the Cloudflare console.
2. Click on the account avatar, then click on "My Profile" -> "API Tokens" -> "Create Token", and select to use the "Edit zone DNS" template.
3. Add permission, fill in your domain names, then click the "Continue" button.

Least privileges:

- Request certificates (DNS-01 challenge):
  - `Zone / Zone / Read`
  - `Zone / DNS / Edit`
