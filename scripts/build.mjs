// 构建脚本：把 src/ 模块打包为 DSH 浏览器模块格式与预览台 bundle
//   lib/client.js              主包（工作台主题 + 胶囊战术浮窗 + 5 大 NERV HUD + 设置页）
//   lib/client.cinema.js       懒加载 chunk（Three.js + 原创 3D/2D 开机动画 + WebAudio 音效）
//   scripts/harness/cinema.bundle.js  独立浏览器预览台 bundle（不进 npm 包）

import { build } from "esbuild";
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const ROOT = new URL("../", import.meta.url);
const pkg = JSON.parse(await readFile(new URL("package.json", ROOT), "utf8"));
const ID = pkg.name;
const watch = process.argv.includes("--watch");
const minify = !process.argv.includes("--dev");
const cinemaOnly = process.argv.includes("--cinema-only");

const common = {
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: ["chrome120", "safari17"],
  external: ["react", "react-dom"],
  jsx: "transform",
  jsxFactory: "React.createElement",
  jsxFragment: "React.Fragment",
  loader: { ".css": "text", ".jsx": "jsx", ".svg": "text" },
  minify,
  legalComments: "none",
  write: false,
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
};

function wrapMain(code) {
  return `window.__ModuleLoader__.load({ id: ${JSON.stringify(ID)}, factory: (require) => {
var __dshRequire = require;
var module = { exports: {} };
var exports = module.exports;
${code}
return module.exports;
} });
`;
}

function wrapChunk(chunkName, code) {
  return `window.__ModuleLoader__.load({ id: ${JSON.stringify(ID)}, chunk: ${JSON.stringify(chunkName)}, factory: (require) => {
var module = { exports: {} };
var exports = module.exports;
${code}
return module.exports;
} });
`;
}

async function exists(url) {
  try {
    await access(url);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  await mkdir(new URL("lib/", ROOT), { recursive: true });
  await mkdir(new URL("scripts/harness/", ROOT), { recursive: true });

  const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)} KiB`;
  const summary = [];

  // 1. 懒加载开机动画 chunk（DSH 模块格式）
  const cinemaEntry = fileURLToPath(new URL("src/cinema/index.js", ROOT));
  const cinemaRes = await build({ ...common, entryPoints: [cinemaEntry] });
  const cinemaCode = cinemaRes.outputFiles[0].text;
  await writeFile(new URL("lib/client.cinema.js", ROOT), wrapChunk("client.cinema.js", cinemaCode));
  summary.push(`lib/client.cinema.js ${kb(cinemaCode)}`);

  // 2. 独立浏览器预览台 ESM bundle（供 scripts/harness/cinema.html 直接加载测试）
  const harnessRes = await build({
    ...common,
    format: "esm",
    external: [],
    entryPoints: [cinemaEntry],
  });
  await writeFile(new URL("scripts/harness/cinema.bundle.js", ROOT), harnessRes.outputFiles[0].text);
  summary.push(`harness/cinema.bundle.js ${kb(harnessRes.outputFiles[0].text)}`);

  // 3. 主客户端包（当 src/client/index.js 存在且非 --cinema-only 时编译）
  const clientUrl = new URL("src/client/index.js", ROOT);
  if (!cinemaOnly && (await exists(clientUrl))) {
    const clientRes = await build({ ...common, entryPoints: [fileURLToPath(clientUrl)] });
    const clientCode = clientRes.outputFiles[0].text;
    await writeFile(new URL("lib/client.js", ROOT), wrapMain(clientCode));
    summary.push(`lib/client.js ${kb(clientCode)}`);
  }

  console.log(`[build] ${summary.join(" · ")}`);
}

await run();

if (watch) {
  const { watch: fsWatch } = await import("node:fs");
  let timer;
  fsWatch(fileURLToPath(new URL("src/", ROOT)), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => run().catch((e) => console.error(e.message)), 120);
  });
  console.log("[build] watching src/ ...");
}
