// NERV 作战资源驾驶舱（纯正 EVA NERV 总部战术风格）
// 供顶栏「MAGI · CACHE · QUOTA」展开浮窗 与 对话台左下角三标签胶囊「Tab 2 · 资源与额度」零重复共享！

import React from "react";
import { useStore, useStorePick } from "./store.js";
import {
  computeCacheMetrics,
  computeContextMetrics,
  computeQuotaMetrics,
  convertFromCny,
  DEFAULT_MODEL_PRICING,
  exportTelemetrySnapshotJson,
  extractTurnTelemetry,
  formatDurationShort,
  formatMoney,
  formatTokensCompact,
  getLocalBucketKeys,
  getCycleCostCny,
  liveSessions,
  readSession,
  retainSession,
  resetUsageLedger,
  telemetryStore,
  triggerAccountRefresh,
  updateCustomPricing,
  updateSessionState,
  updateSessionTelemetry,
} from "./telemetry.js";

export function useSessionTelemetry(sessionId) {
  const shared = useStore(telemetryStore);
  const current = useStore(liveSessions, () => readSession(sessionId));
  const deferred = React.useDeferredValue(current);
  // 只延后同会话的投影，切会话和账户变化必须立即生效。
  return { ...shared, ...(deferred.sessionId === sessionId ? deferred : current) };
}

export function useTelemetryCollector({ sessionId, useSession, useProjection, useChat }) {
  const running = useSession ? useSession((s) => s?.running === true) : false;
  React.useEffect(() => retainSession(sessionId), [sessionId]);
  React.useEffect(() => {
    updateSessionState(sessionId, { sessionRunning: running });
  }, [sessionId, running]);
  const pressure = useProjection ? useProjection("contextPressure") : undefined;
  const breakdown = useProjection ? useProjection("contextBreakdown") : undefined;
  const tokenUsage = useProjection ? useProjection("tokenUsage") : undefined;
  const sessionStats = useProjection ? useProjection("sessionStats") : undefined;

  // 只订阅「回合账本」签名：只有 turn-tail 节点上的 tokenUsage 会影响 extractTurnTelemetry。
  // 以前 useChat((s) => s) 整快照订阅，任何 chat 变化（流式逐字、切模式后的系统事件）都会让
  // 顶栏 MAGI 与左下角胶囊两次整树重渲染 + 两次 extractTurnTelemetry 全量重算。
  const turnSignature = useChat
    ? useChat((s) => {
        const nodes = s?.nodes;
        if (!nodes || typeof nodes.values !== "function") return "";
        let sig = "";
        for (const node of nodes.values()) {
          if (node?.kind !== "turn-tail") continue;
          const u = node.data?.tokenUsage;
          if (!u || typeof u.totalTokens !== "number") continue;
          const routes = Array.isArray(u.routes) ? u.routes : [];
          const route = routes[routes.length - 1];
          sig +=
            [
              node.data?.turn ?? "",
              node.data?.time ?? "",
              u.totalTokens,
              u.uncachedInputTokens ?? "",
              u.cacheReadTokens ?? "",
              u.cacheWriteTokens ?? "",
              u.outputTokens ?? "",
              u.reasoningTokens ?? "",
              route?.model || "",
              route?.provider || "",
            ].join("\u0001") + "\u0002";
        }
        return sig;
      })
    : "";

  const turnTelemetry = React.useMemo(() => {
    if (!turnSignature) return { turns: [], models: [], lastTurn: null, activeModel: "" };
    const num = (v) => (v === "" ? undefined : Number(v));
    const nodes = [];
    for (const chunk of turnSignature.split("\u0002")) {
      if (!chunk) continue;
      const [turn, time, totalTokens, uncached, cacheRead, cacheWrite, output, reasoning, model, provider] =
        chunk.split("\u0001");
      nodes.push({
        kind: "turn-tail",
        data: {
          turn: Number(turn) || 0,
          time: Number(time) || 0,
          tokenUsage: {
            totalTokens: Number(totalTokens) || 0,
            uncachedInputTokens: num(uncached),
            cacheReadTokens: num(cacheRead),
            cacheWriteTokens: num(cacheWrite),
            outputTokens: num(output),
            reasoningTokens: num(reasoning),
            routes: model || provider ? [{ model: model || "", provider: provider || "" }] : [],
          },
        },
      });
    }
    return extractTurnTelemetry({ nodes: { values: () => nodes } }, 12);
  }, [turnSignature]);

  React.useEffect(() => {
    if (!useSession && !useProjection && !useChat) return;
    updateSessionTelemetry({
      sessionId,
      pressure,
      breakdown,
      tokenUsage,
      sessionStats,
      turnTelemetry,
    });
  }, [
    useSession,
    useProjection,
    useChat,
    sessionId,
    pressure,
    breakdown,
    tokenUsage,
    sessionStats,
    turnTelemetry,
  ]);
}

