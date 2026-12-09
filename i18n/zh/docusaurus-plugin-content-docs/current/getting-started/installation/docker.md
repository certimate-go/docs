# Docker 安装

推荐熟悉 Docker 的用户采用这种方式安装 Certimate。

---

## 要求 {#prerequisites}

- Docker Engine 1.13.1+
- Docker Compose 1.27.0+

---

## 挂载插件目录 {#plugin-volume}

安装 v0.5 时，将宿主机上的可写目录挂载到容器的 `/app/plugins`。例如，Docker Compose 使用 `./plugins:/app/plugins`。升级镜像或重新创建容器时，继续使用同一个挂载来保留已安装的插件。

此挂载与 `/app/pb_data` 的数据目录分别配置。

## Docker Compose {#docker-compose}

将下面的配置保存为 `docker-compose.yml`，然后在同一目录运行 `docker compose up -d`。数据和已安装的插件分别保存在宿主机的 `data` 与 `plugins` 目录。

```yaml showLineNumbers
version: "3.0"
services:
  certimate:
    image: certimate/certimate:next
    container_name: certimate
    ports:
      - 8090:8090
    volumes:
      - /etc/localtime:/etc/localtime:ro
      - /etc/timezone:/etc/timezone:ro
      - ./data:/app/pb_data
      - ./plugins:/app/plugins
    restart: unless-stopped
```

---

## Docker {#docker}

如果你不想使用 Docker Compose，也可以通过 `docker run` 命令运行：

```bash
# 拉取镜像
docker pull certimate/certimate:next
# 启动容器
docker run -d \
  --name certimate \
  --restart unless-stopped \
  -p 8090:8090 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /etc/timezone:/etc/timezone:ro \
  -v "$(pwd)/plugins:/app/plugins" \
  -v "$(pwd)/data:/app/pb_data" \
  certimate/certimate:next
```

---

## 国内镜像 {#cn-mirror}

由于众所周知的原因，中国大陆用户可能无法正常访问 Docker Hub 并拉取镜像。

我们也为此提供了在阿里云上的加速镜像，它与 Docker Hub 上的版本完全一致，你只需在镜像名前增加仓库前缀 `registry.cn-shanghai.aliyuncs.com`：

```bash
# 拉取镜像
docker pull registry.cn-shanghai.aliyuncs.com/certimate/certimate:next
# 启动容器
docker run -d \
  --name certimate \
  --restart unless-stopped \
  -p 8090:8090 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /etc/timezone:/etc/timezone:ro \
  -v "$(pwd)/plugins:/app/plugins" \
  -v "$(pwd)/data:/app/pb_data" \
  registry.cn-shanghai.aliyuncs.com/certimate/certimate:next
```

---

## 运行指定版本 {#run-the-specified-version}

示例使用 `next` 标签获取已发布的预览镜像。若要固定版本，请指定已发布的 v0.5 标签。正式版发布前，选用对应的预发布标签。

```bash
# 拉取 v0.5.0 镜像
docker pull certimate/certimate:v0.5.0
```

完整的版本清单可以在 [GitHub Releases](https://github.com/certimate-go/certimate/releases) 或 [Docker Hub](https://hub.docker.com/r/certimate/certimate/tags) 页面查阅。

首次启动后，按 [WebUI 首次启动](../webui.md#web-ui)创建管理员。
