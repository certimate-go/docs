# Develop plugins with the skill

`certimate-plugin-dev` gives Codex and other AI coding assistants a workflow for developing Certimate plugins for DNS-01 challenges, certificate deployment, notifications, and expired certificate cleanup. The skill guides the assistant through Go code, plugin manifests, configuration forms, English and Chinese translations, and verification in Certimate. [certimate-plugin-dev source](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/SKILL.md)

## Install the skill {#install-skill}

To install the skill in Codex for the first time, copy the whole directory from the Certimate plugins repository. It contains reference guides and release workflow templates.

```sh
git clone --depth 1 https://github.com/certimate-go/plugins.git certimate-plugin-tools
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R certimate-plugin-tools/skills/certimate-plugin-dev "${CODEX_HOME:-$HOME/.codex}/skills/"
```

If you are already working in the Certimate plugins repository, ask the assistant to read `skills/certimate-plugin-dev/SKILL.md` directly. For other assistants that support `SKILL.md`, follow their installation instructions and include the entire directory.

## Ask the assistant to implement a plugin {#implement-plugin}

Open your plugin project. Give the assistant the target Certimate version, the plugin capability, the service's API documentation, and its authentication method. Indicate whether the plugin should reuse an existing credential type. Here is a prompt for a DNS plugin.

```text
Use $certimate-plugin-dev to build an Example DNS DNS-01 plugin for Certimate v0.5.
The API documentation is at https://example.com/dns-api. It uses an API token. Add a credential type.
Provide English and Chinese forms. Verify TXT record creation and cleanup after issuance, then test an authentication failure.
```

The assistant can start with the official template or an existing plugin of the same capability. It selects a Go SDK version compatible with the target host and sets `protocol_version` in `manifest.json` to match. The plugin defines its options in `schema/config.json`. A new credential type also needs `schema/access.json`. [Plugin template](https://github.com/certimate-go/plugins/tree/main/_template) · [Independent development guide](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/references/third-party-development.md)

## Verify the plugin in Certimate {#verify-plugin}

1. Run the tests in the plugin's Go module. Ask the assistant to place the manifest, compiled binary, and any icon declared in the manifest in a plugin subdirectory. The binary filename must match the manifest's `binary` field.
2. Start a test instance of the target Certimate version. Set `CERTIMATE_PLUGIN_DIR` to the root directory containing the plugin subdirectory. This example uses a separate data directory.

   ```sh
   CERTIMATE_PLUGIN_DIR="/absolute/path/to/staged-plugins" \
     ./certimate serve --dir "$(mktemp -d)" --http 127.0.0.1:18090
   ```

3. Open `http://127.0.0.1:18090` and complete first-run setup. Confirm that the plugin loaded in **Plugins**, then configure its credential and workflow step.
4. Run the workflow and check the result at the service. Then test a failure or recovery path. For a DNS-01 plugin, check that the TXT record for the test domain is gone after issuance.

For Docker testing, put the plugin subdirectory in the host directory mounted at `/app/plugins`. Build for the container's operating system and CPU architecture. [First-run setup](../getting-started/webui.md#web-ui) · [Docker plugin mount](../getting-started/installation/docker.md#plugin-volume)

## Publish to a custom market {#publish-plugin}

To distribute the plugin through the marketplace, follow the independent development guide to lay out your repository and add the skill's GitHub Actions workflows. They build the platform packages and generate the catalog. After publishing, add the public GitHub repository in Certimate, install the release, and run the workflow again. [Third-party release workflow](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/references/third-party-development.md#add-github-actions-and-release-the-plugin) · [Add a custom market](./plugins.md#custom-market)
