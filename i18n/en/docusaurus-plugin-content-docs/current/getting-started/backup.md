# Backup and Restore

If you need to upgrade Certimate or transfer the installation to a new server, you can back up all data for later reinstallation.

---

## Backup data {#backup}

Certimate uses SQLite to store all data, which is located in the `pb_data` directory under your installation path. You can copy all the files in this directory to another path.

A typical `pb_data` directory structure is as follows:

```
.
├─ backups/
├─ storage/
├─ auxiliary.db  # VERY IMPORTANT!
└─ data.db       # VERY IMPORTANT!
```

:::caution
If you are using Docker, please ensure that the `/app/pb_data` directory in the container is mounted on the host, otherwise you will not be able to back up these files on the host.
:::

You can use [Litestream](https://litestream.io/) or other automation tools to perform regular backups.

---

Plugin binaries and manifests are stored in the [plugin directory](./configuration.md#plugin-directory). Back it up if you need to preserve installed plugins.

## Restore data {#restore}

Stop the Certimate service first, then copy all backed up files back to the `pb_data` directory and replace the files with the same name. Restart Certimate.

For a regular restore, use the Certimate version that created the backup. For upgrades, follow the [migration guides](../migrations/index.md). To roll back from v0.5, restore the v0.4 backup you made before upgrading.
