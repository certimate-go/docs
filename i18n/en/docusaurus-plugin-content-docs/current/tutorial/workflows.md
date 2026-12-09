# Workflows

A workflow is a sequence of nodes that automate certificate tasks. Each run starts at the **Start** node and follows the graph through tasks such as requesting a certificate, deploying it, and sending a notification. Conditions and execution results determine which branches run.

## Create and publish a workflow {#create-and-publish}

1. In **Workflows**, select **Create workflow**. Start from a blank workflow, [use a built-in template](./workflow-templates.md), or [import a graph](#export-and-import).
2. In **Orchestration**, use **Add node** to insert an action or branch. Open each node, complete its form, and select **Save changes**. For provider-backed nodes, choose the provider, select the matching [credential](./credentials.md) when required, and fill in the provider-specific fields. For providers delivered as plugins, install the corresponding [plugin](./plugins.md) first.
3. Select **Publish** to make the draft available to run. If publication reports an incomplete node, open it and fill in the missing settings. To discard a draft and restore the last published version, choose **Rollback** from the orchestration menu.

---

## Nodes {#nodes}

The node names below match the choices in the workflow editor.

### Start {#start-node}

Every workflow begins with one **Start** node. Set **Trigger** to **Manual** to run on demand, or to **Scheduled** to configure automatic runs.

For a scheduled trigger, set the interval and execution times under **Schedule**, or select **Switch to CRON expression** and enter a five-field expression. The interval in the schedule editor starts from the first day of each month. Scheduled runs use the server's time zone and require a published, active workflow.

This example schedules a run at 01:10 every day.

```yaml
id: "uniqueid"
type: "start"
name: "Start"
config:
  trigger: "scheduled"
  triggerCron: "10 1 * * *"
```

### End {#end-node}

The **End** node stops the current workflow run. The top-level graph ends with this node. An **End** node inside a branch stops the whole run when reached.

```yaml
id: "uniqueid"
type: "end"
name: "End"
```

### Request certificate {#applying-certificate-node}

Request a certificate from a certificate authority (CA). Select the identifier type, enter the domains or IP addresses, and configure the validation method, CA, and renewal settings. The form shows the fields needed by the selected validation method and providers. A DNS-01 provider delivered as a plugin requires the corresponding [provider plugin](./plugins.md).

This example requests a domain certificate using DNS-01 validation.

```yaml
id: "uniqueid"
type: "bizApply"
name: "Application"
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

### Upload certificate {#uploading-certificate-node}

Load an existing certificate and its private key for use by a deployment node. Under **Upload source**, select **Form** to enter the contents, **Local path** for paths accessible to the Certimate server, or **URL** for files the server can fetch.

This example uses local paths.

```yaml
id: "uniqueid"
type: "bizUpload"
name: "Uploading"
config:
  source: "local"
  certificate: "/path/to/your-cert.pem"
  privateKey: "/path/to/your-key.pem"
```

### Monitor certificate {#monitoring-certificate-node}

Check the certificate a website serves over HTTPS. Set the host and port and, when needed, the domain for the TLS connection or the request path. You can use the expiry information in a later conditional branch to send alerts.

```yaml
id: "uniqueid"
type: "bizMonitor"
name: "Monitoring"
config:
  host: "www.certimate.me"
  port: 443
```

### Deploy certificate {#deploying-certificate-node}

Deploy a certificate to a hosting provider. For **Certificate to deploy**, select a preceding **Request certificate** or **Upload certificate** node. Select the hosting provider and any required credential, then fill in the deployment target settings. Some deployment providers require a [plugin](./plugins.md).

```yaml
id: "uniqueid"
type: "bizDeploy"
name: "Deployment"
config:
  certificateOutputNodeId: "applynodeid"
  provider: "aliyun-cdn"
  providerAccessId: "accessid"
  providerConfig:
    domain: "www.certimate.me"
    region: "cn-hangzhou"
  skipOnLastSucceeded: true
```

### Purge certificates {#purging-certificate-node}

Delete expired certificate entries from a hosting service using its cleanup plugin. Set the hosting scope, credential, and minimum age after expiry. See [Clean up expired certificates](./certificate-cleanup.md).

### Send notification {#notifying-node}

Send a message through a notification channel. Select the channel and any required credential, then configure its recipient or destination, subject, and message.

```yaml
id: "uniqueid"
type: "bizNotify"
name: "Notification"
config:
  subject: "[Certimate] Alarm"
  message: "Your workflow run failed!"
  provider: "email"
  providerAccessId: "accessid"
  providerConfig:
    receiverAddress: "admin@certimate.me"
  skipOnAllPrevSkipped: true
```

### Delay {#delay-node}

Pause the workflow for the configured **Waiting time** in seconds.

```yaml
id: "uniqueid"
type: "delay"
name: "Delay"
config:
  wait: 60
```

### Parallel/Conditional branch {#parallel-conditional-branch-node}

Each branch has its own **Conditions to enter the branch**. Certimate checks branches in order and enters each eligible branch. If one branch fails, Certimate still checks the remaining branches before reporting the error.

- Leave the branch without conditions to enter it unconditionally.
- Select **Meeting all of the conditions (AND)** to enter when every condition is true.
- Select **Meeting any of the conditions (OR)** to enter when at least one condition is true.

```yaml
id: "uniqueid"
type: "condition"
name: "Parallel"
blocks:
  - id: "subuniqueid1"
    type: "branchBlock"
    name: "Branch 1"
    blocks: []
  - id: "subuniqueid2"
    type: "branchBlock"
    name: "Branch 2"
    blocks: []
  - id: "subuniqueid3"
    type: "branchBlock"
    name: "Branch 3"
    blocks: []
```

### Execution result branch {#execution-result-branch-node}

Certimate starts with the **Try** branch. If a node fails, Certimate stops that branch and runs the **Execution failure branch**. For example, add **Send notification** there to report an issuance or deployment error. A successful **Try** branch continues to the next step after the branch.

```yaml
id: "uniqueid"
type: "tryCatch"
name: "Try to ..."
blocks:
  - id: "subuniqueid1"
    type: "tryBlock"
    name: ""
    blocks: []
  - id: "subuniqueid2"
    type: "catchBlock"
    name: "On failed ..."
    blocks: []
```

---

## Executions {#executions}

### Execute workflows manually {#execute-workflows-manually}

Open a published workflow and select **Execute** to run it on demand. If the workflow has unpublished changes, the confirmation dialog lets you execute the last published version. Select **Publish** first if you want to test the draft.

### Execute workflows automatically {#execute-workflows-automatically}

New workflows start inactive. Set the **Start** node to **Scheduled**, set its schedule, publish, and select **Activate** to turn on scheduled runs. Select **Deactivate** to stop future scheduled runs.

### View run results and logs {#view-run-results-and-logs}

Open **History runs** in the workflow and choose **View details** for the run. Check the status and trigger, then open the **Logs** section to see messages grouped by node. The logs menu has **Download logs** and **Show timestamps**. Check **Artifacts** for certificates produced by the run.

Run history contains node results that Certimate may use to decide whether to skip a new request or deployment. Deleting a run can cause a later run to repeat those steps.

---

## Export and import {#export-and-import}

In **Orchestration**, open the menu next to **Publish** and select **Export**. Choose **YAML** or **JSON**, then copy the graph. To create a new workflow from it, select **Create workflow** > **Import from file**, choose the format, and paste the graph. To replace the draft of an existing workflow, use **Import** in its orchestration menu.

The import opens a draft. Review the node settings, select credentials available on this instance, and publish when ready. Check the export for sensitive values before sharing it.

### Example {#export-and-import-example}

This graph requests a certificate, deploys it, and sends a notification on failure. Before publishing, open the provider-backed nodes and select the credentials and targets for your instance.

```yaml
nodes:
  - id: "id-1"
    type: "start"
    name: "Start"
    config:
      trigger: "scheduled"
      triggerCron: "10 1 * * *"

  - id: "id-2"
    type: "tryCatch"
    name: "Try to ..."
    blocks:
      - id: "id-2-1"
        type: "tryBlock"
        name: ""
        blocks:
          - id: "id-2-1-1"
            type: "bizApply"
            name: "Application"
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
            name: "Deployment"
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
        name: "On failed ..."
        blocks:
          - id: "id-2-2-1"
            type: "bizNotify"
            name: "Notification"
            config:
              subject: "[Certimate] Alarm"
              message: "Your workflow run failed!"
              provider: "email"
              providerAccessId: "<email-access-id>"
              providerConfig:
                receiverAddress: "admin@certimate.me"
              skipOnAllPrevSkipped: true
          - id: "id-2-2-2"
            type: "end"
            name: "End"

  - id: "id-3"
    type: "end"
    name: "End"
```

### Syntax rules {#export-and-import-syntax-rules}

Each node contains the following fields:

- `id`: Node ID. Must be unique across the entire workflow. Length between 1 and 32 characters, consisting only of numbers, uppercase/lowercase letters, underscores (`_`), or hyphens (`-`). Cannot start with an underscore or hyphen.
- `type`: Node type.
- `name`: Node name.
- `config` (optional): Node configuration items.
- `blocks` (optional): Child nodes.

In addition, there are several additional constraints:

1. The first node must be of type `start`, and the graph must contain exactly one `start` node.
2. The last node must be of type `end`.
3. A `tryCatch` node has a `tryBlock` first, followed by a `catchBlock` for the failure branch.
4. A `condition` node must contain at least one child node. Each child must be of type `branchBlock`.

---

## Best practices {#best-practices}

### Apply certificates at different times {#best-practices-1}

If you have multiple workflows containing applying certificate nodes, it is recommended to set them to run at a random time of the day instead of always running at a specific time. And please don't always set it to midnight every day to avoid spikes in traffic.

Why should I do this? Please refer to:

1. [Let’s Encrypt rate limits](https://letsencrypt.org/docs/rate-limits/)
2. [Why should my Let’s Encrypt (ACME) client run at a random time?](https://letsencrypt.org/docs/faq/#why-should-my-let-s-encrypt-acme-client-run-at-a-random-time)

### Run at least daily and renew certificates early {#best-practices-2}

Renewing a certificate is the single highest-risk ACME procedure because it implies that the future uptime of one or more sites depends on it succeeding before the certificate expires. Because domain validation requires external resources (namely DNS), certificate issuance can be fickle, especially as more time passes from the initial issuance.

Technically, the initial issuance faces the same technical challenges as a renewal, but initial issuances are supervised more often than renewals and failures of initial issuance are usually more noticeable by sysadmins, so they are fixed sooner.

Therefore, choosing the renewal timing requires careful consideration: it should be delayed enough to maximize certificate validity and avoid frequent renewal load, yet early enough to allow sufficient time for identifying, diagnosing, and fixing issues before expiration.

A common practice is to set the renewal window to one-third of the certificate's validity period. For certificates with very short lifespans, extending this window helps allocate more time for troubleshooting.

Examples:

- For a 90 day certificate, attempt renewal 30 days before expiration.
- For a 24 hour certificate, attempt renewal 8-12 hours before expiration.

The renewal window determines when to start the renewal process, not the workflow execution frequency. You should run the workflow at least daily to ensure prompt retries in case of unexpected failures.

### Limit to one applying certificate node per workflow {#best-practices-3}

It is recommended to include at most one certificate request node per workflow. Multiple request nodes may lead to:

- Excessive request frequency, triggering CA rate limits.
- Unnecessary resource consumption and bandwidth usage.
- Increased complexity in certificate management.

If you need to manage certificates for multiple independent domains automatically, distribute them across separate workflows.

### Limit to one domain per certificate {#best-practices-4}

Although it is possible to map many names to one certificate (M:1), a one-to-one (1:1) mapping is recommended. 1:1 is easy to manage, less error-prone, reduces failures at scale, reduces the impact of revocation, and speeds up certificate maintenance. It also can enhance security since each certificate can use a different private key; thus if one key is compromised, the security of connections to the other sites is not automatically compromised as well. The only notable downside is that it may use more storage space since you will have more certificates.

Using M:1 has little benefit in automated settings, complicates the addition and removal of names, slows down certificate issuance, and increases the chance of validation errors. There will be greater logical and operational complexity by combining many names onto one certificate. In addition, all those names necessarily share a single private key, so if one key is lost, all those sites need a new certificate with a different key. Multi-SAN certificates also have a larger size, so they slow down TLS handshakes.

If a single web server or cluster of servers is handling all subdomains of a single registered domain, it is often better to use and manage a single wildcard certificate.

M:1 might be required if:

- Storage space is extremely limited.
- The web host / service provider charges for certificates and you need to reduce that cost.
- You need to manage fewer certificates due to CA-enforced rate limits.
- Your server software only allows one certificate per virtual host, and the virtual host serves multiple domains.

### Don't rely solely on the monitoring certificate node {#best-practices-5}

While the platform provides the capability to monitor certificate expiration for domains, this should not be used as a prerequisite for renewal.

Use certificate monitoring primarily as a safety net: in scenarios where automated renewal fails, it can alert operators before expiration to allow for manual intervention.

:::note
To get a professional SSL certificate monitoring, you can use tools like [Uptime Kuma](https://github.com/louislam/uptime-kuma).
:::

---

## Troubleshooting {#troubleshooting}

Open [the run logs](#view-run-results-and-logs) and check the details for the node that failed. If the provider is unavailable, check whether its [plugin](./plugins.md) is installed and loaded.

For common errors, see the [FAQ](../reference/faq.md).
