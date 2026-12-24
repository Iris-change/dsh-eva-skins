// NERV 作战资源遥测引擎（纯 JS，零 React 依赖，100% 可单测）
// 职责：
//   1. 解析 DSH 原生投影：contextPressure / contextBreakdown / tokenUsage / sessionStats
//   2. 提取 useChat 中每个已完成回合（turn-tail）的精确单轮消耗与模型路由（用于波动微图与模型分布）
//   3. 计算上下文占用/同步率、缓存命中率与等效节省 Token/费用
//   4. 跨会话持久化本地用量账本（按本地日期 YYYY-MM-DD 与月份 YYYY-MM 分桶，单调水位差值去重，不重复计费）
//   5. 实时账户余额（LIVE QUOTA）与本地预算配额（LOCAL BUDGET）统一诚实计算（绝不编造假额度）

import { createStore } from "../shared/store-core.js";

export const LEDGER_STORAGE_KEY = "dsh-eva-skins:usage-ledger-v1";
export const PRICING_STORAGE_KEY = "dsh-eva-skins:custom-pricing-v1";

// 1 USD ≈ 7.25 CNY（仅在币种换算估算时使用，实时余额严格按服务器原币种展示）
export const USD_TO_CNY = 7.25;

// 常见模型参考单价（单位：CNY / 1M tokens；可由用户在面板中微调）
export const DEFAULT_MODEL_PRICING = Object.freeze([
  {
    id: "deepseek-reasoner",
    match: /deepseek.*(reasoner|r1)/i,
    label: "DeepSeek Reasoner",
    inputPerM: 4.0,
    cacheReadPerM: 1.0,
    cacheWritePerM: 4.0,
    outputPerM: 16.0,
  },
  {
    id: "deepseek-flash",
    match: /deepseek.*(flash|lite|mini)/i,
    label: "DeepSeek Flash",
    inputPerM: 1.0,
    cacheReadPerM: 0.1,
    cacheWritePerM: 1.0,
    outputPerM: 4.0,
  },
  {
    id: "deepseek-chat",
    match: /deepseek/i,
    label: "DeepSeek Chat/V3",
    inputPerM: 2.0,
    cacheReadPerM: 0.2,
    cacheWritePerM: 2.0,
    outputPerM: 8.0,
  },
  {
    id: "claude-opus",
    match: /claude.*opus/i,
    label: "Claude Opus",
    inputPerM: 108.75,
    cacheReadPerM: 10.88,
    cacheWritePerM: 135.94,
    outputPerM: 543.75,
  },
  {
    id: "claude-sonnet",
    match: /claude.*sonnet/i,
    label: "Claude Sonnet",
    inputPerM: 21.75,
    cacheReadPerM: 2.18,
    cacheWritePerM: 27.19,
    outputPerM: 108.75,
  },
  {
    id: "claude-haiku",
    match: /claude.*haiku/i,
    label: "Claude Haiku",
    inputPerM: 5.8,
    cacheReadPerM: 0.58,
    cacheWritePerM: 7.25,
    outputPerM: 29.0,
  },
  {
    id: "gpt-5",
    match: /gpt-?5|o3|o4/i,
    label: "GPT-5 / O-Series",
    inputPerM: 18.1,
    cacheReadPerM: 1.81,
    cacheWritePerM: 18.1,
    outputPerM: 72.5,
  },
  {
    id: "gpt-4o",
    match: /gpt-?4/i,
    label: "GPT-4o",
    inputPerM: 18.1,
    cacheReadPerM: 9.05,
    cacheWritePerM: 18.1,
    outputPerM: 72.5,
  },
  {
    id: "gemini",
    match: /gemini/i,
    label: "Gemini",
    inputPerM: 9.06,
    cacheReadPerM: 2.26,
    cacheWritePerM: 9.06,
    outputPerM: 72.5,
  },
]);

export const FALLBACK_PRICING = Object.freeze({
  id: "default",
  label: "默认参考价",
  inputPerM: 2.0,
  cacheReadPerM: 0.2,
  cacheWritePerM: 2.0,
  outputPerM: 8.0,
});

