# Deploy on aaPanel

Certimate can be deployed on aaPanel.

---

## Deployment {#deployment}

When installing v0.5, check the container's volume mappings. Mount a writable host directory at `/app/plugins` to preserve installed plugins when the container is recreated. See [Mount the plugin directory](./docker.md#plugin-volume).

aaPanel supports managing Docker services through it's WebUI. For more details, please refer to the [official user manual](https://www.aapanel.com/docs/Function/Docker.html).

Log in aaPanel, select "Docker" -> "Compose" -> "Add Compose", then input content of `docker-compose.yml`, and click the "Confirm" button.

![Screenshot](https://i.imgur.com/T1iObXW.jpeg)

:::tip
Please read the _[Docker Installation](./docker.md)_ guide for the content of `docker-compose.yml`.

Remember to modify the host path of binding mounts to an absolute path.
:::
