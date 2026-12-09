# 使用 skill 开发插件

`certimate-plugin-dev` 为 Codex 等 AI 编程助手提供 Certimate 插件的开发步骤。你可以用它开发 DNS-01 质询、证书部署、通知和过期证书清除插件。它会指导助手生成 Go 代码、插件清单、配置表单和中英文翻译，并在 Certimate 中验证插件。 [certimate-plugin-dev 源码](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/SKILL.md)

## 安装 skill {#install-skill}

首次安装到 Codex 时，从 Certimate 插件仓库复制整个 skill 目录。目录中包含参考文档和发布工作流模板。

```sh
git clone --depth 1 https://github.com/certimate-go/plugins.git certimate-plugin-tools
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R certimate-plugin-tools/skills/certimate-plugin-dev "${CODEX_HOME:-$HOME/.codex}/skills/"
```

如果你在 Certimate 插件仓库内工作，也可以直接让助手读取 `skills/certimate-plugin-dev/SKILL.md`。其他支持 `SKILL.md` 的助手可按各自的安装方式导入整个目录。

## 让助手实现插件 {#implement-plugin}

打开你自己的插件项目，告诉助手目标 Certimate 版本、需要的插件类型、服务的 API 文档和认证方式。说明是否复用已有的授权凭据类型。下面是一条 DNS 插件开发指令。

```text
使用 $certimate-plugin-dev 为 Example DNS 开发 DNS-01 插件，目标宿主为 Certimate v0.5。
API 文档为 https://example.com/dns-api，认证使用 API Token。请新增授权凭据类型。
提供中英文表单，验证 TXT 记录能创建并在签发后清理，再验证认证失败时的处理。
```

助手可以从官方模板或同类插件开始，选择与目标宿主兼容的 Go SDK 版本，并使 `manifest.json` 的 `protocol_version` 与之匹配。插件使用 `schema/config.json` 定义参数。新增凭据类型时，还需提供 `schema/access.json`。 [插件模板](https://github.com/certimate-go/plugins/tree/main/_template) · [独立开发指南](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/references/third-party-development.md)

## 在 Certimate 中验证插件 {#verify-plugin}

1. 在插件 Go 模块中运行测试，让助手将插件清单、编译好的二进制和清单中声明的图标放入同一个插件子目录。二进制文件名要与清单的 `binary` 字段一致。
2. 用目标版本的 Certimate 启动测试实例，把 `CERTIMATE_PLUGIN_DIR` 指向包含该插件子目录的根目录。以下命令使用独立的数据目录。

   ```sh
   CERTIMATE_PLUGIN_DIR="/absolute/path/to/staged-plugins" \
     ./certimate serve --dir "$(mktemp -d)" --http 127.0.0.1:18090
   ```

3. 在浏览器打开 `http://127.0.0.1:18090`，完成首次初始化。在 **插件市场** 确认插件已加载，然后配置对应的授权凭据和工作流节点。
4. 运行工作流，检查服务端的实际结果，再验证一个失败或恢复场景。以 DNS-01 为例，检查签发完成后测试域名的 TXT 记录已清理。

使用 Docker 测试时，将插件子目录放到宿主机上挂载至 `/app/plugins` 的目录中。编译目标要匹配容器的操作系统和 CPU 架构。 [首次启动](../getting-started/webui.md#web-ui) · [Docker 插件挂载](../getting-started/installation/docker.md#plugin-volume)

## 发布到自定义市场 {#publish-plugin}

如果要让其他实例通过插件市场安装，按独立开发指南布置仓库并添加 skill 随附的 GitHub Actions 工作流。工作流为各平台打包插件，并生成市场目录。发布后，在 Certimate 中添加公开的 GitHub 仓库，安装新版本并再运行一次工作流。 [第三方插件发布流程](https://github.com/certimate-go/plugins/blob/main/skills/certimate-plugin-dev/references/third-party-development.md#add-github-actions-and-release-the-plugin) · [添加自定义市场](./plugins.md#custom-market)
