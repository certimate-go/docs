# Clean up expired certificates

The **Purge certificates** node deletes expired certificate entries from a supported hosting service. Certimate sends an expiry threshold to the provider plugin, which checks certificates in the configured scope. This operation targets the hosting service's inventory. Certificate revocation and deleting records from Certimate's **Certificates** page are separate operations.

## Configure the cleanup node {#configure-cleanup}

1. In the [plugin marketplace](./plugins.md), install a cleanup plugin for the service that stores the certificates. Filter by **Purge** to find providers such as Tencent Cloud SSL Certificate Service or Baidu Cloud SSL Certificate Service. When the plugin loads, its provider is available in the node.
2. Open a [workflow](./workflows.md) and go to **Orchestration**. Use **Add node** where you want cleanup to run, select **Purge certificates**, and open that node.
3. Select the **Hosting provider** and a matching **Hosting provider credential**. If you need one, select **Create** next to the credential field. The credential needs access to list and delete certificates in the target scope. Complete any extra settings shown for the provider, such as an AWS ACM region or an Azure Key Vault name. The account and provider-specific settings determine which certificates the plugin checks, including certificates deployed outside this workflow.
4. Under **Strategy settings**, set **Certificate expiry timespan** in whole days. The default is `0`, which makes expired certificates eligible immediately. Set `7`, for example, to allow a seven-day grace period after expiry.
5. Select **Save changes** and **Publish**. Before selecting **Execute**, confirm the account, scope, and expiry threshold. A manual run performs deletions in that scope.

Hosting services can refuse to delete certificates still associated with a resource. Before removing an association, confirm the service is using a replacement certificate.

## Check the cleanup result {#verify-cleanup}

Open the workflow's **History runs**, select **View details**, and look for the cleanup node in **Logs**. A completed cleanup logs `purge completed` with a count reported by the provider plugin. A count of `0` means the plugin reported no deletions. If the run reports that a certificate is in use, check its associations in the hosting service. If listing or deletion fails, check the selected account, the scope, the plugin status, and the credential's permissions before rerunning. Check the hosting service's inventory to confirm the result, especially if a run fails after some deletions.
