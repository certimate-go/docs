# Workflow templates

Templates give you a starting point for certificate automation. Use a built-in template for a common workflow, or export a configured workflow as YAML or JSON to reuse its layout.

## Start with a built-in template {#built-in-templates}

1. Open **Workflows** and select **Create workflow**.
2. Under **Choose a Template**, select **Standard template** to request and deploy certificates and notify you on failure, or **Monitoring template** to check a website certificate and send expiry alerts.
3. In **Orchestration**, open the nodes and fill in the settings for your domains, providers, and credentials.
4. Select **Publish**, then **Execute** to test the workflow. To run it on a schedule, set **Start** to **Scheduled**, publish the schedule, and select **Activate**.

For reusable workflows configured in the WebUI, open an existing workflow and select **Export** from the **Orchestration** menu. Copy the YAML or JSON, then open **Create workflow** > **Import from file** and paste the graph. Review the imported settings and reselect any credentials from the destination instance before publishing. Review the graph for secrets, such as a private key entered in an upload node, before sharing it. See [Export and import](./workflows.md#export-and-import).

## Parameterized custom templates {#parameterized-templates}

The v0.5 build documented here hides the WebUI entries for saving, updating, and applying custom templates. The server retains the administrator-only workflow template API.

A custom template stores a workflow graph and defines values to supply when creating a workflow. It supports two kinds of parameters:

| Parameter | What you supply |
| --- | --- |
| **Certificate domains** | One or more domain names, including wildcard names. Certimate writes the same list into each request node bound to that parameter. The bound nodes must request domain certificates. |
| **Deployment** | The target settings and, where required, an existing credential for one deployment node. The template fixes the deployment provider. The fields depend on the provider's configuration form. |

Unbound nodes retain the graph's settings. For a parameterized deployment node, the template drops its saved credential selection and keeps only recognized, non-secret configuration values as defaults. Review the settings of other nodes before sharing a template, especially upload nodes and nodes with inline secrets.

To create a workflow via the API, read the template with `GET /api/workflow-templates/{templateId}` and send its current `revision`, the workflow `name`, and `params` keyed by parameter ID to `POST /api/workflow-templates/{templateId}/instantiate`. For a domain parameter, supply a `domains` array. For a deployment parameter, supply the matching `providerAccessId` where required and any destination-specific `providerConfig` values. Install any required [provider plugins](./plugins.md) and check that the providers appear in the corresponding node forms. If the revision has changed, fetch the template again and review its parameters before retrying.

The new workflow starts as an inactive draft. In **Orchestration**, review the node settings, publish, and run it manually before activating a schedule. Each workflow gets its own copy of the graph so later template updates apply to future workflows.
