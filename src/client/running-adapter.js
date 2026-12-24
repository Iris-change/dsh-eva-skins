// 回合运行计时器与状态桥接（供活动限界 / 内部电源仪表使用）
// 读取 DSH 原生 ChatFlow 正在运行的真实回合起始时间，切会话/重载不会重置计时。

export function formatActivityClock(ms) {
  if (!Number.isFinite(ms) || ms < 0) return { main: "00:00", cs: "00", totalSec: 0 };
  const totalCs = Math.floor(ms / 10);
  const mins = Math.floor(totalCs / 6000);
  const secs = Math.floor(totalCs / 100) % 60;
  const cs = totalCs % 100;
  const pad = (n) => String(n).padStart(2, "0");
  return {
    main: `${pad(mins)}:${pad(secs)}`,
    cs: pad(cs),
    totalSec: ms / 1000,
  };
}

/** 模拟 EVA 5 分钟（300 秒）活动限界分段电量格（10 格，耗尽后仍持续脉冲警示） */
export function batterySegments(elapsedSec, maxSec = 300, totalBars = 10) {
  if (!Number.isFinite(elapsedSec) || elapsedSec <= 0) {
    return { lit: totalBars, level: "full", ratio: 1 };
  }
  const ratio = Math.max(0, 1 - elapsedSec / maxSec);
  const lit = Math.max(1, Math.ceil(ratio * totalBars));
  const level = ratio <= 0.15 ? "critical" : ratio <= 0.4 ? "warn" : "ok";
  return { lit, level, ratio };
}

/** 从 DSH 会话快照提取当前未结束回合的真实开始时间戳 */
export function extractTurnStartTime(snapshot) {
  const key = snapshot?.navigation?.items?.()?.at?.(-1)?.anchorKey;
  if (!key) return undefined;
  const location = snapshot?.nodes?.get?.(key)?.location;
  if ((location?.kind === "turn" || location?.kind === "step") && location.turn?.status === "open") {
    const t = location.turn.start?.time;
    return Number.isFinite(t) ? t : undefined;
  }
  return undefined;
}

export { computeContextMetrics, computeCacheMetrics, computeQuotaMetrics } from "./telemetry.js";

/** 根据 DSH contextPressure 计算 MAGI 上下文同步率与告警等级 */
export function computeContextSync(pressure) {
  const used = pressure?.projectedTokens ?? pressure?.pressureTokens;
  const windowTokens = pressure?.contextWindow;
  const known = typeof used === "number" && typeof windowTokens === "number" && windowTokens > 0;
  const usedPct = known ? Math.max(0, Math.min(100, (used / windowTokens) * 100)) : undefined;
  const sync = usedPct === undefined ? undefined : Math.max(0, Math.min(100, 100 - usedPct));
  const level = usedPct === undefined ? "standby" : usedPct >= 90 ? "critical" : usedPct >= 70 ? "warn" : "ok";
  return { used, windowTokens, known, sync, usedPct, level };
}
