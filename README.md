# 📄 Documentation for [Certimate](https://github.com/certimate-go/certimate)

Please visit [docs.certimate.me](https://docs.certimate.me/).

## Contributing

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator. Site content is written in Markdown format located in `docs`. For simple edits, you can directly edit the file on GitHub and generate a Pull Request.

### Installation

```shell
> npm install
```

### Local Development

```shell
> npm run start
```

This command opens `/` and serves both languages on the same port with live updates. Chinese browser locales open `/zh-CN/`, and all other locales open `/en-US/`. Use the language menu to switch languages or open a localized URL directly. Use `npm run start:zh` or `npm run start:en` to start just one language.

### Build

```shell
> npm run build
```

This command generates static content for all languages in the `build` directory. Run `npm run serve` to preview the build and switch languages locally.

### Refresh the official plugin catalog

Add provider websites or usage documentation for new plugins to `scripts/official-plugin-links.json`. From the docs repository, regenerate the English and Chinese v0.5 catalog pages from the published signed index in the sibling `plugins` repository.

```shell
node scripts/generate-official-plugins.mjs ../plugins/registry/index.json
```
