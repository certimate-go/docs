# Docker Installation

It is recommended for users that familiar with Docker.

---

## Prerequisites {#prerequisites}

- Docker Engine 1.13.1+
- Docker Compose 1.27.0+

---

## Mount the plugin directory {#plugin-volume}

When installing v0.5, mount a writable host directory at `/app/plugins` inside the container. For example, use `./plugins:/app/plugins` in Docker Compose. Keep the same mount when updating the image or recreating the container to preserve installed plugins.

Configure this mount separately from the `/app/pb_data` data directory.

## Docker Compose {#docker-compose}

Save the following configuration as `docker-compose.yml` and run `docker compose up -d` in the same directory. Data and installed plugins are stored under `data` and `plugins` on the host.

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

If you don't want to use Docker Compose, you can also run it through `docker run` command:

```bash
# Pull image
docker pull certimate/certimate:next
# Start container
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

## Run the specified version {#run-the-specified-version}

The examples use the `next` tag for a published preview image. To pin a build, specify a published v0.5 tag. Before the stable release, use the corresponding pre-release tag.

```bash
# Pull image of v0.5.0
docker pull certimate/certimate:v0.5.0
```

You can view the full version list on [GitHub Releases](https://github.com/certimate-go/certimate/releases) or [Docker Hub](https://hub.docker.com/r/certimate/certimate/tags) pages.

After first startup, [initialize the administrator in the WebUI](../webui.md#web-ui).
