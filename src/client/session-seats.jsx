// DSH 0.3 新增槽位接入（纯增量，皮肤关闭时自动归还宿主原生界面）
//  1) sidebar.session.row.leading — 侧栏空闲会话行前的驾驶员指示灯（16px 装饰位，仅空闲未归档行出现）
//  2) conversation.session.panel.section — 会话面板「NERV 遥测」只读分区（同期 / 缓存命中 / 剩余额度）

import React from "react";
import { getUnit } from "../shared/units.js";
import { useStore, useStorePick } from "./store.js";
import {
  computeCacheMetrics,
  computeContextMetrics,
  computeQuotaMetrics,
  formatMoney,
  getCycleCostCny,
} from "./telemetry.js";
import { useSessionTelemetry } from "./telemetry-panel.jsx";

export function makeSessionRowLed(prefs) {
  return function EvaSessionRowLed() {
    const skin = useStore(prefs.store, (s) => s.skin);
    if (skin === "off") return null;
    const unit = getUnit(skin);
    if (!unit) return null;
    return (
      <span
        className="evsk-row-led"
        title={`${unit.pilotZh} · ${unit.unitLabel} · 驾驶员待机`}
        style={{ "--led-color": unit.palette.accent }}
      >
        <i />
      </span>
    );
  };
}

export function makeSessionPanelSection(prefs) {
  return function EvaNervTelemetrySection({ sessionId }) {
    const [skin, quotaCycle, quotaCurrency, quotaBudget, telemetryContextMode] = useStorePick(prefs.store, (s) => [
      s.skin,
      s.quotaCycle,
      s.quotaCurrency,
      s.quotaBudget,
      s.telemetryContextMode,
    ]);
    const tel = useSessionTelemetry(sessionId);

    if (skin === "off") return null;

    const ctxMetrics = computeContextMetrics(tel.pressure, tel.breakdown);
    const cacheMetrics = computeCacheMetrics(
      tel.tokenUsage,
      tel.turnTelemetry?.lastTurn,
      tel.turnTelemetry?.activeModel || "",
      tel.customPricing,
    );
    const consumedCny = getCycleCostCny(tel.ledger, quotaCycle);
    const quotaMetrics = computeQuotaMetrics({
      accountBalance: tel.account,
      budgetLimit: quotaBudget,
      currency: quotaCurrency || "CNY",
      cycle: quotaCycle || "monthly",
      consumedCny,
    });

    const showSync = telemetryContextMode === "sync";
    const mainVal = !ctxMetrics.known ? "--.-" : (showSync ? ctxMetrics.syncPct : ctxMetrics.usedPct).toFixed(1);
    const hitText = cacheMetrics.sessionHitPct === null ? "--" : `${Math.round(cacheMetrics.sessionHitPct)}%`;
    const quotaText = quotaMetrics.configured
      ? quotaMetrics.source === "live"
        ? formatMoney(quotaMetrics.remainingAmount, quotaMetrics.currency)
        : `余${Math.round(quotaMetrics.remainPct)}%`
      : "未配置";

    return (
      <div className="evsk-panel-sec">
        <div className="evsk-panel-sec-grid">
          <div className={`evsk-panel-cell is-${ctxMetrics.level}`}>
            <span>{showSync ? "SYNC" : "MAGI"}</span>
            <b>
              {mainVal}
              <small>%</small>
            </b>
          </div>
          <div className={`evsk-panel-cell is-hit-${cacheMetrics.level}`}>
            <span>CACHE</span>
            <b>{hitText}</b>
          </div>
          <div className={`evsk-panel-cell is-${quotaMetrics.level}`}>
            <span>残量</span>
            <b>{quotaText}</b>
          </div>
        </div>
        <div className="evsk-panel-sec-foot">NERV 作戦資源テレメトリー · 实时同步</div>
      </div>
    );
  };
}