function getScopeTotals(scope, cache, ledger, turnModels, customPricing) {
  const { dayKey, monthKey } = getLocalBucketKeys();
  if (scope === "session") {
    return {
      uncached: cache.uncached,
      cacheRead: cache.cacheRead,
      cacheWrite: cache.cacheWrite,
      output: cache.output,
      totalTokens: cache.totalTokens,
      costCny: cache.costCny,
      models: turnModels,
    };
  }
  const bucket = scope === "today" ? ledger.days?.[dayKey] : ledger.months?.[monthKey];
  if (!bucket) {
    return { uncached: 0, cacheRead: 0, cacheWrite: 0, output: 0, totalTokens: 0, costCny: 0, models: [] };
  }
  const totalTokens = bucket.uncached + bucket.cacheRead + bucket.cacheWrite + bucket.output;
  const modelsRaw = Object.entries(bucket.models || {}).map(([key, m]) => {
    const t = (m.uncached || 0) + (m.cacheRead || 0) + (m.cacheWrite || 0) + (m.output || 0);
    const prompt = (m.uncached || 0) + (m.cacheRead || 0) + (m.cacheWrite || 0);
    return {
      key,
      model: key.includes("/") ? key.split("/").slice(1).join("/") : key,
      turns: m.turns || 0,
      totalTokens: t,
      sharePct: totalTokens > 0 ? (t / totalTokens) * 100 : 0,
      hitPct: prompt > 0 ? ((m.cacheRead || 0) / prompt) * 100 : null,
    };
  });
  modelsRaw.sort((a, b) => b.totalTokens - a.totalTokens);
  return {
    uncached: bucket.uncached || 0,
    cacheRead: bucket.cacheRead || 0,
    cacheWrite: bucket.cacheWrite || 0,
    output: bucket.output || 0,
    totalTokens,
    costCny: bucket.costCny || 0,
    models: modelsRaw,
  };
}

