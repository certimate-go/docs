# Migrate to v0.5

Use this guide to upgrade a Certimate v0.4 instance. Keep the original data directory and administrator account, and check whether your existing workflows need plugins for their providers.

## Before upgrading {#before-upgrading}

1. Record the current Certimate version, startup arguments, and any container image and volume settings.
2. In the original instance, review the enabled workflows. Record the DNS providers, deployment targets, notification channels, and credentials selected by their nodes.
3. Stop the instance and copy its entire data directory. If you manually installed any plugins, back up the plugin directory too. See [Backup and Restore](../getting-started/backup.md).
4. Verify the upgrade with a copy of the backup. Isolate the test instance from production so that both instances do not run production workflows at the same time.

## Upgrade the instance {#upgrade}

1. Replace the binary or container image with the target v0.5 build. Use the original data directory and startup configuration. In a container, keep the `/app/pb_data` mount and configure a persistent mount for `/app/plugins`. See [Mount the plugin directory](../getting-started/installation/docker.md#plugin-volume).
2. Start Certimate and check the startup log for completed database migrations. Sign in with the existing administrator account. If an upgraded instance opens the first-run setup page, check that you mounted the correct data directory.
3. Open **Plugins** and install the plugins that your existing workflows require. Plugins now provide some previously built-in DNS-01, deployment, and notification providers. Check that each required plugin has loaded. See [Install and manage plugins](../tutorial/plugins.md) and [Providers](../reference/providers.md).
4. Open the affected credentials and workflow nodes. Verify that the provider, credentials, and node parameters display correctly. If the credential form offers a connection test, run it before testing the workflow.

## Verify workflows {#verify-workflows}

1. Manually run a workflow that issues and deploys a certificate and sends a notification. Use a test domain and a test deployment target.
2. Check the run log for the outcome of each node. Verify the certificate at the deployment target and confirm receipt in the notification channel.
3. If a run reports an unavailable provider or an unloaded plugin, find the provider in **Plugins** and install or update it. Confirm that the plugin has loaded, then run the workflow again. If it still fails, check the plugin status, credentials, and node configuration.
4. Resume production workflow schedules after confirming the upgraded instance can complete those workflows.

## Restore v0.4 {#restore-v0.4}

To roll back, stop v0.5 and restore the pre-upgrade binary or image and data backup. Restore the backup into a separate directory before starting v0.4. Keep the upgraded data for troubleshooting.
