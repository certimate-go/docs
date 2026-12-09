# Configuration

You can configure most of the parameters of Certimate through WebUI, except for the following points.

---

## Set the listening URL {#set-listening-url}

### Via binary installation {#via-binary-installation}

For security reasons, Certimate defaults to listening on `127.0.0.1:8090`, which means you can only access Certimate through the local address.

You can configure this at startup:

```bash
# Listen IPv4
./certimate serve --http "0.0.0.0:8090"

# Listen IPv6
./certimate serve --http "[::]:8090"
```

### Via Docker installation {#via-docker-installation}

The Docker image we provided is already listening to `0.0.0.0:8090` by default within the container. Therefore, you only need to modify its port mapping to access Certimate through other addresses on the host.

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
Due to the need to transmit sensitive data such as credentials and certificates, please try to avoid accessing Certimate via HTTP under non-trusted networks.
:::

---

## Set HTTPS for Certimate {#set-https-for-certimate}

You can execute the following command in the terminal to issue a SSL certificate from Let's Encrypt for Certimate itself and enable HTTPS listening.

```bash
./certimate serve ${your-domain.com}
```

:::tip
HTTP-01 challenge will be used. Please add domain name resolution record in advance.
:::

---

## Reset password {#reset-password}

If you have forgotten the login password for Certimate, you can execute the following command in the terminal to reset it:

```bash
./certimate superuser update ${your-account} ${your-new-password}
```

If you deploy through Docker, you can use `docker exec` command to enter the container and execute the above command.

---

## HTTP proxy {#http-proxy}

You can set it through environment variables:

```bash
export HTTP_PROXY="http://proxy.example.com"
export HTTPS_PROXY="http://proxy.example.com"
```

You need to restart Certimate to load the new environment variable values after setting.

---

## Reverse proxy {#reverse-proxy}

Here is a sample configuration file for Nginx:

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

If you want to access Certimate under a sub-path, you need to modify the configuration file:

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
Due to browser same-origin policies, if other sites under the same domain have security vulnerabilities, they could potentially lead to data leaks in Certimate. Therefore, we strongly recommend avoiding the use of sub-paths whenever possible.
:::

---

## Initialize the administrator {#initialize-administrator}

On first startup with an empty data directory, Certimate prints a one-time token to the startup log. Create the administrator in the [WebUI](./webui.md#web-ui). An instance with an existing administrator continues to use that account.

If you set `CERTIMATE_ADMIN_USERNAME` or `CERTIMATE_ADMIN_PASSWORD` before upgrading, remove both variables from the startup configuration. The v0.5 installer does not use them.

## Plugin directory {#plugin-directory}

The default is the `plugins` folder under the Certimate process's working directory. Set `CERTIMATE_PLUGIN_DIR` to use a different location. For a container deployment, mount the directory on persistent storage. See [Docker Installation](./installation/docker.md) and [Install and manage plugins](../tutorial/plugins.md).

## Experimental features {#experimental-features}

### Control the concurrency of workflow {#workflow-concurrency-limit}

Certimate will limit the maximum concurrency of the workflows to avoid system resource overload. After exceeding the concurrency limit, new executions will enter the waiting queue.

The default limit depends on your CPU numbers. You can set it through environment variables:

```bash
export CERTIMATE_WORKFLOW_MAX_WORKERS=16
```

### Control multi-process mode of workflow {#workflow-multiproc-mode}

After v0.4.0, multi-process mode will be enabled by default. You can close it through environment variables:

```bash
export CERTIMATE_WORKFLOW_MULTIPROC=0
```
