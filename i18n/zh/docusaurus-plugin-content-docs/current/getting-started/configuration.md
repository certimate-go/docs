# 配置

你可以通过 WebUI 来完成 Certimate 的绝大部分配置，除了以下几点。

---

## 修改监听地址 {#set-listening-url}

### 通过二进制安装的 {#via-binary-installation}

出于安全考虑，Certimate 默认监听 `127.0.0.1:8090`，这意味着你只能通过本地地址访问 Certimate。

你可以在启动时修改这个配置：

```bash
# 监听任意 IPv4 地址
./certimate serve --http "0.0.0.0:8090"

# 监听任意 IPv6 地址
./certimate serve --http "[::]:8090"
```

### 通过 Docker 安装的 {#via-docker-installation}

我们提供的 Docker 镜像已在容器内默认监听 `0.0.0.0:8090`。因此你只需要修改其端口映射，即可在宿主机上通过其他地址访问 Certimate。

```bash
docker run -d \
  --name certimate \
  --restart unless-stopped \
  -p 9999:8090 \
  -v /etc/localtime:/etc/localtime:ro \
  -v /etc/timezone:/etc/timezone:ro \
  -v "$(pwd)/data:/app/pb_data" \
  -v "$(pwd)/plugins:/app/plugins" \
  certimate/certimate:latest
```

:::caution
因为需要传输授权凭据、证书私钥等敏感数据，请尽量避免在非可信的网络环境下以 HTTP 方式访问 Certimate。
:::

---

## 自身启用 HTTPS {#set-https-for-certimate}

你可以在终端中执行以下命令，来为 Certimate 自身签发一张 Let's Encrypt 的 SSL 证书，并开启 HTTPS 监听。

```bash
# 请将 `${your-domain.com}` 替换为实际值
./certimate serve ${your-domain.com}
```

:::tip
将使用 HTTP-01 质询完成证书申请，请提前配置好域名解析。
:::

---

## 重置登录密码 {#reset-password}

由于某种原因你忘记了 Certimate 的登录密码，你可以在终端中执行以下命令重置：

```bash
# 请将 `${your-account}` 和 `${your-new-password}` 替换为实际值
./certimate superuser update ${your-account} ${your-new-password}
```

如果你是通过 Docker 部署，你可以通过 `docker exec` 命令进入到容器内再执行上述命令。

---

## HTTP 代理 {#http-proxy}

你可以通过环境变量来设置：

```bash
export HTTP_PROXY="http://proxy.example.com"
export HTTPS_PROXY="http://proxy.example.com"
```

设置后需重启 Certimate 以加载新的环境变量值。

---

## 反向代理 {#reverse-proxy}

以下是一个 Nginx 的配置文件参考：

```conf
server {
  listen 443 ssl;
  server_name your-domain.com;

  location / {
    proxy_set_header Host $host;
    proxy_set_header Connection "upgrade";
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Host $server_name;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_pass http://127.0.0.1:8090;
  }
}
```

如果你想在子路径下访问 Certimate，你需要修改配置文件：

```conf
server {
  listen 443 ssl;
  server_name your-domain.com;

  location = /sub-path {
    return 301 /sub-path/;
  }

  location / {
    proxy_set_header Host $host;
    proxy_set_header Connection "upgrade";
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Host $server_name;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_pass http://127.0.0.1:8090/;
    proxy_redirect / /sub-path/;
  }
}
```

:::caution
因为浏览器的同源策略，如果同一域名下的其他站点存在安全漏洞，也可能会使 Certimate 产生数据泄露。因此，请尽量避免使用子路径。
:::

---

## 初始化管理员 {#initialize-administrator}

空数据目录首次启动时，Certimate 将一次性口令写入启动日志。通过 [WebUI](./webui.md#web-ui) 创建管理员。已有管理员的实例继续使用原账号。

如果之前设置了 `CERTIMATE_ADMIN_USERNAME` 或 `CERTIMATE_ADMIN_PASSWORD`，升级后可从启动配置移除这两个变量。它们不参与 v0.5 的首次初始化。

## 插件目录 {#plugin-directory}

默认目录是 Certimate 进程工作目录下的 `plugins`。可通过 `CERTIMATE_PLUGIN_DIR` 指定其他路径。容器部署时，把此目录挂载到持久化存储。参见 [Docker 安装](./installation/docker.md)和[插件市场](../tutorial/plugins.md)。

## 实验性功能 {#experimental-features}

### 设置工作流最大并发数 {#workflow-concurrency-limit}

为了防止系统资源过载，Certimate 会限制工作流的最大并发数。超出并发限制后，新的执行将进入等待队列。

默认值取决于你的 CPU 核心数。你可以通过环境变量来手动设置：

```bash
export CERTIMATE_WORKFLOW_MAX_WORKERS=16
```

### 设置工作流多进程模式 {#workflow-multiproc-mode}

在 v0.4.0 版本之后，会默认开启多进程模式。你可以通过环境变量来关闭它：

```bash
export CERTIMATE_WORKFLOW_MULTIPROC=0
```
