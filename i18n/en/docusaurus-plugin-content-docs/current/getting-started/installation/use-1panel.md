# Deploy on 1Panel

Certimate can be deployed on 1Panel.

---

## Deployment {#deployment}

When installing v0.5, check the container's volume mappings. Mount a writable host directory at `/app/plugins` to preserve installed plugins when the container is recreated. See [Mount the plugin directory](./docker.md#plugin-volume).

### Deploy via App Store {#deploy-via-app-store}

Log in to 1Panel, search for `Certimate` in the App Store, then click the "Install" button.

![Screenshot](https://i.imgur.com/VqyRk38.png)

:::caution
The version updates of Certimate in the 1Panel App Store are maintained by the 1Panel team, and may experience delays.
:::

### Deploy via Docker Compose {#deploy-via-docker-compose}

1Panel supports managing Docker services through it's WebUI. For more details, please refer to the [official user manual](https://docs.1panel.pro/user_manual/containers/introduction/).

Log in 1Panel, select "Containers" -> "Composes" -> "Create", then input content of `docker-compose.yml`, and click the "Confirm" button.

![Screenshot](https://i.imgur.com/PEyf1bG.png)

:::tip
Please read the _[Docker Installation](./docker.md)_ guide for the content of `docker-compose.yml`.

Remember to modify the host path of binding mounts to an absolute path.
:::
