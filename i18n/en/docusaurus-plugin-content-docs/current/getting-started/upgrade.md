# Upgrade

If you are upgrading from v0.4, read [Migrate to v0.5](../migrations/migrate-to-v0-5.md) first to identify the plugins your workflows need.

A full changelog of past releases is available on [GitHub Releases](https://github.com/certimate-go/certimate/releases) page.

:::tip
Before performing a Certimate upgrade, it is recommended to back up all data to prevent any issues during the upgrade process.

Read the _[Backup and Restore](./backup.md)_ guide to learn more details.
:::

---

## Upgrade process {#upgrade-process}

### Via binary Installation {#via-binary-installation}

1. Stop the old version process.
2. Backup Certimate data.
3. Download the new version release and replace the files in your installation directory.
4. Restart Certimate.

### Via Docker Installation {#via-docker-installation}

1. `docker compose down` or `docker stop` to stop the old version container.
2. Backup Certimate data.
3. `docker compose pull` or `docker pull` to pull the new image.
4. Keep the existing data directory mount and keep or add a persistent mount for `/app/plugins`. Create the new container with `docker compose up -d` or `docker run` with the required mounts. See [Mount the plugin directory](./installation/docker.md#plugin-volume).

---

## Cross version upgrades {#cross-version-upgrades}

You can skip multiple minor versions to upgrade directly under the same major version (such as v0.3.0 → v0.3.5), and Certimate will automatically migrate your application data.

When you try to skip some major versions (such as v0.2.15 → v0.3.0), you need to follow the precautions in the migration guide.

It is not recommended to skip multiple major version upgrades in a row. You should perform the upgrade in order of the major version number (such as v0.1.9 → v0.2.0 → v0.3.0 → v0.3.5).

Read the _[Releases](../about/releases.md)_ and the _[Migrations](../migrations/index.md)_ guide to learn more details.

---

## Downgrade {#downgrade}

Unfortunately, once the upgrade is completed, it will not be possible to downgrade back to a lower version, as the data structure may have undergone fundamental changes.

Therefore, please do not forget to back up your old version data!