export function TelemetryCockpit({ prefs, sessionId, compact = false }) {
  // 只订阅驾驶舱渲染用到的 4 个偏好字段；不再整店订阅 prefs.store
  const [quotaBudget, quotaCurrency, quotaCycle, telemetryContextMode] = useStorePick(prefs.store, (s) => [
    s.quotaBudget,
    s.quotaCurrency,
    s.quotaCycle,
    s.telemetryContextMode,
  ]);
  const prefState = { quotaBudget, quotaCurrency, quotaCycle, telemetryContextMode };
  const tel = useSessionTelemetry(sessionId);
  const sessionRunning = tel.sessionRunning;

  const [usageScope, setUsageScope] = React.useState("session"); // "session" | "today" | "month"
  const [configOpen, setConfigOpen] = React.useState(false);
  const [confirmClear, setConfirmClear] = React.useState(false);
  const [exportState, setExportState] = React.useState("");
  const [hoverTurnIdx, setHoverTurnIdx] = React.useState(-1);

  const [budgetDraft, setBudgetDraft] = React.useState(String(prefState.quotaBudget ?? 50));
  const [pricingDraft, setPricingDraft] = React.useState(() => ({
    enabled: Boolean(tel.customPricing?.enabled),
    inputPerM: String(tel.customPricing?.inputPerM ?? 2.0),
    cacheReadPerM: String(tel.customPricing?.cacheReadPerM ?? 0.2),
    cacheWritePerM: String(tel.customPricing?.cacheWritePerM ?? 2.0),
    outputPerM: String(tel.customPricing?.outputPerM ?? 8.0),
  }));

  React.useEffect(() => {
    setBudgetDraft(String(prefState.quotaBudget ?? 50));
  }, [prefState.quotaBudget]);

  const ctxMetrics = React.useMemo(
    () => computeContextMetrics(tel.pressure, tel.breakdown),
    [tel.pressure, tel.breakdown],
  );

  const activeModel = tel.turnTelemetry?.activeModel || "";
  const cacheMetrics = React.useMemo(
    () => computeCacheMetrics(tel.tokenUsage, tel.turnTelemetry?.lastTurn, activeModel, tel.customPricing),
    [tel.tokenUsage, tel.turnTelemetry?.lastTurn, activeModel, tel.customPricing],
  );

  const cycleConsumedCny = getCycleCostCny(tel.ledger, quotaCycle);

  const quotaMetrics = React.useMemo(
    () =>
      computeQuotaMetrics({
        accountBalance: tel.account,
        budgetLimit: prefState.quotaBudget,
        currency: prefState.quotaCurrency || "CNY",
        cycle: prefState.quotaCycle || "monthly",
        consumedCny: cycleConsumedCny,
      }),
    [tel.account, prefState.quotaBudget, prefState.quotaCurrency, prefState.quotaCycle, cycleConsumedCny],
  );

  const scopeTotals = React.useMemo(
    () => getScopeTotals(usageScope, cacheMetrics, tel.ledger, tel.turnTelemetry?.models || [], tel.customPricing),
    [usageScope, cacheMetrics, tel.ledger, tel.turnTelemetry?.models, tel.customPricing],
  );

  const currency = quotaMetrics.currency || prefState.quotaCurrency || "CNY";
  const showSyncMode = prefState.telemetryContextMode === "sync";
  const mainCtxValue = !ctxMetrics.known
    ? "--.-"
    : (showSyncMode ? ctxMetrics.syncPct : ctxMetrics.usedPct).toFixed(1);

  const turns = tel.turnTelemetry?.turns || [];
  const maxTurnTokens = turns.reduce((m, t) => Math.max(m, t.totalTokens || 0), 1);
  const inspectedTurn = hoverTurnIdx >= 0 && turns[hoverTurnIdx] ? turns[hoverTurnIdx] : turns[turns.length - 1] || null;

  const stats = tel.sessionStats;
  const decodeTps =
    stats && stats.decodeMs > 0 && stats.decodeTokens > 0
      ? (stats.decodeTokens / (stats.decodeMs / 1000)).toFixed(1)
      : null;
  const avgTtft =
    stats && stats.ttftSteps > 0 ? formatDurationShort(stats.ttftMs / stats.ttftSteps) : null;

  const commitBudget = () => {
    const val = Number(budgetDraft);
    if (Number.isFinite(val) && val >= 0) {
      prefs.set("quotaBudget", Math.min(100000, Math.round(val * 100) / 100));
    }
  };

  const applyCustomPricing = (next) => {
    setPricingDraft(next);
    updateCustomPricing({
      enabled: Boolean(next.enabled),
      inputPerM: Math.max(0, Number(next.inputPerM) || 0),
      cacheReadPerM: Math.max(0, Number(next.cacheReadPerM) || 0),
      cacheWritePerM: Math.max(0, Number(next.cacheWritePerM) || 0),
      outputPerM: Math.max(0, Number(next.outputPerM) || 0),
    });
  };

  const handleExport = () => {
    const json = exportTelemetrySnapshotJson(prefState, sessionId);
    try {
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nerv-telemetry-${getLocalBucketKeys().dayKey}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setExportState("已导出");
    } catch {
      navigator.clipboard?.writeText?.(json).catch(() => {});
      setExportState("已复制");
    }
    setTimeout(() => setExportState(""), 1800);
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      setTimeout(() => setConfirmClear(false), 3200);
      return;
    }
    resetUsageLedger();
    setConfirmClear(false);
  };

  // 10 格上下文能量槽状态
  const filledCtxCells = ctxMetrics.known ? Math.min(10, Math.max(ctxMetrics.used > 0 ? 1 : 0, Math.round(ctxMetrics.usedPct / 10))) : 0;

  return (
    <div className={`evsk-cockpit${compact ? " is-compact" : ""}`}>
      {/* 顶栏状态条：機密微章 + 数据源标 + 刷新 */}
      <div className="evsk-cp-head">
        <div className="evsk-cp-head-l">
          <span className="evsk-cp-secret">機密</span>
          <span className="evsk-cp-title">NERV 作战资源遥测</span>
      {sessionRunning ? <span className="evsk-cp-live-run">内部電源稼働</span> : null}
        </div>
        <div className="evsk-cp-head-r">
          <span className={`evsk-cp-src is-${quotaMetrics.source}`}>
            <i />
            {quotaMetrics.sourceTag}
          </span>
          {tel.account?.signedIn ? (
            <button
              type="button"
              className={`evsk-cp-icon-btn${tel.account.refreshing ? " is-spin" : ""}`}
              title="立即刷新 DeepSeek 账户实时余额"
              onClick={() => triggerAccountRefresh()}
            >
              ↻
            </button>
          ) : null}
        </div>
      </div>

      {/* 模块 A：上下文窗口（MAGI 神经同步） */}
      <section className={`evsk-cp-card is-ctx-${ctxMetrics.level}`}>
        <div className="evsk-cp-row-head">
          <div className="evsk-cp-sec-label">
            <span className="evsk-cp-diamonds" aria-hidden="true">
              {[1, 2, 3].map((idx) => (
                <i key={idx} className={ctxMetrics.litCores >= idx ? "is-lit" : undefined} />
              ))}
            </span>
            <span>上下文占用 · MAGI</span>
          </div>
          <div className="evsk-cp-ctx-right">
            <button
              type="button"
              className="evsk-cp-mode-chip"
              title="点击切换「占用率 CTX%」与「余量同步率 SYNC%」显示"
              onClick={() => prefs.set("telemetryContextMode", showSyncMode ? "used" : "sync")}
            >
              {showSyncMode ? "SYNC" : "CTX"}
            </button>
            <span className="evsk-cp-dseg">
              {mainCtxValue}
              <small>%</small>
            </span>
          </div>
        </div>

        <div className="evsk-cp-subrow">
          <span
            className="evsk-cp-mono"
            title={
              ctxMetrics.known
                ? `精确值：${ctxMetrics.used.toLocaleString()} / ${ctxMetrics.windowTokens.toLocaleString()} tokens`
                : "等待本会话首次模型响应上报上下文窗口"
            }
          >
            {ctxMetrics.known
              ? `已用 ${formatTokensCompact(ctxMetrics.used)} / 上限 ${formatTokensCompact(ctxMetrics.windowTokens)} tok`
              : "接続待機 · 等待会话上下文上报"}
          </span>
          <span className={`evsk-cp-badge is-${ctxMetrics.level}`}>
            {ctxMetrics.level === "critical"
              ? "シンクロ率低下"
              : ctxMetrics.level === "warn"
                ? "精神汚染 CAUTION"
                : ctxMetrics.level === "ok"
                  ? "3/3 可決"
                  : "STANDBY"}
          </span>
        </div>

        {/* 10 格 EVA 分段能量槽（按当前告警态整体变色，一眼识别健康/警戒/临界） */}
        <div className={`evsk-cp-cells10 is-lvl-${ctxMetrics.level}`} aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => {
            const on = i < filledCtxCells;
            return <i key={i} className={on ? "is-on" : undefined} />;
          })}
        </div>

        {/* DSH contextBreakdown 真实三段构成条（系统提示 / 工具定义 / 对话历史） */}
        {ctxMetrics.segments ? (
          <div className="evsk-cp-bd">
            <div className="evsk-cp-bd-bar">
              <span className="is-sys" style={{ width: `${Math.max(1, ctxMetrics.segments.systemPct)}%` }} />
              <span className="is-tool" style={{ width: `${Math.max(1, ctxMetrics.segments.toolsPct)}%` }} />
              <span className="is-msg" style={{ width: `${Math.max(1, ctxMetrics.segments.messagePct)}%` }} />
            </div>
            <div className="evsk-cp-bd-legend">
              <span>
                <i className="is-sys" />
                系统 ~{formatTokensCompact(ctxMetrics.segments.systemTokens)}
              </span>
              <span>
                <i className="is-tool" />
                工具 ~{formatTokensCompact(ctxMetrics.segments.toolsTokens)}
              </span>
              <span>
                <i className="is-msg" />
                对话 ~{formatTokensCompact(ctxMetrics.segments.messageTokens)}
              </span>
            </div>
          </div>
        ) : null}

        {ctxMetrics.suggestCompact ? (
          <div className={`evsk-cp-tip is-${ctxMetrics.level}`}>
            {ctxMetrics.level === "critical" ? (
              <>
                ⚠ 上下文占用已超 90%（同步率临界），请立即执行 <code>/compact</code> 压缩以避免截断
              </>
            ) : (
              <>
                ⚠ 上下文占用已超 75%，建议使用 <code>/compact</code> 压缩以维持响应速度与缓存命中率
              </>
            )}
          </div>
        ) : null}
      </section>

      {/* 模块 B：缓存命中率（LCL 缓存循环效率） */}
      <section className={`evsk-cp-card is-hit-${cacheMetrics.level}`}>
        <div className="evsk-cp-row-head">
          <span className="evsk-cp-sec-label">缓存命中率 · LCL 循环</span>
          <div className="evsk-cp-hit-nums">
            <span className="evsk-cp-hit-sub">
              本轮 <b>{cacheMetrics.lastTurnHitPct === null ? "--" : `${cacheMetrics.lastTurnHitPct.toFixed(0)}%`}</b>
            </span>
            <span className={`evsk-cp-dseg is-hit-${cacheMetrics.level}`}>
              {cacheMetrics.sessionHitPct === null ? "--.-" : cacheMetrics.sessionHitPct.toFixed(1)}
              <small>%</small>
            </span>
          </div>
        </div>

        <div className="evsk-cp-hit-bar" aria-hidden="true">
          <span className="is-read" style={{ width: `${cacheMetrics.readSharePct}%` }} />
          <span className="is-write" style={{ width: `${cacheMetrics.writeSharePct}%` }} />
          <span className="is-miss" style={{ width: `${cacheMetrics.uncachedSharePct}%` }} />
        </div>

        <div className="evsk-cp-kpi3">
          <div title={`Cache Read：${cacheMetrics.cacheRead.toLocaleString()} tokens`}>
            <small>命中复用 Read</small>
            <b className="is-green">{formatTokensCompact(cacheMetrics.cacheRead)}</b>
          </div>
          <div title={`Cache Write：${cacheMetrics.cacheWrite.toLocaleString()} tokens`}>
            <small>新写入 Write</small>
            <b className="is-amber">{formatTokensCompact(cacheMetrics.cacheWrite)}</b>
          </div>
          <div title={`Uncached Input：${cacheMetrics.uncached.toLocaleString()} tokens`}>
            <small>未命中 Uncached</small>
            <b>{formatTokensCompact(cacheMetrics.uncached)}</b>
          </div>
        </div>

        {cacheMetrics.savedTokens > 0 ? (
          <div className="evsk-cp-save-line">
            <span>
              缓存等效节省 <b>{formatTokensCompact(cacheMetrics.savedTokens)}</b> Input tok
            </span>
            <span className="is-green">
              约省 {formatMoney(convertFromCny(cacheMetrics.savedCny, currency), currency)}
            </span>
          </div>
        ) : null}
      </section>

      {/* 模块 D + C：剩余额度（活动限界配额表） + 已消耗额度（会话/今日/本月） */}
      <section className={`evsk-cp-card is-quota-${quotaMetrics.level}`}>
        <div className="evsk-cp-row-head">
          <span className="evsk-cp-sec-label">
            {quotaMetrics.source === "live" ? "账户剩余额度 · 活动限界" : "预算剩余额度 · 活动限界"}
          </span>
          <span className="evsk-cp-countdown">{quotaMetrics.countdown}</span>
        </div>

        {quotaMetrics.configured ? (
          <>
            <div className="evsk-cp-quota-hero">
              <div className="evsk-cp-quota-main">
                <span className="evsk-cp-dseg evsk-cp-quota-pct">
                  {quotaMetrics.remainPct === null ? "--" : quotaMetrics.remainPct.toFixed(1)}
                  <small>%</small>
                </span>
                <div className="evsk-cp-quota-meta">
                  <b>
                    剩余 {formatMoney(quotaMetrics.remainingAmount, currency)}
                    {quotaMetrics.capAmount ? ` / ${formatMoney(quotaMetrics.capAmount, currency)}` : ""}
                  </b>
                  <small>
                    {quotaMetrics.source === "live" && quotaMetrics.bonusWalletAmount > 0
                      ? `主钱包 ${formatMoney(quotaMetrics.mainWalletAmount, currency)} · 赠金 ${formatMoney(quotaMetrics.bonusWalletAmount, currency)}`
                      : quotaMetrics.source === "live"
                        ? "DeepSeek 官方实时账户余额"
                        : `${prefState.quotaCycle === "daily" ? "今日" : "本月"}已耗 ${formatMoney(quotaMetrics.consumedAmount, currency)}`}
                  </small>
                </div>
              </div>
              {quotaMetrics.level === "critical" ? (
                <span className="evsk-cp-badge is-critical">LIMIT CRITICAL</span>
              ) : quotaMetrics.level === "warn" ? (
                <span className="evsk-cp-badge is-warn">LOW QUOTA</span>
              ) : null}
            </div>

            <div className="evsk-cp-bat10" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={i < quotaMetrics.litCells ? `is-on is-${quotaMetrics.level}` : undefined} />
              ))}
            </div>
          </>
        ) : (
          <div className="evsk-cp-unconf">
            <span>未检测到官方账户余额，且未设置本地预算上限（已诚实隐藏余量百分比）</span>
            <button type="button" className="evsk-cp-link-btn" onClick={() => setConfigOpen(true)}>
              立即设定预算 →
            </button>
          </div>
        )}

        {/* 官方账户快捷外链 */}
        {quotaMetrics.source === "live" && (tel.account.usageUrl || tel.account.topUpUrl) ? (
          <div className="evsk-cp-ext-links">
            {tel.account.usageUrl ? (
              <a href={tel.account.usageUrl} target="_blank" rel="noreferrer">
                官方用量账单 ↗
              </a>
            ) : null}
            {tel.account.topUpUrl ? (
              <a href={tel.account.topUpUrl} target="_blank" rel="noreferrer" className="is-accent">
                充值额度 ↗
              </a>
            ) : null}
          </div>
        ) : null}

        {/* 已消耗三维度切换：本会话 / 今日 / 本月 */}
        <div className="evsk-cp-divider" />
        <div className="evsk-cp-scope-bar">
          <div className="evsk-cp-seg">
            {[
              ["session", "本会话"],
              ["today", "今日"],
              ["month", "本月"],
            ].map(([id, lab]) => (
              <button
                key={id}
                type="button"
                className={usageScope === id ? "is-on" : undefined}
                onClick={() => setUsageScope(id)}
              >
                {lab}
              </button>
            ))}
          </div>
          <span className="evsk-cp-cost-tag" title="按当前单价表估算费用">
            ≈ {formatMoney(convertFromCny(scopeTotals.costCny, currency), currency)}
          </span>
        </div>

        <div className="evsk-cp-kpi4">
          <div title={`Uncached Input: ${scopeTotals.uncached.toLocaleString()}`}>
            <small>Input</small>
            <b>{formatTokensCompact(scopeTotals.uncached)}</b>
          </div>
          <div title={`Cache Read: ${scopeTotals.cacheRead.toLocaleString()}`}>
            <small>Read</small>
            <b className="is-green">{formatTokensCompact(scopeTotals.cacheRead)}</b>
          </div>
          <div title={`Cache Write: ${scopeTotals.cacheWrite.toLocaleString()}`}>
            <small>Write</small>
            <b className="is-amber">{formatTokensCompact(scopeTotals.cacheWrite)}</b>
          </div>
          <div title={`Output: ${scopeTotals.output.toLocaleString()}`}>
            <small>Output</small>
            <b className="is-mark">{formatTokensCompact(scopeTotals.output)}</b>
          </div>
        </div>

        {/* DSH sessionStats 性能微条（仅本会话视图展示） */}
        {usageScope === "session" && stats && stats.steps > 0 ? (
          <div className="evsk-cp-perf-strip">
            <span>{stats.turns} 轮 / {stats.steps} 步</span>
            {avgTtft ? <span>首字 {avgTtft}</span> : null}
            {decodeTps ? <span>吞吐 {decodeTps} tok/s</span> : null}
          </div>
        ) : null}

        {/* 配额设定 / 导出 / 清零操作条 */}
        <div className="evsk-cp-foot-tools">
          <button
            type="button"
            className={`evsk-cp-link-btn${configOpen ? " is-active" : ""}`}
            onClick={() => setConfigOpen((v) => !v)}
          >
            ⚙ 预算与单价
          </button>
          <div className="evsk-cp-foot-right">
            <button type="button" className="evsk-cp-link-btn" onClick={handleExport}>
              {exportState || "导出 JSON"}
            </button>
            <button
              type="button"
              className={`evsk-cp-link-btn${confirmClear ? " is-danger" : ""}`}
              onClick={handleClear}
            >
              {confirmClear ? "确认清零?" : "清零累计"}
            </button>
          </div>
        </div>

        {/* 内联配额与单价设定抽屉 */}
        {configOpen ? (
          <div className="evsk-cp-drawer">
            <div className="evsk-cp-drawer-row">
              <span>币种与周期</span>
              <div className="evsk-cp-seg-pair">
                <div className="evsk-cp-seg">
                  {["CNY", "USD"].map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={prefState.quotaCurrency === c ? "is-on" : undefined}
                      onClick={() => prefs.set("quotaCurrency", c)}
                    >
                      {c === "CNY" ? "¥ CNY" : "$ USD"}
                    </button>
                  ))}
                </div>
                <span className="evsk-cp-seg-div" aria-hidden="true" />
                <div className="evsk-cp-seg">
                  {[
                    ["monthly", "月度"],
                    ["daily", "每日"],
                  ].map(([cy, lb]) => (
                    <button
                      key={cy}
                      type="button"
                      className={prefState.quotaCycle === cy ? "is-on" : undefined}
                      onClick={() => prefs.set("quotaCycle", cy)}
                    >
                      {lb}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="evsk-cp-drawer-row">
              <span>预算上限 ({prefState.quotaCurrency === "USD" ? "$" : "¥"})</span>
              <div className="evsk-cp-input-grp">
                <input
                  type="number"
                  min="0"
                  max="100000"
                  step="5"
                  value={budgetDraft}
                  onChange={(e) => setBudgetDraft(e.target.value)}
                  onBlur={commitBudget}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") commitBudget();
                  }}
                />
                <button type="button" onClick={commitBudget}>
                  应用
                </button>
              </div>
            </div>

            <div className="evsk-cp-drawer-row">
              <span>自定义单价覆盖 (¥/1M)</span>
              <button
                type="button"
                className={`evsk-cp-mini-tog${pricingDraft.enabled ? " is-on" : ""}`}
                onClick={() => applyCustomPricing({ ...pricingDraft, enabled: !pricingDraft.enabled })}
              >
                {pricingDraft.enabled ? "已启用" : "按模型默认"}
              </button>
            </div>

            {pricingDraft.enabled ? (
              <>
                <div className="evsk-cp-price-grid">
                  {[
                    ["inputPerM", "输入"],
                    ["cacheReadPerM", "命中读"],
                    ["cacheWritePerM", "缓存写"],
                    ["outputPerM", "输出"],
                  ].map(([k, lab]) => (
                    <label key={k}>
                      <small>{lab}</small>
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={pricingDraft[k]}
                        onChange={(e) => applyCustomPricing({ ...pricingDraft, [k]: e.target.value })}
                      />
                    </label>
                  ))}
                </div>
                <div className="evsk-cp-presets">
                  {DEFAULT_MODEL_PRICING.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        applyCustomPricing({
                          enabled: true,
                          inputPerM: String(p.inputPerM),
                          cacheReadPerM: String(p.cacheReadPerM),
                          cacheWritePerM: String(p.cacheWritePerM),
                          outputPerM: String(p.outputPerM),
                        })
                      }
                    >
                      {p.label.replace("DeepSeek ", "DS-")}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* 模块 E：使用情况明细（作战履历：近期回合波动微图 + 模型分布） */}
      <section className="evsk-cp-card">
        <div className="evsk-cp-row-head">
          <span className="evsk-cp-sec-label">使用情况明细 · 作战履历</span>
          <span className="evsk-cp-turn-peek">
            {inspectedTurn
              ? `T#${inspectedTurn.turn} · ${formatTokensCompact(inspectedTurn.totalTokens)}${
                  inspectedTurn.hitPct !== null ? ` · 命中 ${inspectedTurn.hitPct.toFixed(0)}%` : ""
                }`
              : "暂无回合记录"}
          </span>
        </div>

        {/* 近期回合波动迷你柱状图 */}
        {turns.length > 0 ? (
          <div className="evsk-cp-spark" role="img" aria-label="近期回合 Token 消耗与缓存命中趋势">
            {turns.map((t, idx) => {
              const totalH = Math.max(12, Math.round((t.totalTokens / maxTurnTokens) * 100));
              const readRatio = t.totalTokens > 0 ? ((t.cacheReadTokens || 0) / t.totalTokens) * 100 : 0;
              const outRatio = t.totalTokens > 0 ? (t.outputTokens / t.totalTokens) * 100 : 0;
              const uncachedRatio = Math.max(0, 100 - readRatio - outRatio);
              const active = idx === (hoverTurnIdx >= 0 ? hoverTurnIdx : turns.length - 1);
              return (
                <button
                  key={`${t.turn}-${idx}`}
                  type="button"
                  className={`evsk-cp-bar-col${active ? " is-active" : ""}`}
                  onMouseEnter={() => setHoverTurnIdx(idx)}
                  onFocus={() => setHoverTurnIdx(idx)}
                  onMouseLeave={() => setHoverTurnIdx(-1)}
                  title={`第 ${t.turn} 轮 · ${t.model || "未知模型"} · 总计 ${t.totalTokens.toLocaleString()} tok${
                    t.hitPct !== null ? ` · 缓存命中 ${t.hitPct.toFixed(1)}%` : ""
                  }`}
                >
                  <span className="evsk-cp-bar-stack" style={{ height: `${totalH}%` }}>
                    <i className="is-out" style={{ height: `${outRatio}%` }} />
                    <i className="is-miss" style={{ height: `${uncachedRatio}%` }} />
                    <i className="is-read" style={{ height: `${readRatio}%` }} />
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="evsk-cp-empty">完成一轮对话后自动绘制近 12 轮消耗波动与缓存趋势</div>
        )}

        {/* 模型调用分布表 */}
        {scopeTotals.models.length > 0 ? (
          <div className="evsk-cp-models">
            {scopeTotals.models.slice(0, 4).map((m) => (
              <div key={m.key} className="evsk-cp-model-row">
                <div className="evsk-cp-model-top">
                  <span className="evsk-cp-model-name" title={m.key}>
                    {m.model}
                  </span>
                  <span className="evsk-cp-model-stat">
                    {m.turns}轮 · {formatTokensCompact(m.totalTokens)}
                    {m.hitPct !== null ? ` · 命中${m.hitPct.toFixed(0)}%` : ""}
                  </span>
                </div>
                <div className="evsk-cp-model-bar">
                  <span style={{ width: `${Math.max(4, Math.min(100, m.sharePct))}%` }} />
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