function nonNeg(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function formatTokensCompact(n) {
  const v = nonNeg(n);
  if (v < 1000) return String(Math.round(v));
  if (v < 1_000_000) {
    const k = v / 1000;
    return `${k >= 100 ? Math.round(k) : (Math.round(k * 10) / 10).toFixed(1)}K`;
  }
  const m = v / 1_000_000;
  return `${m >= 100 ? Math.round(m) : (Math.round(m * 100) / 100).toFixed(2)}M`;
}

export function formatMoney(amount, currency = "CNY") {
  const sym = currency === "USD" ? "$" : "¥";
  const val = Number.isFinite(amount) ? amount : 0;
  const abs = Math.abs(val);
  const digits = abs > 0 && abs < 0.01 ? 4 : abs < 1 ? 3 : 2;
  return `${val < 0 ? "-" : ""}${sym}${abs.toFixed(digits)}`;
}

export function convertFromCny(cnyAmount, currency = "CNY") {
  const val = Number.isFinite(cnyAmount) ? cnyAmount : 0;
  return currency === "USD" ? val / USD_TO_CNY : val;
}

export function formatDurationShort(ms) {
  const v = nonNeg(ms);
  if (v <= 0) return "--";
  const sec = v / 1000;
  if (sec < 60) return `${sec.toFixed(1)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}m${String(s).padStart(2, "0")}s`;
}

/** 格式化本地日期与月份桶键（YYYY-MM-DD / YYYY-MM） */
export function getLocalBucketKeys(now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return { dayKey: `${y}-${m}-${day}`, monthKey: `${y}-${m}` };
}

/** 计算距离下次配额重置的友好倒计时文案 */
export function formatResetCountdown(cycle = "monthly", now = new Date()) {
  const d = now instanceof Date ? now : new Date(now);
  if (cycle === "daily") {
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
    const diffMin = Math.max(1, Math.ceil((next.getTime() - d.getTime()) / 60000));
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;
    return h > 0 ? `距日重置 ${h}h${String(m).padStart(2, "0")}m` : `距日重置 ${m}m`;
  }
  const nextMonth = new Date(d.getFullYear(), d.getMonth() + 1, 1, 0, 0, 0, 0);
  const diffDays = Math.max(1, Math.ceil((nextMonth.getTime() - d.getTime()) / 86400000));
  return `距月重置 ${diffDays} 天`;
}

/** 读取用户自定义单价覆盖（CNY / 1M tokens） */
export function loadCustomPricing(storage = safeStorage()) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(PRICING_STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    if (!p || typeof p !== "object") return null;
    return {
      inputPerM: nonNeg(p.inputPerM),
      cacheReadPerM: nonNeg(p.cacheReadPerM),
      cacheWritePerM: nonNeg(p.cacheWritePerM),
      outputPerM: nonNeg(p.outputPerM),
      enabled: Boolean(p.enabled),
    };
  } catch {
    return null;
  }
}

export function saveCustomPricing(pricing, storage = safeStorage()) {
  if (!storage) return;
  try {
    if (!pricing) storage.removeItem(PRICING_STORAGE_KEY);
    else storage.setItem(PRICING_STORAGE_KEY, JSON.stringify(pricing));
  } catch {
    /* ignore */
  }
}

/** 解析某模型的有效单价（单位：CNY / 1M tokens） */
export function resolveModelPricing(modelName, customPricing = null) {
  if (customPricing?.enabled) {
    return {
      id: "custom",
      label: "自定义单价",
      inputPerM: nonNeg(customPricing.inputPerM),
      cacheReadPerM: nonNeg(customPricing.cacheReadPerM),
      cacheWritePerM: nonNeg(customPricing.cacheWritePerM),
      outputPerM: nonNeg(customPricing.outputPerM),
    };
  }
  const key = String(modelName || "").trim();
  if (key) {
    for (const row of DEFAULT_MODEL_PRICING) {
      if (row.match.test(key)) return row;
    }
  }
  return FALLBACK_PRICING;
}

