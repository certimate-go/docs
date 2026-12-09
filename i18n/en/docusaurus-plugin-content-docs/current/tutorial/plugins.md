# Plugin marketplace

Plugins add DNS-01 challenge providers, certificate deployment targets, notification channels, and providers for purging expired certificates. See the [official plugin catalog](../../reference/official-plugins/) for plugin names and IDs. See [Providers](../reference/providers.md) for integrations that ship with Certimate.

To integrate your own service, [develop a plugin with `certimate-plugin-dev`](./plugin-development.md).

## Find and install a plugin {#install}

1. Open **Plugins** in the sidebar. When choosing a provider for a new credential, you can also select **Browse marketplace**.
2. Search by plugin name or provider ID. Use **Filters** to narrow the list by **Installation status** or **Plugin type** (**DNS**, **Deploy**, **Notify**, or **Purge**). Use **Market source** to browse a specific catalog. The **Official distribution** badge identifies plugins distributed through Certimate's official market.
3. Select **Install** on the plugin card. Wait for **Plugin installed** before choosing the provider in a credential form or workflow. Certimate loads the plugin when installation completes.
4. Create or select the required [credential](./credentials.md), then configure the workflow step or notification channel. A **Provides credential form** badge identifies a plugin that supplies its own form. Some plugins use an existing credential type.

## Update or uninstall a plugin {#update-uninstall}

- To update a plugin, find it under **Installed**. When the card shows **Update available**, open the card's three-dot menu and select **Update**. The card shows progress while Certimate downloads, verifies, and loads the new version.
- To uninstall a plugin, open the card's three-dot menu, select **Delete**, and confirm. Credentials and workflows that depend on the plugin may stop working until you reinstall it. If Certimate blocks removal because other plugins use the credential type it provides, the dialog lists those plugins. Remove the listed dependencies first if you intend to uninstall them all.

## Choose an official market mirror {#official-mirror}

Open the three-dot menu in the page header and select **Official market mirror**. Choose **Default**, an available preset, **GitHub (origin)**, or **Custom HTTPS mirror**, then select **Save mirror**. The setting applies to the official catalog. A custom mirror needs a publicly reachable HTTPS base URL that supports `/gh/` paths and serves the signed official catalog.

If an update fails because the mirror returned content that failed verification, the current version stays installed. Switch to another mirror and retry the update from the card.

## Add a custom market {#custom-market}

1. Open the three-dot menu in the page header and select **Manage markets**.
2. Enter a public GitHub repository URL, such as `https://github.com/owner/repository`. The repository needs an `index.json` file at the root of its `main` branch.
3. Select **Add market**. The catalog becomes available under **Market source**. Review its publisher and select **Install** on the plugins you want.

In **Manage markets**, use the refresh button next to a repository to refresh its catalog or the trash button to remove the market. Plugins already installed from a removed market can still run. Updates from that market require adding it back. If an install or update is using a market, wait for it to finish before retrying removal.

## Troubleshoot marketplace errors {#troubleshooting}

| What you see | What to do |
| --- | --- |
| **Showing cached catalog** or **Catalog unavailable** | Check the error shown for the source. Use **Refresh** in the page header or refresh that repository in **Manage markets**. For the official market, try another mirror if the current one is unreachable. |
| **Status unavailable** during installation or update | Certimate automatically checks the existing task again. Select **Retry** on the card to check now, when available. |
| **Install failed** or **Failed to update plugin** | Select the underlined error on the card for details. After addressing the cause, select **Retry** for an installation or **Update** from the card menu for an update when available. |
| **Unsupported** | Check whether the plugin provides a release for the Certimate server's operating system and CPU architecture. |
| **This GitHub repository is already registered** | Select the existing repository under **Market source** or refresh it in **Manage markets**. |
| **Provider already installed** | Check the installed source shown on the card. Manage the installed copy from that source or through the **Installed** filter. |
