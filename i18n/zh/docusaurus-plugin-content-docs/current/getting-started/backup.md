# 备份与还原

如果需要升级 Certimate 或将安装转移到新服务，可以备份所有数据，以便稍后重新安装。

---

## 备份数据 {#backup}

Certimate 使用 SQLite 来存储全部数据，它位于你的安装路径的 `pb_data` 目录下。你可以将该目录下的全部文件复制到其他路径。

一个典型的 `pb_data` 目录结构如下：

```
.
├─ backups/
├─ storage/
├─ auxiliary.db  # VERY IMPORTANT!
└─ data.db       # VERY IMPORTANT!
```

:::caution
如果你正在使用 Docker 部署，请确保容器内的 `/app/pb_data` 目录已经挂载到宿主机上，否则你将无法在宿主机上备份这些文件。

当然，你还可以选择使用 `docker cp` 命令来备份容器内的文件。
:::

你可以使用 [Litestream](https://litestream.io/) 或其他自动化工具来执行定期备份。

---

插件二进制和清单位于[插件目录](./configuration.md#plugin-directory)。如果需要保留已安装的插件，也备份该目录。

## 还原数据 {#restore}

先停止 Certimate 服务运行，然后将备份过的全部文件复制回 `pb_data` 目录下并替换同名文件，重启 Certimate 即可。

常规还原时，使用与备份相同的 Certimate 版本。跨版本升级按[迁移指南](../migrations/index.md)操作。需要从 v0.5 回退时，恢复升级前的 v0.4 数据备份。
