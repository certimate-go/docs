# Configure ACME

Certimate uses ACME to request certificates from a certificate authority (CA). You can set the default CA for the instance or choose a CA for an individual **Request certificate** node.

## Choose a certificate authority

1. In the sidebar, open **ACME** → **ACME CA**.
2. Under **System-wide provider**, click **Configure** next to the CA you want to use. For **Custom ACME CA Endpoint**, enter the CA's ACME directory URL in **Endpoint**.
3. Fill in the fields for the CA and click **Save and set as default**. The selected provider shows the **Default CA** badge.

Leave **Certificate authority (Optional)** unset in a request node to use the system-wide default. To use another CA, select it in that field. If your CA requires a credential, create one for it in **Credentials** and select it in **Certificate authority credential**. See [Credentials](./credentials.md).

### Enter external account binding credentials

Some CAs require external account binding (EAB) when you register an ACME account. Get the key identifier (KID) and HMAC key from the CA. Enter both in the **ACME EAB KID** and **ACME EAB HMAC key** fields for the default CA or the credential selected in your request node. For a custom endpoint, follow the CA's registration requirements even though Certimate labels the fields optional.

### Set the shared certificate order timeout

Open **ACME** → **ACME Configurations**. Under **Others**, set **Certificate obtaining timeout** in seconds and click **Save changes**. A value of `0` uses the system default.

## Manage ACME accounts

Open **ACME** → **ACME Accounts** to see the account records stored in Certimate. When a request needs an account, Certimate reuses a stored account that matches the CA, directory URL, and contact email, or registers a new one.

To reuse an account already registered with a CA, click **Import account**. Select the **Certificate authority** and enter the account's **Private key** in PEM format. For a custom CA, also fill in **ACME directory URL**. Supply **Contact email (Optional)** if the CA returns no contact, then click **Submit**.

Choose **View details** to see the account URI or reveal and copy the private key. Use **Rotate** to change the private key while keeping the same account URI. Before confirming the rotation, make sure every other ACME client has stopped using the old key.

Deleting an account removes its local record and private key from Certimate. Future registrations may need fresh EAB credentials. A **DNS-PERSIST-01** node using the deleted account needs a new binding. Generate the TXT records again and publish the resulting values before retrying the request.

## Validate domains with DNS-PERSIST-01

**DNS-PERSIST-01 (Experimental)** uses persistent TXT records tied to an ACME account to validate domain names, including wildcard names. Google Trust Services is the initial target. A custom CA must offer a compatible challenge. The protocol is still a draft, so compatibility can change.

1. In your workflow, open **Request certificate**. Set **Domains**, **Contact email**, and the CA you plan to use.
2. Under **Challenge type**, select **DNS-PERSIST-01 (Experimental)** and click **Generate TXT records**. Certimate prepares the records and binds the node to the ACME account that it found or registered.
3. In your DNS provider's console, add each TXT record with the **Record name** and **Record value** that Certimate displays. Keep the records published for future renewals. Certimate uses those records directly, without a DNS provider credential.
4. Click **Check TXT records**. If a check fails, correct the name or value as needed, wait for DNS propagation, and check again.
5. Save the node, publish your changes, and run the workflow. When the CA requires validation, Certimate checks the records again during issuance.

If you change the domains, CA, or contact email, generate and check the records again before you run the updated workflow. Choose **DNS-01** or **HTTP-01** if the selected CA offers that challenge and the requested names support it. See [Workflows](./workflows.md).
