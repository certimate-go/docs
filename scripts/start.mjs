import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const require = createRequire(import.meta.url);
const docusaurus = require.resolve("@docusaurus/core/bin/docusaurus.mjs");
const args = process.argv.slice(2);
const englishHost = "127.0.0.1";

const portProbe = createServer().listen(0, englishHost);
await once(portProbe, "listening");
const { port: englishPort } = portProbe.address();
portProbe.close();
await once(portProbe, "close");

const servers = [
  start("en", ["--host", englishHost, "--port", String(englishPort)]),
  start("zh", []),
];

function start(locale, options) {
  return spawn(process.execPath, [docusaurus, "start", ...args, "--locale", locale, ...options, "--no-open"], {
    env: {
      ...process.env,
      CERTIMATE_DOCS_EN_PORT: String(englishPort),
      CERTIMATE_DOCS_OPEN_ROOT: locale === "zh" && !args.includes("--no-open") ? "1" : "0",
      DOCUSAURUS_GENERATED_FILES_DIR_NAME: `.docusaurus/${locale}`,
    },
    stdio: "inherit",
  });
}

let stopping = false;
function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const server of servers) server.kill();
}

for (const server of servers) {
  server.once("exit", (code) => stop(code ?? 1));
  server.once("error", (error) => {
    console.error(error);
    stop(1);
  });
}
process.once("SIGINT", () => stop(0));
process.once("SIGTERM", () => stop(0));
