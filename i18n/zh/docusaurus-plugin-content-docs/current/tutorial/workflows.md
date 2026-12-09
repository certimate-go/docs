# 工作流

工作流由一组自动执行证书任务的节点组成。每次运行都从「开始」节点出发，按编排依次申请证书、部署证书或发送通知。分支条件和节点执行结果决定接下来进入哪些分支。

## 创建和发布工作流 {#create-and-publish}

1. 在「工作流」中点击「新建工作流」。你可以创建空白工作流、[使用内置模板](./workflow-templates.md)，或[导入编排](#export-and-import)。
2. 在「流程编排」中点击「添加节点」，插入操作或分支。打开每个节点，填写表单后点击「保存更改」。对于依赖提供商的节点，选择提供商，按需选择匹配的[授权凭据](./credentials.md)，并填写提供商要求的字段。若提供商由插件提供，请先安装相应的[插件](./plugins.md)。
3. 点击「发布更改」，发布草稿后即可运行。若提示有节点配置未完成，请打开相应节点并补全。如果要放弃草稿并恢复到上一次发布的版本，请在流程编排菜单中选择「回退更改」。

---

## 节点 {#nodes}

以下名称与工作流编辑器中的节点选项对应。

### 开始 {#start-node}

每个工作流都从唯一的「开始」节点出发。将「触发方式」设为「手动触发」可按需运行，设为「定时触发」可配置自动运行。

定时触发时，可在「执行计划」中设置间隔天数和执行时间，也可点击「切换到 CRON 表达式」填写五段式表达式。执行计划中的间隔从每月 1 号开始计算。实际运行以服务器时区为准，工作流需要先发布并启用。

以下示例设置为每天 01:10 运行。

```yaml
id: "uniqueid"
type: "start"
name: "开始"
config:
  trigger: "scheduled"
  triggerCron: "10 1 * * *"
```

### 结束 {#end-node}

「结束」节点会终止本次工作流运行。工作流最外层以此节点结尾。在分支内到达「结束」节点时，也会终止整个工作流。

```yaml
id: "uniqueid"
type: "end"
name: "结束"
```

### 申请签发证书 {#applying-certificate-node}

向证书颁发机构（CA）申请证书。选择标识符类型后填写域名或 IP 地址，并设置验证方式、CA 和续期策略。表单会根据所选验证方式和提供商展示对应字段。如果 DNS-01 提供商由插件提供，请先安装相应的[提供商插件](./plugins.md)。

以下示例使用 DNS-01 验证申请域名证书。

```yaml
id: "uniqueid"
type: "bizApply"
name: "申请"
config:
  challengeType: "dns-01"
  contactEmail: "admin@certimate.me"
  domains: "*.certimate.me;certimate.me"
  identifier: "domain"
  keyAlgorithm: "EC256"
  keySource: "auto"
  caProvider: "letsencrypt"
  nameservers: "1.1.1.1;8.8.8.8"
  provider: "cloudflare"
  providerAccessId: "accessid"
  skipBeforeExpiryDays: 30
```

### 上传自有证书 {#uploading-certificate-node}

载入已有的证书和私钥，供部署节点使用。在「上传来源」中，可以选择「表单」填写内容、「本地路径」读取 Certimate 服务器可访问的文件，或「URL 路径」从服务器可访问的 URL 获取文件。

以下示例使用本地路径。

```yaml
id: "uniqueid"
type: "bizUpload"
name: "上传"
config:
  source: "local"
  certificate: "/path/to/your-cert.pem"
  privateKey: "/path/to/your-key.pem"
```

### 监控网站证书 {#monitoring-certificate-node}

通过 HTTPS 检查网站实际提供的证书。配置主机地址和端口，按需填写 TLS 连接使用的域名或请求路径。后续条件分支可利用证书到期信息发送告警。

```yaml
id: "uniqueid"
type: "bizMonitor"
name: "监控"
config:
  host: "www.certimate.me"
  port: 443
```

### 部署证书到 ... {#deploying-certificate-node}

将证书部署到托管服务。在「待部署证书」中选择前面的「申请签发证书」或「上传自有证书」节点。选择主机提供商和所需的授权凭据，再填写部署目标的设置。部分部署提供商需要安装相应的[插件](./plugins.md)。

```yaml
id: "uniqueid"
type: "bizDeploy"
name: "部署"
config:
  certificateOutputNodeId: "applynodeid"
  provider: "aliyun-cdn"
  providerAccessId: "accessid"
  providerConfig:
    domain: "www.certimate.me"
    region: "cn-hangzhou"
  skipOnLastSucceeded: true
```

### 清除过期证书 {#purging-certificate-node}

使用清除插件删除托管服务中的过期证书条目。选择目标范围和授权凭据，并设置证书过期后至少保留几天。参见[清除过期证书](./certificate-cleanup.md)。

### 推送通知 {#notifying-node}

通过指定通知渠道发送消息。选择通知渠道和所需的授权凭据后，填写收件人或推送目标、主题和内容。

```yaml
id: "uniqueid"
type: "bizNotify"
name: "通知"
config:
  subject: "[Certimate] 警告"
  message: "你的工作流运行失败！"
  provider: "email"
  providerAccessId: "accessid"
  providerConfig:
    receiverAddress: "admin@certimate.me"
  skipOnAllPrevSkipped: true
```

### 延迟等待 {#delay-node}

将流程暂停指定的「等待时间」，单位为秒。

```yaml
id: "uniqueid"
type: "delay"
name: "延迟"
config:
  wait: 60
```

### 并行/条件分支 {#parallel-conditional-branch-node}

每个分支可单独设置「分支进入条件」。Certimate 按顺序检查各个分支，并执行所有满足条件的分支。某个分支失败时，Certimate 会继续检查其余分支，再报告错误。

- 留空则无条件进入分支。
- 选中「满足以下所有条件 (AND)」时，每个条件都成立才进入分支。
- 选中「满足以下任一条件 (OR)」时，至少一个条件成立即可进入分支。

```yaml
id: "uniqueid"
type: "condition"
name: "并行"
blocks:
  - id: "subuniqueid1"
    type: "branchBlock"
    name: "分支 1"
    blocks: []
  - id: "subuniqueid2"
    type: "branchBlock"
    name: "分支 2"
    blocks: []
  - id: "subuniqueid3"
    type: "branchBlock"
    name: "分支 3"
    blocks: []
```

### 执行结果分支 {#execution-result-branch-node}

Certimate 先运行 **Try** 分支。若其中一个节点失败，则停止该分支并进入「执行失败分支」。例如，可以在失败分支中添加「推送通知」，报告证书申请或部署错误。**Try** 分支成功时，流程继续执行分支之后的节点。

```yaml
id: "uniqueid"
type: "tryCatch"
name: "尝试执行…"
blocks:
  - id: "subuniqueid1"
    type: "tryBlock"
    name: ""
    blocks: []
  - id: "subuniqueid2"
    type: "catchBlock"
    name: "若执行失败…"
    blocks: []
```

---

## 运行 {#executions}

### 手动运行 {#execute-workflows-manually}

打开已发布的工作流，点击「运行」。如果有尚未发布的更改，确认窗口会询问是否按最近一次发布的版本运行。要测试草稿，请先点击「发布更改」。

### 自动运行 {#execute-workflows-automatically}

新工作流默认未启用。将「开始」节点设为「定时触发」，设置执行计划并发布，再点击「启用」即可定时运行。点击「停用」可停止后续定时运行。

### 查看运行结果和日志 {#view-run-results-and-logs}

打开工作流的「运行历史」，在相应记录中选择「查看详情」。先查看运行状态和触发方式，再在「日志」区域查看按节点分组的消息。日志菜单提供「下载日志」和「显示日期时间」选项。运行产出的证书可在「输出产物」中查看。

Certimate 可能会根据运行历史中的节点结果决定是否跳过申请或部署步骤。删除运行记录可能导致后续运行重复这些步骤。

---

## 导入与导出 {#export-and-import}

在「流程编排」中，打开「发布更改」旁的菜单并选择「导出」。选择 YAML 或 JSON 格式后复制编排内容。要用它创建新工作流，请点击「新建工作流」>「从文件导入……」，选择格式并粘贴内容。要替换已有工作流的草稿，请在其流程编排菜单中选择「导入」。

导入后先在草稿中检查节点设置，选择当前实例可用的授权凭据，确认后发布。分享导出内容前，请检查其中是否含有敏感信息。

### 示例 {#export-and-import-example}

此示例申请并部署证书，并在发生错误时发送通知。发布前，请打开依赖提供商的节点，选择当前实例的授权凭据并填写目标。

```yaml
nodes:
  - id: "id-1"
    type: "start"
    name: "开始"
    config:
      trigger: "scheduled"
      triggerCron: "10 1 * * *"

  - id: "id-2"
    type: "tryCatch"
    name: "尝试执行…"
    blocks:
      - id: "id-2-1"
        type: "tryBlock"
        name: ""
        blocks:
          - id: "id-2-1-1"
            type: "bizApply"
            name: "申请"
            config:
              challengeType: "dns-01"
              contactEmail: "admin@certimate.me"
              domains: "*.certimate.me;certimate.me"
              identifier: "domain"
              keyAlgorithm: "EC256"
              keySource: "auto"
              caProvider: "letsencrypt"
              nameservers: "1.1.1.1;8.8.8.8"
              provider: "cloudflare"
              providerAccessId: "accessid"
              skipBeforeExpiryDays: 30
          - id: "id-2-1-2"
            type: "bizDeploy"
            name: "部署"
            config:
              certificateOutputNodeId: "id-2-1-1"
              provider: "aliyun-cdn"
              providerAccessId: "<aliyun-access-id>"
              providerConfig:
                domain: "www.certimate.me"
                region: "cn-hangzhou"
              skipOnLastSucceeded: true
      - id: "id-2-2"
        type: "catchBlock"
        name: "若执行失败…"
        blocks:
          - id: "id-2-2-1"
            type: "bizNotify"
            name: "通知"
            config:
              subject: "[Certimate] 警告"
              message: "你的工作流运行失败！"
              provider: "email"
              providerAccessId: "<email-access-id>"
              providerConfig:
                receiverAddress: "admin@certimate.me"
              skipOnAllPrevSkipped: true
          - id: "id-2-2-2"
            type: "end"
            name: "结束"

  - id: "id-3"
    type: "end"
    name: "结束"
```

### 语法规则 {#export-and-import-syntax-rules}

可以观察到，每个节点都包含以下几个字段：

- `id`：节点 ID。需要在整个工作流中保持唯一。1 ～ 32 位长度，只可由数字、大小写字母、下划线 `_`、短横线 `-` 组成，但不能以下划线或短横线开头。
- `type`：节点类型。
- `name`：节点名称。
- `config`（可选的）：节点配置项。
- `blocks`（可选的）：子节点数组。

除此之外，还有一些额外的约束条件：

1. 第一个节点必须是 `start` 类型，且整个编排只能有一个 `start` 节点。
2. 最后一个节点必须是 `end` 类型。
3. `tryCatch` 节点先包含一个 `tryBlock` 尝试分支，再包含一个 `catchBlock` 失败分支。
4. `condition` 节点至少包含一个子节点，子节点都必须是 `branchBlock` 类型。

---

## 最佳实践 {#best-practices}

### 在不同的时间点申请证书 {#best-practices-1}

如果你有多个工作流中都包含申请证书节点，建议将它们设置为在一天中的不同时间段运行，而非总是在相同的特定时间。也不要总是设置为每日零时，以避开证书颁发机构的流量高峰。

为什么？请参阅：

1. [Let’s Encrypt 速率限制](https://letsencrypt.org/zh-cn/docs/rate-limits/)
2. [为什么我的 Let’s Encrypt (ACME) 客户端启动时间应当随机？](https://letsencrypt.org/zh-cn/docs/faq/#%E4%B8%BA%E4%BB%80%E4%B9%88%E6%88%91%E7%9A%84-let-s-encrypt-acme-%E5%AE%A2%E6%88%B7%E7%AB%AF%E5%90%AF%E5%8A%A8%E6%97%B6%E9%97%B4%E5%BA%94%E5%BD%93%E9%9A%8F%E6%9C%BA)

### 至少每天运行一次，并提前续期证书 {#best-practices-2}

证书续期往往是 ACME 协议中风险最高的环节，因为其成功与否直接关系到站点能否持续运行。由于域名验证依赖外部资源（主要是 DNS），且易受网络波动等影响，证书签发过程可能存在不确定性，这种不确定性会随着时间的推移而加剧。

从技术角度看，首次签发与续期其实面临的是相同的技术挑战。但首次签发通常会受到更密切的关注，签发失败更容易被运维人员及时发现并解决。

因此，如何选择证书的续期时间是需要充分考虑的：既要尽量延后，以充分利用证书有效期，避免因频繁续期证书而产生负载压力；又要足够提前，以便在证书过期前留出充足时间发现问题、诊断问题并实施修复。

一般来说，将续期窗口设置为证书有效期的三分之一较为合理。但当证书有效期极短时，适当延长续期窗口有助于预留更多故障排查时间。

举例：

- 对于 90 天有效期的证书，应在过期前 30 天尝试续期。
- 对于 24 小时有效期的证书，应在过期前 8~12 小时尝试续期。

需要强调的是，续期窗口的设置只决定何时开始续期证书，但并不意味着工作流的触发时间间隔也是这样长。相反，你应当保证至少每天运行一次工作流，以确保一旦发生意外，仍然能尽快地再次执行证书续期。

### 每个工作流中只包含一个申请证书节点 {#best-practices-3}

建议每个工作流至多只包含一个申请证书节点。多个证书申请节点可能导致：

- 证书申请频率过高，触发证书颁发机构的速率限制；
- 不必要的资源消耗和网络带宽占用；
- 证书管理混乱，增加维护难度。

如果你有多个独立的域名需要自动化管理证书，应当在多个工作流中处理。

### 每张证书中只包含一个域名 {#best-practices-4}

尽管许多证书颁发机构都支持将多个域名存储在一张证书内（即 M:1 模式），但仍推荐每张证书只包含一个域名（即 1:1 模式）。

在自动化环境中，M:1 模式的优势有限，反而会增加域名管理复杂度、延长证书签发时间、提高验证错误概率。将多个域名整合至单证书会带来更高的逻辑复杂度和运维负担。所有域名必须共享同一私钥，一旦密钥泄露，所有关联站点都需重新签发证书。此外，多 SAN 证书体积更大，还会延长 TLS 握手时间。而 1:1 模式能避免上述所有问题，唯一显著缺点可能是会占用更多地存储空间。

如果单一服务器或服务器集群需处理某个域的所有子域名，更推荐使用泛域名通配符证书进行统一管理。

仅应在以下特殊情况时考虑 M:1 模式：

- 存储空间极其有限；
- 云服务商按证书数量收费，且需要成本控制；
- 受证书颁发机构速率限制需减少证书管理数量；
- 服务器的软件限制仅能部署单证书，而该主机需服务多域名。

### 不要依赖监控证书节点 {#best-practices-5}

虽然 Certimate 提供了监控某个域名证书剩余有效期的能力，但它不应该作为证书续期的前置条件，环节越多，越容易出错。

建议仅将监控域名证书作为“兜底”策略使用：在某些无法自动化续期的场景下，在证书过期前警告运维人员，尽快人工干预。

:::note
如需更专业的 SSL 证书监测工具，推荐使用 [Uptime Kuma](https://github.com/louislam/uptime-kuma)。
:::

---

## 故障排除 {#troubleshooting}

打开[运行日志](#view-run-results-and-logs)，查看失败节点的详细信息。如果提供商不可用，请检查相应的[插件](./plugins.md)是否已安装并加载。

常见错误的处理方式参见[常见问题](../reference/faq.md)。
