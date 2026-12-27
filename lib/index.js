// dsh-eva-skins v3.0 — Host 进程侧入口
// 职责：
//   1. 声明可持久化的插件参数 Config（经由 configForms 实时读写，无需重启）
//   2. 注册统一静态资源路由 /eva-skins-assets（路径穿越防护 + ETag / 304 协商缓存）
//   3. 提供版本查询路由 /eva-skins-version（供胶囊浮窗的更新检查使用）

import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import z from "@deepseek-ai/schemastery";

export const name = "dsh-eva-skins";

export const Config = z.object({
  skin: z
    .union([
      z.const("asuka").description("二号机 · 明日香"),
      z.const("rei").description("零号机 · 绫波丽"),
      z.const("shinji").description("初号机 · 碇真嗣"),
      z.const("mari").description("八号机 · 真希波"),
      z.const("off").description("关闭（恢复 DSH 默认外观）"),
    ])
    .default("asuka")
    .description("当前激活的 EVA 机体皮肤")
    .volatile(),
  bootMode: z
    .union([
      z.const("full").description("完整剧场版（含确认卡）"),
      z.const("fast").description("极速启动版（4 秒）"),
      z.const("daily").description("每日首次自动播放"),
      z.const("off").description("关闭自动开机动画（仍可手动重播）"),
    ])
    .default("full")
    .description("开机动画播放模式")
    .volatile(),
  autoConfirm: z.boolean().default(false).description("驾驶员确认卡 1.2 秒自动通过（关闭则停在 94% 等待手动点击冲至 100%）").volatile(),
  lclOrangeRei: z.boolean().default(false).description("零号机（绫波丽）开机动画使用经典橙色 LCL 注入").volatile(),
  lclOrangeShinji: z.boolean().default(false).description("初号机（碇真嗣）开机动画使用经典橙色 LCL 注入").volatile(),
  lclOrangeMari: z.boolean().default(false).description("八号机（真希波）开机动画使用经典橙色 LCL 注入").volatile(),
  voice: z.boolean().default(true).description("开机动画日语系统播报").volatile(),
  sfx: z.boolean().default(true).description("开机动画 WebAudio 工业合成音效").volatile(),
  lineartOpacity: z.number().min(0).max(50).default(24).description("工作台人物线稿透明度（0–50%）").volatile(),
  blueprintOpacity: z.number().min(0).max(100).default(55).description("NERV 总部工程蓝图浓度（0–100%）").volatile(),
  scanlineOpacity: z.number().min(0).max(100).default(36).description("CRT 扫描线与光带强度（0–100%）").volatile(),
  hudBattery: z.boolean().default(true).description("活动限界 / 内部电源电量仪表").volatile(),
  hudMagi: z.boolean().default(true).description("MAGI 三核 & 上下文同步率仪").volatile(),
  hudBerserk: z.boolean().default(true).description("思考同步率与 400% 暴走模式联动").volatile(),
  manualBerserk: z.boolean().default(false).description("手动开启工作台 400% 暴走视觉态").volatile(),
  hudBlueprint: z.boolean().default(true).description("NERV 总部背景工程蓝图叠层").volatile(),
  telemetryContextMode: z
    .union([z.const("used").description("显示上下文占用率 (CTX %)"), z.const("sync").description("显示上下文同步余量 (SYNC %)")])
    .default("used")
    .description("顶栏 MAGI 遥测上下文读数模式")
    .volatile(),
  telemetryShowCache: z.boolean().default(true).description("顶栏遥测胶囊并排显示缓存命中率").volatile(),
  telemetryShowQuota: z.boolean().default(true).description("顶栏遥测胶囊显示剩余额度微标").volatile(),
  quotaCurrency: z
    .union([z.const("CNY").description("人民币 (¥)"), z.const("USD").description("美元 ($)")])
    .default("CNY")
    .description("本地预算与费用估算币种")
    .volatile(),
  quotaCycle: z
    .union([z.const("monthly").description("按月重置"), z.const("daily").description("按日重置")])
    .default("monthly")
    .description("本地预算重置周期")
    .volatile(),
  quotaBudget: z.number().min(0).max(100000).default(50).description("本地配额预算上限（0 表示仅统计不限额）").volatile(),
});

