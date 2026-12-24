// 核心防回归单元测试（node --test，零外部测试框架依赖）
// 覆盖：
//   1. 四机体配置完整性、素材真实存在性、Host/Client ASSET_PREFIX 一致性与隔离红线
//   2. Host 静态路由路径穿越防护 (403/404)、405 拦截、ETag/304 协商缓存、字体 MIME
//   3. 参数消毒与边界钳制（含 v3.0 遥测与配额字段）
//   4. 活动限界时钟、电量分段、回合起始时间提取与 MAGI 上下文同步率
//   5. computeContextMetrics（待机 / 正常 / 警告 / 临界 / 75% 压缩提示 / 三段构成占比）
//   6. computeCacheMetrics（0 输入防除零 / 全命中 / 分档命中 / 本轮 vs 会话均值 / 节省费用 & 自定义单价）
//   7. recordSessionLedgerDelta & 账本持久化（单调水位只计正差值 / 不重复计费 / 跨会话隔离 / 按日按月分桶）
//   8. computeQuotaMetrics（LIVE QUOTA 主钱包+赠金 / LOCAL BUDGET 正常-20%警告-5%临界 / budget=0 诚实未配置）
//   9. extractTurnTelemetry（过滤 turn-tail / 排序截断 / 多模型聚合与占比排序）

import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { readFile, stat } from "node:fs/promises";

import {
  ASSET_PREFIX as CLIENT_ASSET_PREFIX,
  SKIN_IDS,
  UNIT_KEYS,
  UNITS,
  getUnit,
  isValidSkin,
  VOICE_CUES,
} from "../src/shared/units.js";
import { createAssetHandler, ASSET_PREFIX as HOST_ASSET_PREFIX } from "../lib/index.js";
import { sanitizePrefs, DEFAULTS } from "../src/client/prefs.js";
import {
  formatActivityClock,
  batterySegments,
  computeContextSync,
  extractTurnStartTime,
} from "../src/client/running-adapter.js";
import {
  LEDGER_STORAGE_KEY,
  USD_TO_CNY,
  computeCacheMetrics,
  computeContextMetrics,
  computeQuotaMetrics,
  createEmptyLedger,
  estimateTokenCostCny,
  extractTurnTelemetry,
  formatMoney,
  formatResetCountdown,
  formatTokensCompact,
  getLocalBucketKeys,
  loadUsageLedger,
  recordSessionLedgerDelta,
  resolveModelPricing,
  saveUsageLedger,
} from "../src/client/telemetry.js";

const ROOT_DIR = resolve(fileURLToPath(new URL("../", import.meta.url)));
const ASSETS_DIR = resolve(ROOT_DIR, "assets");

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(k, String(v));
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