/** 计算给定四桶 Token 的估算费用与缓存节省费用（单位：CNY） */
export function estimateTokenCostCny(usage, modelName = "", customPricing = null) {
  const rate = resolveModelPricing(modelName, customPricing);
  const uncached = nonNeg(usage?.uncachedInputTokens ?? usage?.input);
  const cacheRead = nonNeg(usage?.cacheReadTokens ?? usage?.cacheRead);
  const cacheWrite = nonNeg(usage?.cacheWriteTokens ?? usage?.cacheWrite);
  const output = nonNeg(usage?.outputTokens ?? usage?.output);

  const costCny =
    (uncached * rate.inputPerM +
      cacheRead * rate.cacheReadPerM +
      cacheWrite * rate.cacheWritePerM +
      output * rate.outputPerM) /
    1_000_000;

  // 若无缓存，cacheRead 将按全价 inputPerM 计费；差额即缓存带来的节省
  const savedPerM = Math.max(0, rate.inputPerM - rate.cacheReadPerM);
  const savedCny = (cacheRead * savedPerM) / 1_000_000;

  return { costCny, savedCny, rate };
}

/** 模块 A：计算上下文占用、同步率、分段占比与告警态 */
export function computeContextMetrics(pressure, breakdown) {
  const used = pressure?.projectedTokens ?? pressure?.pressureTokens;
  const windowTokens = pressure?.contextWindow;
  const known = typeof used === "number" && typeof windowTokens === "number" && windowTokens > 0;
  const usedPct = known ? Math.max(0, Math.min(100, (used / windowTokens) * 100)) : undefined;
  const syncPct = usedPct === undefined ? undefined : Math.max(0, Math.min(100, 100 - usedPct));

  // 告警阈值（与规范严格一致：<70% 正常，70–89.9% 精神汚染，>=90% シンクロ率低下）
  const level =
    usedPct === undefined ? "standby" : usedPct >= 90 ? "critical" : usedPct >= 70 ? "warn" : "ok";
  const litCores = level === "ok" ? 3 : level === "warn" ? 2 : level === "critical" ? 1 : 0;

  // 解析 DSH contextBreakdown（系统提示 / 工具定义 / 对话历史）
  const sys = nonNeg(breakdown?.systemTokens);
  const tools = nonNeg(breakdown?.toolsTokens);
  const msg = nonNeg(breakdown?.messageTokens);
  const bdTotal = sys + tools + msg;
  const hasBreakdown = bdTotal > 0;
  const segments = hasBreakdown && usedPct !== undefined
    ? {
        systemPct: (usedPct * sys) / bdTotal,
        toolsPct: (usedPct * tools) / bdTotal,
        messagePct: (usedPct * msg) / bdTotal,
        systemTokens: sys,
        toolsTokens: tools,
        messageTokens: msg,
      }
    : null;

  return {
    used: known ? used : 0,
    windowTokens: known ? windowTokens : 0,
    known,
    usedPct,
    syncPct,
    level,
    litCores,
    segments,
    suggestCompact: usedPct !== undefined && usedPct >= 75,
  };
}