export const ASSET_PREFIX = "/eva-skins-assets";
const ASSETS_ROOT = resolve(fileURLToPath(new URL("../assets/", import.meta.url)));

export const MIME_TYPES = Object.freeze({
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8",
});

const NO_STORE = { "cache-control": "no-store" };

let cachedVersion = null;
async function readVersion() {
  if (cachedVersion) return cachedVersion;
  try {
    const raw = await readFile(new URL("../package.json", import.meta.url), "utf8");
    cachedVersion = String(JSON.parse(raw).version || "0.0.0");
  } catch {
    cachedVersion = "0.0.0";
  }
  return cachedVersion;
}

function plain(status, message) {
  return new Response(message, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", ...NO_STORE },
  });
}

/** 独立可测的静态资源处理器：含路径穿越拦截 + ETag/304 协商缓存 */
export function createAssetHandler(rootDir = ASSETS_ROOT, prefix = ASSET_PREFIX) {
  const root = resolve(rootDir);
  return async function serveAsset(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405,
        headers: { allow: "GET, HEAD", ...NO_STORE },
      });
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
    } catch {
      return plain(400, "Bad request");
    }
    if (pathname !== prefix && !pathname.startsWith(`${prefix}/`)) {
      return plain(404, "Not found");
    }
    const relative = pathname.slice(prefix.length).replace(/^\/+/, "");
    if (!relative || relative.includes("\0")) {
      return plain(404, "Not found");
    }
    const target = resolve(normalize(join(root, relative)));
    if (target !== root && !target.startsWith(root + sep)) {
      return plain(403, "Forbidden");
    }
    try {
      const info = await stat(target);
      if (!info.isFile()) return plain(404, "Not found");
      const etag = `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
      const headers = {
        "content-type": MIME_TYPES[extname(target).toLowerCase()] ?? "application/octet-stream",
        "content-length": String(info.size),
        etag,
        "cache-control": "public, max-age=3600, must-revalidate",
        "x-content-type-options": "nosniff",
      };
      const inm = request.headers?.get?.("if-none-match");
      if (inm && inm.split(",").map((s) => s.trim()).includes(etag)) {
        return new Response(null, { status: 304, headers });
      }
      if (request.method === "HEAD") {
        return new Response(null, { status: 200, headers });
      }
      const body = await readFile(target);
      return new Response(new Uint8Array(body), { status: 200, headers });
    } catch {
      return plain(404, "Not found");
    }
  };
}

export function apply(ctx) {
  ctx.inject(["settings"], (sctx) => {
    sctx.effect(
      () => sctx.settings.configure({ auto: false }, ctx.fiber),
      "dsh-eva-skins: settings policy",
    );
  });

  ctx.inject(["webServer"], (wctx) => {
    const server = wctx.get("webServer");
    const assetHandler = createAssetHandler(ASSETS_ROOT, ASSET_PREFIX);

    wctx.effect(
      () =>
        server.register({
          kind: "prefix",
          path: ASSET_PREFIX,
          auth: "required",
          resource: assetHandler,
        }),
      "dsh-eva-skins: asset route",
    );

    wctx.effect(
      () =>
        server.register({
          kind: "exact",
          path: "/eva-skins-version",
          auth: "required",
          resource: async () =>
            new Response(JSON.stringify({ version: await readVersion() }), {
              status: 200,
              headers: { "content-type": "application/json; charset=utf-8", ...NO_STORE },
            }),
        }),
      "dsh-eva-skins: version route",
    );
  });
}

export default { name, Config, apply };
