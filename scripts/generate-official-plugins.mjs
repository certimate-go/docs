import { readFile, writeFile } from "node:fs/promises";

const [indexPath] = process.argv.slice(2);
if (!indexPath) {
  throw new Error("Usage: node scripts/generate-official-plugins.mjs <signed-index.json>");
}

const { payload } = JSON.parse(await readFile(indexPath, "utf8"));
const index = JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
const plugins = index.plugins
  .filter((plugin) => plugin.protocol_version === 4)
  .sort((a, b) => a.provider_type.localeCompare(b.provider_type, "en"));
const links = JSON.parse(
  await readFile(new URL("./official-plugin-links.json", import.meta.url), "utf8"),
);
const missingLinks = plugins.filter((plugin) => !links[plugin.provider_type]);
if (missingLinks.length) {
  throw new Error(
    `Add provider links for ${missingLinks.map((plugin) => plugin.provider_type).join(", ")} in scripts/official-plugin-links.json.`,
  );
}
const date = index.issued_at.slice(0, 10);
const source = "https://github.com/certimate-go/plugins/blob/main/registry/index.json";

const capabilities = [
  { id: "dns", en: "DNS-01 challenge", zh: "DNS-01 质询" },
  { id: "deploy", en: "Certificate deployment", zh: "证书部署" },
  { id: "notify", en: "Notifications", zh: "通知" },
  { id: "purge", en: "Certificate cleanup", zh: "过期证书清除" },
];

const copy = {
  en: {
    title: "Official plugin catalog",
    intro: `This catalog lists the ${plugins.length} plugins for Certimate v0.5 in the [official marketplace index](${source}) published on ${date}.`,
    usage: "Search by name or plugin ID in your instance's **Plugin marketplace**. The marketplace shows which plugins support your server's operating system and CPU architecture. The plugin name links to its source repository. The last column links to the provider or usage documentation.",
    related: "See [Install and manage plugins](../tutorial/plugins.md) for installation steps and [Providers](./providers.md) for integrations built into Certimate.",
    headers: "| Plugin | Plugin ID | Provider or documentation |",
  },
  zh: {
    title: "官方插件目录",
    intro: `本目录收录 ${date} 发布的[官方市场索引](${source})中适用于 Certimate v0.5 的 ${plugins.length} 个插件。`,
    usage: "在 Certimate 的**插件市场**中，可以按名称或插件标识搜索，并查看插件是否支持服务器的操作系统和 CPU 架构。插件名称链接到源码仓库，最后一列链接到提供商或使用文档。",
    related: "安装步骤见[安装和管理插件](../tutorial/plugins.md)。随 Certimate 提供的集成见[提供商](./providers.md)。",
    headers: "| 插件 | 插件标识 | 提供商或使用文档 |",
  },
};

for (const [locale, { title, intro, usage, related, headers }] of Object.entries(copy)) {
  const sections = capabilities.map(({ id, [locale]: label }) => {
    const rows = plugins
      .filter((plugin) => plugin.capability === id)
      .map((plugin) => {
        const name = plugin.i18n[locale].name.replace(/[|\[\]{}<>]/g, "\\$&");
        const link = new URL(links[plugin.provider_type]);
        return `| [${name}](https://github.com/${plugin.repository}) | \`${plugin.provider_type}\` | [${link.hostname}](<${link.href}>) |`;
      });
    return [
      `## ${label} (${rows.length}) {#${id}}`,
      "",
      headers,
      "| --- | --- | --- |",
      ...rows,
    ].join("\n");
  });

  const content = [`# ${title}`, intro, usage, related, ...sections, ""].join("\n\n");
  const path = `../i18n/${locale}/docusaurus-plugin-content-docs/current/reference/official-plugins.md`;
  await writeFile(new URL(path, import.meta.url), content.trimEnd() + "\n");
}