/** 模块 B：计算缓存命中率、分布比例与节省估算 */
export function computeCacheMetrics(tokenUsage, lastTurnUsage = null, modelName = "", customPricing = null) {
  const uncached = nonNeg(tokenUsage?.uncachedInputTokens);
  const cacheRead = nonNeg(tokenUsage?.cacheReadTokens);
  const cacheWrite = nonNeg(tokenUsage?.cacheWriteTokens);
  const output = nonNeg(tokenUsage?.outputTokens);
  const billedInput = uncached + cacheRead + cacheWrite;
  const totalTokens = billedInput + output;

  const sessionHitPct = billedInput > 0 ? (cacheRead / billedInput) * 100 : null;

  let lastTurnHitPct = null;
  if (lastTurnUsage) {
    const tUncached = nonNeg(lastTurnUsage.uncachedInputTokens);
    const tRead = nonNeg(lastTurnUsage.cacheReadTokens);
    const tWrite = nonNeg(lastTurnUsage.cacheWriteTokens);
    const tPrompt = tUncached + tRead + tWrite;
    if (tPrompt > 0 && lastTurnUsage.cacheReadTokens !== undefined) {
      lastTurnHitPct = (tRead / tPrompt) * 100;
    }
  }

  // 命中率色彩分级：>=70% 绿，35-69% 琥珀，<35% 暗灰/橙提示
  const level =
    sessionHitPct === null
      ? "standby"
      : sessionHitPct >= 70
        ? "high"
        : sessionHitPct >= 35
          ? "mid"
          : "low";

  const { costCny, savedCny, rate } = estimateTokenCostCny(
    { uncachedInputTokens: uncached, cacheReadTokens: cacheRead, cacheWriteTokens: cacheWrite, outputTokens: output },
    modelName,
    customPricing,
  );

  return {
    uncached,
    cacheRead,
    cacheWrite,
    output,
    billedInput,
    totalTokens,
    sessionHitPct,
    lastTurnHitPct,
    level,
    readSharePct: billedInput > 0 ? (cacheRead / billedInput) * 100 : 0,
    writeSharePct: billedInput > 0 ? (cacheWrite / billedInput) * 100 : 0,
    uncachedSharePct: billedInput > 0 ? (uncached / billedInput) * 100 : 0,
    savedTokens: cacheRead,
    costCny,
    savedCny,
    rate,
  };
}

/** 从 DSH ChatSnapshot 提取最近回合明细与按模型聚合分布 */
export function extractTurnTelemetry(chatSnapshot, maxRecent = 12) {
  if (!chatSnapshot?.nodes?.values) {
    return { turns: [], models: [], lastTurn: null, activeModel: "" };
  }
  const rawTurns = [];
  for (const node of chatSnapshot.nodes.values()) {
    if (node?.kind !== "turn-tail") continue;
    const u = node.data?.tokenUsage;
    if (!u || typeof u.totalTokens !== "number") continue;
    const uncached = nonNeg(u.uncachedInputTokens);
    const cacheRead = nonNeg(u.cacheReadTokens);
    const cacheWrite = nonNeg(u.cacheWriteTokens);
    const output = nonNeg(u.outputTokens);
    const promptTotal = uncached + cacheRead + cacheWrite;
    const hitPct = u.cacheReadTokens !== undefined && promptTotal > 0 ? (cacheRead / promptTotal) * 100 : null;
    const routes = Array.isArray(u.routes) ? u.routes : [];
    const primaryRoute = routes[routes.length - 1];
    const model = primaryRoute?.model || "";
    const provider = primaryRoute?.provider || "";
    const modelKey = provider && model ? `${provider}/${model}` : model || "unknown";
    rawTurns.push({
      turn: Number(node.data.turn) || 0,
      time: Number(node.data.time) || 0,
      uncachedInputTokens: uncached,
      cacheReadTokens: u.cacheReadTokens !== undefined ? cacheRead : undefined,
      cacheWriteTokens: u.cacheWriteTokens !== undefined ? cacheWrite : undefined,
      outputTokens: output,
      reasoningTokens: u.reasoningTokens !== undefined ? nonNeg(u.reasoningTokens) : undefined,
      totalTokens: nonNeg(u.totalTokens),
      hitPct,
      provider,
      model,
      modelKey,
    });
  }

  rawTurns.sort((a, b) => a.turn - b.turn || a.time - b.time);

  // 按模型聚合
  const modelMap = new Map();
  for (const t of rawTurns) {
    const cur = modelMap.get(t.modelKey) || {
      key: t.modelKey,
      provider: t.provider,
      model: t.model || t.modelKey,
      turns: 0,
      uncached: 0,
      cacheRead: 0,
      cacheWrite: 0,
      output: 0,
      totalTokens: 0,
    };
    cur.turns += 1;
    cur.uncached += t.uncachedInputTokens;
    cur.cacheRead += nonNeg(t.cacheReadTokens);
    cur.cacheWrite += nonNeg(t.cacheWriteTokens);
    cur.output += t.outputTokens;
    cur.totalTokens += t.totalTokens;
    modelMap.set(t.modelKey, cur);
  }

  const grandTotal = [...modelMap.values()].reduce((s, m) => s + m.totalTokens, 0);
  const models = [...modelMap.values()]
    .map((m) => {
      const prompt = m.uncached + m.cacheRead + m.cacheWrite;
      return {
        ...m,
        sharePct: grandTotal > 0 ? (m.totalTokens / grandTotal) * 100 : 0,
        hitPct: prompt > 0 ? (m.cacheRead / prompt) * 100 : null,
      };
    })
    .sort((a, b) => b.totalTokens - a.totalTokens);

  const recent = rawTurns.slice(-Math.max(1, maxRecent));
  const lastTurn = rawTurns.length > 0 ? rawTurns[rawTurns.length - 1] : null;
  const activeModel = lastTurn?.model || "";
  return { turns: recent, totalTurns: rawTurns.length, models, lastTurn, activeModel };
}