test("四套机体配置完整、素材全部真实存在，且 Host/Client ASSET_PREFIX 与打包隔离红线一致", async () => {
  assert.equal(HOST_ASSET_PREFIX, "/eva-skins-assets");
  assert.equal(CLIENT_ASSET_PREFIX, HOST_ASSET_PREFIX);

  // 红线断言：lib/index.js 不得导入 ../src/*（因为 npm 发布包不含 src/）
  const hostSource = await readFile(resolve(ROOT_DIR, "lib/index.js"), "utf8");
  assert.equal(/\.\.\/src\//.test(hostSource), false, "lib/index.js must not import from ../src/");

  assert.deepEqual(SKIN_IDS, ["off", "asuka", "rei", "shinji", "mari"]);
  assert.equal(UNIT_KEYS.length, 4);
  assert.equal(isValidSkin("mari"), true);
  assert.equal(isValidSkin("unknown"), false);

  const seenIds = new Set();
  for (const key of UNIT_KEYS) {
    const u = UNITS[key];
    assert.ok(u, `missing unit ${key}`);
    assert.equal(u.key, key);
    assert.ok(!seenIds.has(u.id), `duplicate unit id ${u.id}`);
    seenIds.add(u.id);
    assert.equal(getUnit(u.id).key, key);
    assert.ok(u.palette.bg && u.palette.accent && u.palette.marking);

    for (const rel of [u.assets.avatar, u.assets.lineart, u.assets.nervMark]) {
      const info = await stat(resolve(ASSETS_DIR, rel));
      assert.ok(info.isFile() && info.size > 0, `asset missing or empty: ${rel}`);
    }
  }
  assert.equal(VOICE_CUES.length, 6);

  // 关键共享音频与字体资产必须存在
  for (const rel of [
    "audio/voice.mp3",
    "fonts/DSEG7Classic-BoldItalic.ttf",
    "fonts/OFL-DSEG.txt",
    "fonts/barlow-condensed-600.woff2",
    "fonts/share-tech-mono-400.woff2",
  ]) {
    const info = await stat(resolve(ASSETS_DIR, rel));
    assert.ok(info.isFile() && info.size > 0, `shared asset missing: ${rel}`);
  }
});

test("Host 静态路由路径穿越防护、ETag 与 304 协商缓存及字体 MIME", async () => {
  const handler = createAssetHandler(ASSETS_DIR, HOST_ASSET_PREFIX);

  // 路径穿越必须拒绝（403 或 404）
  for (const bad of [
    "http://127.0.0.1/eva-skins-assets/../package.json",
    "http://127.0.0.1/eva-skins-assets/%2e%2e/package.json",
    "http://127.0.0.1/eva-skins-assets/..%5cpackage.json",
  ]) {
    const res = await handler(new Request(bad));
    assert.ok(res.status === 403 || res.status === 404, `expected 403/404 for ${bad}, got ${res.status}`);
  }

  // 非 GET/HEAD 拒绝 405
  const postRes = await handler(new Request("http://127.0.0.1/eva-skins-assets/audio/voice.mp3", { method: "POST" }));
  assert.equal(postRes.status, 405);

  // 正常获取 + ETag + If-None-Match 返回 304
  const okRes = await handler(new Request("http://127.0.0.1/eva-skins-assets/audio/voice.mp3"));
  assert.equal(okRes.status, 200);
  assert.equal(okRes.headers.get("content-type"), "audio/mpeg");
  const etag = okRes.headers.get("etag");
  assert.ok(etag && etag.startsWith('W/"'), "missing weak ETag");

  const notMod = await handler(
    new Request("http://127.0.0.1/eva-skins-assets/audio/voice.mp3", {
      headers: { "if-none-match": etag },
    }),
  );
  assert.equal(notMod.status, 304);

  // DSEG7 字体 HEAD 请求返回 font/ttf
  const fontRes = await handler(
    new Request("http://127.0.0.1/eva-skins-assets/fonts/DSEG7Classic-BoldItalic.ttf", { method: "HEAD" }),
  );
  assert.equal(fontRes.status, 200);
  assert.equal(fontRes.headers.get("content-type"), "font/ttf");
});

test("参数消毒与边界钳制（含遥测与配额配置项）", () => {
  const clean = sanitizePrefs({
    skin: "rei",
    bootMode: "fast",
    lineartOpacity: 999,
    blueprintOpacity: -20,
    scanlineOpacity: 42,
    hudBattery: false,
    telemetryContextMode: "sync",
    telemetryShowCache: false,
    telemetryShowQuota: false,
    quotaCurrency: "USD",
    quotaCycle: "daily",
    quotaBudget: 123.456,
  });
  assert.equal(clean.skin, "rei");
  assert.equal(clean.bootMode, "fast");
  assert.equal(clean.lineartOpacity, 50);
  assert.equal(clean.blueprintOpacity, 0);
  assert.equal(clean.scanlineOpacity, 42);
  assert.equal(clean.hudBattery, false);
  assert.equal(clean.telemetryContextMode, "sync");
  assert.equal(clean.telemetryShowCache, false);
  assert.equal(clean.telemetryShowQuota, false);
  assert.equal(clean.quotaCurrency, "USD");
  assert.equal(clean.quotaCycle, "daily");
  assert.equal(clean.quotaBudget, 123.46);

  const clamped = sanitizePrefs({
    skin: "hacker",
    bootMode: "bogus",
    telemetryContextMode: "invalid",
    quotaCurrency: "EUR",
    quotaCycle: "yearly",
    quotaBudget: -50,
  });
  assert.equal(clamped.skin, DEFAULTS.skin);
  assert.equal(clamped.bootMode, DEFAULTS.bootMode);
  assert.equal(clamped.telemetryContextMode, DEFAULTS.telemetryContextMode);
  assert.equal(clamped.quotaCurrency, DEFAULTS.quotaCurrency);
  assert.equal(clamped.quotaCycle, DEFAULTS.quotaCycle);
  assert.equal(clamped.quotaBudget, 0);

  const cappedBudget = sanitizePrefs({ quotaBudget: 999999 });
  assert.equal(cappedBudget.quotaBudget, 100000);
});

test("活动限界时钟、电量分段、回合起始时间与 MAGI 上下文同步率计算", () => {
  assert.deepEqual(formatActivityClock(65430), { main: "01:05", cs: "43", totalSec: 65.43 });
  assert.deepEqual(formatActivityClock(-5), { main: "00:00", cs: "00", totalSec: 0 });
  assert.equal(batterySegments(0, 300, 8).lit, 8);
  assert.equal(batterySegments(270, 300, 8).level, "critical");

  assert.equal(computeContextSync(undefined).level, "standby");
  assert.equal(computeContextSync({ projectedTokens: 20000, contextWindow: 100000 }).level, "ok");
  assert.equal(computeContextSync({ projectedTokens: 78000, contextWindow: 100000 }).level, "warn");
  assert.equal(computeContextSync({ projectedTokens: 95000, contextWindow: 100000 }).level, "critical");

  const openSnap = {
    navigation: { items: () => [{ anchorKey: "n1" }] },
    nodes: new Map([["n1", { location: { kind: "step", turn: { status: "open", start: { time: 1700000123456 } } } }]]),
  };
  assert.equal(extractTurnStartTime(openSnap), 1700000123456);
  assert.equal(extractTurnStartTime(null), undefined);
});

test("computeContextMetrics：待机/正常/警戒/临界分档、三段占比与 75% 压缩边界", () => {
  // standby（未上报或窗口为 0）
  const standby = computeContextMetrics(undefined, undefined);
  assert.equal(standby.known, false);
  assert.equal(standby.level, "standby");
  assert.equal(standby.litCores, 0);
  assert.equal(standby.usedPct, undefined);
  assert.equal(standby.syncPct, undefined);
  assert.equal(standby.suggestCompact, false);
  assert.equal(standby.segments, null);

  const zeroWin = computeContextMetrics({ pressureTokens: 1000, contextWindow: 0 });
  assert.equal(zeroWin.known, false);
  assert.equal(zeroWin.level, "standby");

  // <70% ok + pressureTokens 回退 + contextBreakdown 三段构成占比
  const ok = computeContextMetrics(
    { pressureTokens: 50000, contextWindow: 100000 },
    { systemTokens: 10000, toolsTokens: 15000, messageTokens: 25000 },
  );
  assert.equal(ok.known, true);
  assert.equal(ok.level, "ok");
  assert.equal(ok.litCores, 3);
  assert.equal(ok.usedPct, 50);
  assert.equal(ok.syncPct, 50);
  assert.equal(ok.suggestCompact, false);
  assert.ok(ok.segments);
  assert.equal(ok.segments.systemPct, 10);
  assert.equal(ok.segments.toolsPct, 15);
  assert.equal(ok.segments.messagePct, 25);
  assert.equal(ok.segments.systemPct + ok.segments.toolsPct + ok.segments.messagePct, ok.usedPct);

  // 70%–74.9%：warn 但未触及 75% 压缩提示
  const warnLow = computeContextMetrics({ projectedTokens: 74900, contextWindow: 100000 });
  assert.equal(warnLow.level, "warn");
  assert.equal(warnLow.litCores, 2);
  assert.equal(warnLow.suggestCompact, false);

  // 75.0% 精确边界：warn 且触发 suggestCompact
  const warn75 = computeContextMetrics({ projectedTokens: 75000, contextWindow: 100000 });
  assert.equal(warn75.level, "warn");
  assert.equal(warn75.suggestCompact, true);

  // 89.9%：仍为 warn
  const warnHigh = computeContextMetrics({ projectedTokens: 89900, contextWindow: 100000 });
  assert.equal(warnHigh.level, "warn");
  assert.equal(warnHigh.litCores, 2);
  assert.equal(warnHigh.suggestCompact, true);

  // >=90%：critical（1 核点亮 + 压缩提示），超 100% 钳制在 100/0
  const crit90 = computeContextMetrics({ projectedTokens: 90000, contextWindow: 100000 });
  assert.equal(crit90.level, "critical");
  assert.equal(crit90.litCores, 1);
  assert.equal(crit90.suggestCompact, true);

  const overflow = computeContextMetrics({ projectedTokens: 150000, contextWindow: 100000 });
  assert.equal(overflow.usedPct, 100);
  assert.equal(overflow.syncPct, 0);
  assert.equal(overflow.level, "critical");
});

test("computeCacheMetrics：全命中/部分命中/0 输入防除零/本轮 vs 会话均值/节省费用", () => {
  // 0 输入防除零
  const empty = computeCacheMetrics({
    uncachedInputTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    outputTokens: 0,
  });
  assert.equal(empty.sessionHitPct, null);
  assert.equal(empty.lastTurnHitPct, null);
  assert.equal(empty.level, "standby");
  assert.equal(empty.readSharePct, 0);
  assert.equal(empty.writeSharePct, 0);
  assert.equal(empty.uncachedSharePct, 0);
  assert.equal(empty.savedCny, 0);
  assert.equal(empty.costCny, 0);

  // 全命中（deepseek-chat: input 2.0, cacheRead 0.2, output 8.0 CNY/1M）
  const fullHit = computeCacheMetrics(
    { uncachedInputTokens: 0, cacheReadTokens: 1_000_000, cacheWriteTokens: 0, outputTokens: 100_000 },
    { uncachedInputTokens: 0, cacheReadTokens: 50_000, cacheWriteTokens: 0 },
    "deepseek-chat",
  );
  assert.equal(fullHit.sessionHitPct, 100);
  assert.equal(fullHit.lastTurnHitPct, 100);
  assert.equal(fullHit.level, "high");
  assert.equal(fullHit.readSharePct, 100);
  assert.equal(fullHit.savedTokens, 1_000_000);
  assert.ok(Math.abs(fullHit.savedCny - 1.8) < 1e-9, `expected savedCny 1.8, got ${fullHit.savedCny}`);
  assert.ok(Math.abs(fullHit.costCny - 1.0) < 1e-9, `expected costCny 1.0, got ${fullHit.costCny}`);

  // 部分命中：会话均值 50% (mid)，但本轮 90%，验证二者独立计算
  const partial = computeCacheMetrics(
    { uncachedInputTokens: 30_000, cacheReadTokens: 50_000, cacheWriteTokens: 20_000, outputTokens: 5_000 },
    { uncachedInputTokens: 1_000, cacheReadTokens: 9_000, cacheWriteTokens: 0 },
    "deepseek-reasoner",
  );
  assert.equal(partial.sessionHitPct, 50);
  assert.equal(partial.lastTurnHitPct, 90);
  assert.equal(partial.level, "mid");
  assert.equal(partial.readSharePct, 50);
  assert.equal(partial.writeSharePct, 20);
  assert.equal(partial.uncachedSharePct, 30);
  // deepseek-reasoner: (4.0 - 1.0) * 50_000 / 1e6 = 0.15 CNY
  assert.ok(Math.abs(partial.savedCny - 0.15) < 1e-9);

  // 低命中率（<35% low）且本轮未上报 cacheReadTokens 时 lastTurnHitPct 为 null
  const lowHit = computeCacheMetrics(
    { uncachedInputTokens: 80_000, cacheReadTokens: 20_000, cacheWriteTokens: 0, outputTokens: 2_000 },
    { uncachedInputTokens: 10_000 },
    "deepseek-chat",
  );
  assert.equal(lowHit.sessionHitPct, 20);
  assert.equal(lowHit.lastTurnHitPct, null);
  assert.equal(lowHit.level, "low");

  // 自定义单价覆盖
  const custom = { enabled: true, inputPerM: 10, cacheReadPerM: 1, cacheWritePerM: 10, outputPerM: 20 };
  assert.equal(resolveModelPricing("any-model", custom).id, "custom");
  const customCost = estimateTokenCostCny(
    { uncachedInputTokens: 100_000, cacheReadTokens: 100_000, cacheWriteTokens: 0, outputTokens: 50_000 },
    "any-model",
    custom,
  );
  // cost = (100k*10 + 100k*1 + 50k*20) / 1e6 = 2.1; saved = 100k*(10-1)/1e6 = 0.9
  assert.ok(Math.abs(customCost.costCny - 2.1) < 1e-9);
  assert.ok(Math.abs(customCost.savedCny - 0.9) < 1e-9);
});

test("recordSessionLedgerDelta：单调水位只计正差值、不重复计费、跨会话隔离与按日/月分桶", () => {
  const day1 = new Date(2026, 11, 13, 10, 0, 0); // 2026-12-13
  const day2 = new Date(2026, 11, 14, 9, 30, 0); // 2026-12-14（同月次日）
  const nextMonth = new Date(2027, 0, 2, 8, 0, 0); // 2027-01-02（跨月）
  const { dayKey: d1, monthKey: m1 } = getLocalBucketKeys(day1);
  const { dayKey: d2 } = getLocalBucketKeys(day2);
  const { dayKey: d3, monthKey: m2 } = getLocalBucketKeys(nextMonth);

  let ledger = createEmptyLedger();

  // 空输入或 0 token 不入账
  assert.equal(recordSessionLedgerDelta(ledger, "", { uncachedInputTokens: 100 }, "deepseek-chat", day1).changed, false);
  assert.equal(recordSessionLedgerDelta(ledger, "sess-A", { uncachedInputTokens: 0 }, "deepseek-chat", day1).changed, false);

  // 1. 会话 A 首次上报
  const r1 = recordSessionLedgerDelta(
    ledger,
    "sess-A",
    { uncachedInputTokens: 10_000, cacheReadTokens: 20_000, cacheWriteTokens: 5_000, outputTokens: 1_000 },
    "deepseek-chat",
    day1,
  );
  assert.equal(r1.changed, true);
  ledger = r1.ledger;

  // 2. 相同数值再次触发（如页面重渲染或切回会话）→ 不重复计费
  const rDup = recordSessionLedgerDelta(
    ledger,
    "sess-A",
    { uncachedInputTokens: 10_000, cacheReadTokens: 20_000, cacheWriteTokens: 5_000, outputTokens: 1_000 },
    "deepseek-chat",
    day1,
  );
  assert.equal(rDup.changed, false);

  // 3. 数值偶发回退（小于水位）→ 不计负值且不降低历史水位
  const rDrop = recordSessionLedgerDelta(
    ledger,
    "sess-A",
    { uncachedInputTokens: 8_000, cacheReadTokens: 15_000, cacheWriteTokens: 0, outputTokens: 500 },
    "deepseek-chat",
    day1,
  );
  assert.equal(rDrop.changed, false);
  assert.equal(ledger.sessions["sess-A"].uncached, 10_000);
  assert.equal(ledger.sessions["sess-A"].cacheRead, 20_000);

  // 4. 同一会话部分桶递增（cacheRead +30_000, output +2_000，其余不变）→ 仅正差值入账
  const rInc = recordSessionLedgerDelta(
    ledger,
    "sess-A",
    { uncachedInputTokens: 10_000, cacheReadTokens: 50_000, cacheWriteTokens: 5_000, outputTokens: 3_000 },
    "deepseek-chat",
    day1,
  );
  assert.equal(rInc.changed, true);
  ledger = rInc.ledger;
  assert.equal(ledger.days[d1].uncached, 10_000);
  assert.equal(ledger.days[d1].cacheRead, 50_000);
  assert.equal(ledger.days[d1].cacheWrite, 5_000);
  assert.equal(ledger.days[d1].output, 3_000);

  // 5. 切换至会话 B（同日）→ 独立水位，累计入同一日/月桶
  const rB = recordSessionLedgerDelta(
    ledger,
    "sess-B",
    { uncachedInputTokens: 4_000, cacheReadTokens: 6_000, cacheWriteTokens: 0, outputTokens: 500 },
    "deepseek-reasoner",
    day1,
  );
  assert.equal(rB.changed, true);
  ledger = rB.ledger;
  assert.equal(ledger.sessions["sess-A"].output, 3_000);
  assert.equal(ledger.sessions["sess-B"].output, 500);
  assert.equal(ledger.days[d1].output, 3_500);
  assert.equal(ledger.days[d1].models["deepseek-chat"].turns, 2);
  assert.equal(ledger.days[d1].models["deepseek-reasoner"].turns, 1);

  // 6. 次日（同月）继续在会话 A 增量 → 仅增量记入新日桶，月桶合并两日
  const rDay2 = recordSessionLedgerDelta(
    ledger,
    "sess-A",
    { uncachedInputTokens: 12_000, cacheReadTokens: 50_000, cacheWriteTokens: 5_000, outputTokens: 4_000 },
    "deepseek-chat",
    day2,
  );
  assert.equal(rDay2.changed, true);
  ledger = rDay2.ledger;
  assert.equal(ledger.days[d2].uncached, 2_000);
  assert.equal(ledger.days[d2].output, 1_000);
  assert.equal(ledger.months[m1].uncached, 16_000);
  assert.equal(ledger.months[m1].output, 4_500);

  // 7. 跨月新会话 C → 独立新日桶与新月桶
  const rNextMonth = recordSessionLedgerDelta(
    ledger,
    "sess-C",
    { uncachedInputTokens: 5_000, cacheReadTokens: 0, cacheWriteTokens: 0, outputTokens: 1_000 },
    "deepseek-chat",
    nextMonth,
  );
  assert.equal(rNextMonth.changed, true);
  ledger = rNextMonth.ledger;
  assert.equal(ledger.days[d3].uncached, 5_000);
  assert.equal(ledger.months[m2].uncached, 5_000);
  assert.equal(ledger.months[m1].uncached, 16_000);

  // 8. 持久化读写与损坏 JSON 容错
  const storage = createMemoryStorage();
  saveUsageLedger(ledger, storage);
  const reloaded = loadUsageLedger(storage);
  assert.equal(reloaded.months[m1].output, 4_500);
  assert.equal(reloaded.months[m2].uncached, 5_000);

  storage.setItem(LEDGER_STORAGE_KEY, "{broken-json");
  assert.deepEqual(loadUsageLedger(storage), createEmptyLedger());
});

test("computeQuotaMetrics：LIVE QUOTA 主钱包+赠金、LOCAL BUDGET 边界与 budget=0 诚实降级", () => {
  const fixedNow = new Date(2026, 11, 13, 18, 0, 0);

  // 1. LIVE QUOTA：主钱包 + 赠金合并，并按参考预算上限计算余量百分比
  const liveWithBonus = computeQuotaMetrics({
    accountBalance: {
      status: "ready",
      wallets: [
        { currency: "CNY", balance: "28.40" },
        { currency: "USD", balance: "3.00" },
      ],
      bonusWallets: [{ currency: "CNY", balance: "5.00" }],
    },
    budgetLimit: 50,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 16.6,
    now: fixedNow,
  });
  assert.equal(liveWithBonus.source, "live");
  assert.equal(liveWithBonus.sourceTag, "LIVE QUOTA");
  assert.equal(liveWithBonus.currency, "CNY");
  assert.equal(liveWithBonus.configured, true);
  assert.ok(Math.abs(liveWithBonus.mainWalletAmount - 28.4) < 1e-9);
  assert.ok(Math.abs(liveWithBonus.bonusWalletAmount - 5.0) < 1e-9);
  assert.ok(Math.abs(liveWithBonus.remainingAmount - 33.4) < 1e-9);
  assert.equal(liveWithBonus.capAmount, 50);
  assert.ok(Math.abs(liveWithBonus.remainPct - 66.8) < 1e-6);
  assert.equal(liveWithBonus.level, "ok");
  assert.equal(liveWithBonus.litCells, 7);

  // LIVE QUOTA 余额清零 → critical 且 0 格电池
  const liveZero = computeQuotaMetrics({
    accountBalance: {
      status: "ready",
      wallets: [{ currency: "CNY", balance: "0" }],
      bonusWallets: [],
    },
    budgetLimit: 0,
    currency: "CNY",
    cycle: "daily",
    consumedCny: 12,
    now: fixedNow,
  });
  assert.equal(liveZero.level, "critical");
  assert.equal(liveZero.litCells, 0);
  assert.equal(liveZero.capAmount, null);
  assert.match(liveZero.countdown, /^距日重置/);

  // 2. LOCAL BUDGET：budget=0 未配置时诚实不编造余量百分比
  const unconfigured = computeQuotaMetrics({
    accountBalance: { status: "signed-out", wallets: [], bonusWallets: [] },
    budgetLimit: 0,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 12.5,
    now: fixedNow,
  });
  assert.equal(unconfigured.source, "local");
  assert.equal(unconfigured.sourceTag, "LOCAL BUDGET");
  assert.equal(unconfigured.configured, false);
  assert.equal(unconfigured.level, "unconfigured");
  assert.equal(unconfigured.remainingAmount, null);
  assert.equal(unconfigured.remainPct, null);
  assert.equal(unconfigured.litCells, 0);
  assert.equal(unconfigured.consumedAmount, 12.5);
  assert.match(unconfigured.countdown, /^距月重置/);

  // 3. LOCAL BUDGET 正常（>20% ok）
  const localOk = computeQuotaMetrics({
    accountBalance: { status: "unavailable" },
    budgetLimit: 100,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 30,
    now: fixedNow,
  });
  assert.equal(localOk.configured, true);
  assert.equal(localOk.remainingAmount, 70);
  assert.equal(localOk.remainPct, 70);
  assert.equal(localOk.level, "ok");
  assert.equal(localOk.litCells, 7);

  // 4. LOCAL BUDGET 20% 精确边界（warn）
  const localWarn20 = computeQuotaMetrics({
    accountBalance: null,
    budgetLimit: 50,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 40,
    now: fixedNow,
  });
  assert.equal(localWarn20.remainingAmount, 10);
  assert.equal(localWarn20.remainPct, 20);
  assert.equal(localWarn20.level, "warn");

  // 5. LOCAL BUDGET 5% 精确边界（critical）与超支（0 格）
  const localCrit5 = computeQuotaMetrics({
    accountBalance: null,
    budgetLimit: 100,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 95,
    now: fixedNow,
  });
  assert.equal(localCrit5.remainPct, 5);
  assert.equal(localCrit5.level, "critical");
  assert.equal(localCrit5.litCells, 1);

  const localOver = computeQuotaMetrics({
    accountBalance: null,
    budgetLimit: 20,
    currency: "CNY",
    cycle: "monthly",
    consumedCny: 25,
    now: fixedNow,
  });
  assert.equal(localOver.remainingAmount, 0);
  assert.equal(localOver.remainPct, 0);
  assert.equal(localOver.level, "critical");
  assert.equal(localOver.litCells, 0);

  // 6. USD 币种换算校验
  const localUsd = computeQuotaMetrics({
    accountBalance: null,
    budgetLimit: 10,
    currency: "USD",
    cycle: "daily",
    consumedCny: USD_TO_CNY * 2,
    now: fixedNow,
  });
  assert.equal(localUsd.currency, "USD");
  assert.ok(Math.abs(localUsd.consumedAmount - 2) < 1e-9);
  assert.ok(Math.abs(localUsd.remainingAmount - 8) < 1e-9);
  assert.equal(localUsd.level, "ok");
});

test("extractTurnTelemetry：提取 turn-tail、排序截断与按模型聚合排序", () => {
  // 空快照容错
  const empty = extractTurnTelemetry(null);
  assert.deepEqual(empty.turns, []);
  assert.deepEqual(empty.models, []);
  assert.equal(empty.lastTurn, null);
  assert.equal(empty.activeModel, "");

  // 构造乱序 ChatSnapshot（混入非 turn-tail 节点与无 tokenUsage 节点）
  const nodes = new Map([
    ["msg-1", { kind: "message", data: { text: "hello" } }],
    ["tail-invalid", { kind: "turn-tail", data: { turn: 99 } }],
    [
      "tail-3",
      {
        kind: "turn-tail",
        data: {
          turn: 3,
          time: 3000,
          tokenUsage: {
            uncachedInputTokens: 2000,
            cacheReadTokens: 18000,
            cacheWriteTokens: 0,
            outputTokens: 1000,
            totalTokens: 21000,
            routes: [
              { provider: "deepseek-account", model: "deepseek-chat" },
              { provider: "deepseek-account", model: "deepseek-reasoner" },
            ],
          },
        },
      },
    ],
    [
      "tail-1",
      {
        kind: "turn-tail",
        data: {
          turn: 1,
          time: 1000,
          tokenUsage: {
            uncachedInputTokens: 5000,
            outputTokens: 1000,
            totalTokens: 6000,
            routes: [{ provider: "deepseek-account", model: "deepseek-chat" }],
          },
        },
      },
    ],
    [
      "tail-2",
      {
        kind: "turn-tail",
        data: {
          turn: 2,
          time: 2000,
          tokenUsage: {
            uncachedInputTokens: 1000,
            cacheReadTokens: 9000,
            cacheWriteTokens: 0,
            outputTokens: 2000,
            totalTokens: 12000,
            routes: [{ provider: "deepseek-account", model: "deepseek-reasoner" }],
          },
        },
      },
    ],
  ]);

  const res = extractTurnTelemetry({ nodes }, 2);
  assert.equal(res.totalTurns, 3);
  // maxRecent=2 应只返回最近两轮（turn 2 和 turn 3）
  assert.deepEqual(
    res.turns.map((t) => t.turn),
    [2, 3],
  );
  assert.equal(res.lastTurn.turn, 3);
  assert.equal(res.activeModel, "deepseek-reasoner");
  assert.equal(res.turns[0].hitPct, 90);
  assert.equal(res.turns[1].hitPct, 90);

  // 模型聚合按 totalTokens 降序排序：deepseek-reasoner (33000) > deepseek-chat (6000)
  assert.equal(res.models.length, 2);
  assert.equal(res.models[0].key, "deepseek-account/deepseek-reasoner");
  assert.equal(res.models[0].turns, 2);
  assert.equal(res.models[0].totalTokens, 33000);
  assert.equal(res.models[0].hitPct, 90);
  assert.equal(res.models[1].key, "deepseek-account/deepseek-chat");
  assert.equal(res.models[1].turns, 1);
  assert.equal(res.models[1].totalTokens, 6000);
  assert.ok(Math.abs(res.models[0].sharePct + res.models[1].sharePct - 100) < 1e-6);
});

test("格式化工具函数边界值（Token / 金额 / 倒计时）", () => {
  assert.equal(formatTokensCompact(0), "0");
  assert.equal(formatTokensCompact(999), "999");
  assert.equal(formatTokensCompact(12345), "12.3K");
  assert.equal(formatTokensCompact(1_500_000), "1.50M");

  assert.equal(formatMoney(33.4, "CNY"), "¥33.40");
  assert.equal(formatMoney(0.123, "USD"), "$0.123");
  assert.equal(formatMoney(0.0045, "CNY"), "¥0.0045");

  assert.match(formatResetCountdown("daily", new Date(2026, 11, 13, 23, 30, 0)), /^距日重置 30m$/);
  assert.match(formatResetCountdown("monthly", new Date(2026, 11, 13, 12, 0, 0)), /^距月重置 \d+ 天$/);
});
