# Check certificate expiry and renewal

Use **Certificates** to see when stored certificates expire and whether Certimate has found a replacement. Use **Workflows** to check the certificates that your workflows currently output.

## Check expiry in Certificates

1. Open **Certificates**. The **Validity period** column shows the expiry date and the time remaining, or a status such as **Expired** or **Revoked**. Hover over the date or open the certificate details to see the validity start and end times.
2. Select **Expiring, no replacement** to find certificates close to expiry that lack a replacement. You can also select **Expiring soon** or **Expired**. The corresponding cards in **Dashboard** open the same filters.
3. Click **New cert** to see the replacement. An expiring certificate without a match shows **No new cert**. For a certificate issued by a request node, Certimate looks for a newer, currently valid certificate from the same node that covers the same names and uses the same key algorithm. Check the deployment step in your workflow run to confirm where the newer certificate was deployed.

To change when a certificate counts as **Expiring soon**, open **Settings** → **Persistence**. Under **Alerting**, set **Certificate expiration warning threshold**. Set the timing of renewal attempts separately in each request node.

## Check the current output of a workflow

In **Workflows**, look at **Output certificate expiry**. The column shows the earliest expiry date among the latest stored certificates from enabled request and upload nodes. Click the date to open **Workflow output certificates** for that workflow. An em dash indicates that Certimate has no certificate expiry to display for that workflow.

## Set when a workflow attempts renewal

In **Request certificate** → **Strategy settings**, set **Repeated application** to the number of days before expiry at which the node can request another certificate. For example, with `30` days set, the node can make a new request when the workflow runs and the last certificate has 30 days or less remaining.

ACME Renewal Information (ARI) lets a CA suggest a renewal window. When ARI is enabled and available for the last certificate, the node can request a replacement during or after the suggested window, or when the configured day threshold is reached. The node uses the day threshold when the CA doesn't support ARI or Certimate can't retrieve its guidance. To use the threshold alone for renewal timing, turn on **Disable ARI** under **Advanced settings**.

These checks happen when the request node runs. Run the workflow manually or use a scheduled trigger on an active workflow. Check the run log to see whether the node skipped the request or attempted to issue a certificate. See [Workflows](./workflows.md).