/** 构造空账本 */
export function createEmptyLedger() {
  return {
    version: 1,
    sessions: {}, // sessionId -> { uncached, cacheRead, cacheWrite, output, costCny, model, updatedAt }
    days: {}, // YYYY-MM-DD -> { uncached, cacheRead, cacheWrite, output, costCny, models: { [key]: {...} } }
    months: {}, // YYYY-MM -> { uncached, cacheRead, cacheWrite, output, costCny, models: { [key]: {...} } }
  };
}

function emptyBucket() {
  return { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, costCny: 0, models: {} };
}

function safeStorage() {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage || null;
  } catch {
    return null;
  }
}

export function loadUsageLedger(storage = safeStorage()) {
  if (!storage) return createEmptyLedger();
  try {
    const raw = storage.getItem(LEDGER_STORAGE_KEY);
    if (!raw) return createEmptyLedger();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || parsed.version !== 1) return createEmptyLedger();
    return {
      version: 1,
      sessions: parsed.sessions && typeof parsed.sessions === "object" ? parsed.sessions : {},
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
      months: parsed.months && typeof parsed.months === "object" ? parsed.months : {},
    };
  } catch {
    return createEmptyLedger();
  }
}

export function saveUsageLedger(ledger, storage = safeStorage()) {
  if (!storage) return;
  try {
    // 裁剪过老的会话水位记录（保留最近 160 个）和过老日桶（保留最近 62 天），防止 localStorage 膨胀
    const pruned = {
      version: 1,
      sessions: pruneEntries(ledger.sessions, 160, (v) => v?.updatedAt || 0),
      days: pruneKeys(ledger.days, 62),
      months: pruneKeys(ledger.months, 18),
    };
    storage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(pruned));
  } catch {
    /* quota exceeded or unavailable */
  }
}

function pruneEntries(obj, max, scoreFn) {
  const entries = Object.entries(obj || {});
  if (entries.length <= max) return obj || {};
  entries.sort((a, b) => scoreFn(b[1]) - scoreFn(a[1]));
  return Object.fromEntries(entries.slice(0, max));
}

function pruneKeys(obj, max) {
  const keys = Object.keys(obj || {}).sort();
  if (keys.length <= max) return obj || {};
  const keep = keys.slice(-max);
  const out = {};
  for (const k of keep) out[k] = obj[k];
  return out;
}

/**
 * 将某会话最新的单调累计 tokenUsage 增量记入今日/本月账本（纯函数 + 返回更新后的账本）
 * 仅对正差值（curr - prev > 0）入账，避免切换会话或刷新重复计费。
 */
export function recordSessionLedgerDelta(ledger, sessionId, tokenUsage, modelName = "", now = new Date(), customPricing = null) {
  if (!sessionId || !tokenUsage) return { ledger, changed: false };
  const curr = {
    uncached: nonNeg(tokenUsage.uncachedInputTokens),
    cacheRead: nonNeg(tokenUsage.cacheReadTokens),
    cacheWrite: nonNeg(tokenUsage.cacheWriteTokens),
    output: nonNeg(tokenUsage.outputTokens),
  };
  if (curr.uncached + curr.cacheRead + curr.cacheWrite + curr.output === 0) {
    return { ledger, changed: false };
  }

  const prev = ledger.sessions[sessionId];
  const delta = {
    uncached: prev ? Math.max(0, curr.uncached - nonNeg(prev.uncached)) : curr.uncached,
    cacheRead: prev ? Math.max(0, curr.cacheRead - nonNeg(prev.cacheRead)) : curr.cacheRead,
    cacheWrite: prev ? Math.max(0, curr.cacheWrite - nonNeg(prev.cacheWrite)) : curr.cacheWrite,
    output: prev ? Math.max(0, curr.output - nonNeg(prev.output)) : curr.output,
  };
  const deltaTotal = delta.uncached + delta.cacheRead + delta.cacheWrite + delta.output;
  if (deltaTotal === 0) {
    return { ledger, changed: false };
  }

  const { costCny: deltaCostCny } = estimateTokenCostCny(delta, modelName, customPricing);
  const { dayKey, monthKey } = getLocalBucketKeys(now);
  const modelKey = String(modelName || "default").trim() || "default";

  const addBucket = (orig) => {
    const b = orig ? { ...orig, models: { ...(orig.models || {}) } } : emptyBucket();
    b.uncached += delta.uncached;
    b.cacheRead += delta.cacheRead;
    b.cacheWrite += delta.cacheWrite;
    b.output += delta.output;
    b.costCny = Number((nonNeg(b.costCny) + deltaCostCny).toFixed(6));
    const mOrig = b.models[modelKey] || { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, costCny: 0, turns: 0 };
    b.models[modelKey] = {
      uncached: mOrig.uncached + delta.uncached,
      cacheRead: mOrig.cacheRead + delta.cacheRead,
      cacheWrite: mOrig.cacheWrite + delta.cacheWrite,
      output: mOrig.output + delta.output,
      costCny: Number((nonNeg(mOrig.costCny) + deltaCostCny).toFixed(6)),
      turns: (mOrig.turns || 0) + 1,
    };
    return b;
  };

  const nextLedger = {
    version: 1,
    sessions: {
      ...ledger.sessions,
      [sessionId]: {
        uncached: Math.max(curr.uncached, nonNeg(prev?.uncached)),
        cacheRead: Math.max(curr.cacheRead, nonNeg(prev?.cacheRead)),
        cacheWrite: Math.max(curr.cacheWrite, nonNeg(prev?.cacheWrite)),
        output: Math.max(curr.output, nonNeg(prev?.output)),
        costCny: Number((nonNeg(prev?.costCny) + deltaCostCny).toFixed(6)),
        model: modelKey,
        updatedAt: now instanceof Date ? now.getTime() : Number(now) || Date.now(),
      },
    },
    days: { ...ledger.days, [dayKey]: addBucket(ledger.days[dayKey]) },
    months: { ...ledger.months, [monthKey]: addBucket(ledger.months[monthKey]) },
  };
  return { ledger: nextLedger, changed: true };
}

// 清零或跨周期后，空桶表示零消耗，不能用本会话的历史总额回填。
export function getCycleCostCny(ledger, cycle) {
  const { dayKey, monthKey } = getLocalBucketKeys();
  const bucket = cycle === "daily" ? ledger.days[dayKey] : ledger.months[monthKey];
  return bucket?.costCny ?? 0;
}

/** 模块 D：剩余额度统一计算（优先真实 LIVE QUOTA，诚实降级 LOCAL BUDGET） */
export function computeQuotaMetrics({ accountBalance, budgetLimit, currency = "CNY", cycle = "monthly", consumedCny = 0, now = new Date() }) {
  const countdown = formatResetCountdown(cycle, now);
  const budget = nonNeg(budgetLimit);

  // 1. 优先判断 DSH DeepSeek Account 实时钱包余额
  if (accountBalance?.status === "ready") {
    const wallets = Array.isArray(accountBalance.wallets) ? accountBalance.wallets : [];
    const bonusWallets = Array.isArray(accountBalance.bonusWallets) ? accountBalance.bonusWallets : [];
    const primary = wallets.find((w) => w.currency === currency) || wallets[0] || null;
    const activeCurrency = primary?.currency || currency;
    const mainVal = primary ? Number(primary.balance) : 0;
    const bonusMatch = bonusWallets.find((w) => w.currency === activeCurrency) || bonusWallets[0] || null;
    const bonusVal = bonusMatch ? Number(bonusMatch.balance) : 0;
    const totalRemaining = (Number.isFinite(mainVal) ? mainVal : 0) + (Number.isFinite(bonusVal) ? bonusVal : 0);

    // 若用户配置了参考预算上限，则电池格按「余额 / 参考上限」映射；否则按已消耗+余额计算本周期剩余比例
    const consumedInCur = convertFromCny(consumedCny, activeCurrency);
    const refCap = budget > 0 ? budget : totalRemaining + consumedInCur;
    const remainPct = refCap > 0 ? Math.max(0, Math.min(100, (totalRemaining / refCap) * 100)) : totalRemaining > 0 ? 100 : 0;
    const level = totalRemaining <= 0 || remainPct <= 5 ? "critical" : remainPct <= 20 ? "warn" : "ok";
    const litCells = totalRemaining <= 0 ? 0 : Math.max(1, Math.min(10, Math.round(remainPct / 10)));

    return {
      source: "live",
      sourceTag: "LIVE QUOTA",
      currency: activeCurrency,
      remainingAmount: totalRemaining,
      mainWalletAmount: Number.isFinite(mainVal) ? mainVal : 0,
      bonusWalletAmount: Number.isFinite(bonusVal) ? bonusVal : 0,
      consumedAmount: consumedInCur,
      capAmount: budget > 0 ? budget : null,
      remainPct,
      litCells,
      level,
      countdown,
      configured: true,
    };
  }

  // 2. 诚实降级：本地配额预算模式（基于真实累计 Token 消耗计算，绝不虚构）
  const consumedInCur = convertFromCny(consumedCny, currency);
  if (budget <= 0) {
    return {
      source: "local",
      sourceTag: "LOCAL BUDGET",
      currency,
      remainingAmount: null,
      mainWalletAmount: null,
      bonusWalletAmount: 0,
      consumedAmount: consumedInCur,
      capAmount: 0,
      remainPct: null,
      litCells: 0,
      level: "unconfigured",
      countdown,
      configured: false,
    };
  }

  const remaining = Math.max(0, budget - consumedInCur);
  const remainPct = Math.max(0, Math.min(100, (remaining / budget) * 100));
  const level = remainPct <= 5 ? "critical" : remainPct <= 20 ? "warn" : "ok";
  const litCells = remaining <= 0 ? 0 : Math.max(1, Math.min(10, Math.round(remainPct / 10)));

  return {
    source: "local",
    sourceTag: "LOCAL BUDGET",
    currency,
    remainingAmount: remaining,
    mainWalletAmount: remaining,
    bonusWalletAmount: 0,
    consumedAmount: consumedInCur,
    capAmount: budget,
    remainPct,
    litCells,
    level,
    countdown,
    configured: true,
  };
}

const EMPTY_EFFORT = {
  effortBerserk: false,
  effortRate: null,
  effortLabel: "",
};
const EMPTY_TELEMETRY = {
  sessionRunning: false,
  pressure: undefined,
  breakdown: undefined,
  tokenUsage: undefined,
  sessionStats: undefined,
  turnTelemetry: { turns: [], totalTurns: 0, models: [], lastTurn: null, activeModel: "" },
};
const EMPTY_SESSION = { sessionId: "", ...EMPTY_TELEMETRY, ...EMPTY_EFFORT };

// 只在挂载后持有会话。顶栏、胶囊和侧栏可能同时展示同一 sessionId。
export const liveSessions = createStore({ byId: new Map(), mainSessionId: "" });
const owners = new Map();

export function readSession(sessionId) {
  return liveSessions.get().byId.get(sessionId) ?? EMPTY_SESSION;
}

export function retainSession(sessionId, source = "telemetry") {
  if (!sessionId) return;
  const counts = owners.get(sessionId) ?? { telemetry: 0, effort: 0 };
  counts[source]++;
  owners.set(sessionId, counts);
  return () => {
    if (--counts[source] > 0) return;
    if (counts.telemetry || counts.effort) {
      updateSessionState(sessionId, source === "effort" ? EMPTY_EFFORT : EMPTY_TELEMETRY);
      return;
    }
    owners.delete(sessionId);
    const byId = new Map(liveSessions.get().byId);
    byId.delete(sessionId);
    liveSessions.set({ byId });
  };
}

export function updateSessionState(sessionId, patch) {
  if (!sessionId) return;
  const prev = readSession(sessionId);
  if (prev.sessionId && Object.keys(patch).every((key) => Object.is(prev[key], patch[key]))) return;
  const byId = new Map(liveSessions.get().byId);
  byId.set(sessionId, { ...prev, ...patch, sessionId });
  liveSessions.set({ byId });
}

// 账户、计价规则和跨会话账本只保留一份。
export const telemetryStore = createStore({
  ledger: loadUsageLedger(),
  customPricing: loadCustomPricing(),
  account: {
    available: false,
    signedIn: false,
    status: "unavailable", // "unavailable" | "signed-out" | "loading" | "ready" | "failed"
    wallets: [],
    bonusWallets: [],
    usageUrl: "",
    topUpUrl: "",
    updatedAt: 0,
    refreshing: false,
  },
});

let refreshBalanceHandler = null;

export function registerAccountRefreshHandler(fn) {
  refreshBalanceHandler = typeof fn === "function" ? fn : null;
}

export function triggerAccountRefresh() {
  if (typeof refreshBalanceHandler === "function") {
    return refreshBalanceHandler();
  }
  return Promise.resolve();
}

export function updateSessionTelemetry({ sessionId, pressure, breakdown, tokenUsage, sessionStats, turnTelemetry }) {
  if (!sessionId) return;
  const prev = telemetryStore.get();
  const turns = turnTelemetry ?? readSession(sessionId).turnTelemetry;
  if (tokenUsage) {
    const modelName = turns.activeModel || "";
    const res = recordSessionLedgerDelta(prev.ledger, sessionId, tokenUsage, modelName, new Date(), prev.customPricing);
    if (res.changed) {
      saveUsageLedger(res.ledger);
      telemetryStore.set({ ledger: res.ledger });
    }
  }
  updateSessionState(sessionId, {
    pressure,
    breakdown,
    tokenUsage,
    sessionStats,
    turnTelemetry: turns,
  });
}

export function updateCustomPricing(nextPricing) {
  saveCustomPricing(nextPricing);
  telemetryStore.set({ customPricing: nextPricing });
}

export function resetUsageLedger() {
  const empty = createEmptyLedger();
  // 投影是会话累计值。清空费用和时间桶时保留各会话水位，防止重挂后把旧用量当成新增。
  for (const [id, session] of Object.entries(telemetryStore.get().ledger.sessions)) {
    empty.sessions[id] = { ...session, costCny: 0 };
  }
  saveUsageLedger(empty);
  telemetryStore.set({ ledger: empty });
}

export function getTelemetrySnapshot(sessionId = liveSessions.get().mainSessionId) {
  return { ...telemetryStore.get(), ...readSession(sessionId) };
}

export function exportTelemetrySnapshotJson(prefsState, sessionId) {
  const st = getTelemetrySnapshot(sessionId);
  const { dayKey, monthKey } = getLocalBucketKeys();
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      plugin: "dsh-eva-skins",
      sessionId: st.sessionId,
      context: computeContextMetrics(st.pressure, st.breakdown),
      sessionUsage: st.tokenUsage || null,
      sessionStats: st.sessionStats || null,
      todayKey: dayKey,
      todayUsage: st.ledger.days[dayKey] || null,
      monthKey,
      monthUsage: st.ledger.months[monthKey] || null,
      accountStatus: st.account.status,
      quotaConfig: {
        currency: prefsState?.quotaCurrency || "CNY",
        cycle: prefsState?.quotaCycle || "monthly",
        budget: prefsState?.quotaBudget ?? 50,
      },
    },
    null,
    2,
  );
}
