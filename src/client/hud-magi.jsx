// 顶栏 MAGI · 缓存命中 · 额度遥测胶囊（挂载 conversation.session.header.utilities）
// 平时极简驻留（三颗 MAGI 菱形灯 + CTX/SYNC 读数 + HIT% + 余额/余量微标），
// 点击即在顶栏正下方展开「NERV 作战资源驾驶舱」浮窗。

import React from "react";
import { createPortal } from "react-dom";
import { useStorePick } from "./store.js";
import { computeContextSync } from "./running-adapter.js";
import {
  computeCacheMetrics,
  computeContextMetrics,
  computeQuotaMetrics,
  formatMoney,
  getCycleCostCny,
} from "./telemetry.js";
import { TelemetryCockpit, useSessionTelemetry, useTelemetryCollector } from "./telemetry-panel.jsx";

export { computeContextSync };

export function makeMagiSyncWidget(prefs, apiHooks = {}) {
  return function EvaMagiSync({ t, sessionId, useSession, useProjection, useChat, useDocumentViewport }) {
    // 字段级订阅：只读胶囊用到的选项，不跟 prefs.store 的其余字段一起重渲染
    const [skin, hudMagi, quotaCycle, quotaCurrency, quotaBudget, telemetryContextMode, telemetryShowCache, telemetryShowQuota] =
      useStorePick(prefs.store, (s) => [
        s.skin,
        s.hudMagi,
        s.quotaCycle,
        s.quotaCurrency,
        s.quotaBudget,
        s.telemetryContextMode,
        s.telemetryShowCache,
        s.telemetryShowQuota,
      ]);
    const tel = useSessionTelemetry(sessionId);
    // DSH 0.3 标准 prop：视口尺寸变化自动触发重排，不再手挂 window resize
    const viewport = typeof useDocumentViewport === "function" ? useDocumentViewport() : null;
    const vpW = viewport?.width ?? window.innerWidth;
    const vpH = viewport?.height ?? window.innerHeight;

    // 采集并同步当前会话全部遥测投影与逐轮明细
    useTelemetryCollector({ sessionId, useSession, useProjection, useChat });

    const [open, setOpen] = React.useState(false);
    const [pos, setPos] = React.useState({ right: 16, top: 52, maxH: 480 });
    const pillRef = React.useRef(null);
    const popRef = React.useRef(null);

    React.useLayoutEffect(() => {
      if (skin === "off" || !hudMagi) return;
      return apiHooks.register?.(sessionId, pillRef.current, { openTelemetry: () => setOpen(true) });
    }, [sessionId, skin, hudMagi]);

    const updatePosition = React.useCallback(() => {
      const rect = pillRef.current?.getBoundingClientRect();
      if (!rect) return;
      const popW = 388;
      const right = Math.max(12, Math.min(vpW - popW - 12, vpW - rect.right));
      const top = Math.max(40, Math.min(vpH - 160, rect.bottom + 8));
      // 真机（1366×768 / 1024×768）下驾驶舱内容很长，CSS 里的 max-height 是静态的，
      // 这里按实际落点算可用高度，保证面板底部不被视口裁切、内部自行滚动
      const maxH = Math.max(200, vpH - top - 12);
      setPos({ right, top, maxH });
    }, [vpW, vpH]);

    React.useEffect(() => {
      if (!open) return undefined;
      updatePosition();
      const onDown = (e) => {
        if (popRef.current?.contains(e.target) || pillRef.current?.contains(e.target)) return;
        setOpen(false);
      };
      const onKey = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("mousedown", onDown, true);
      window.addEventListener("keydown", onKey, true);
      return () => {
        window.removeEventListener("mousedown", onDown, true);
        window.removeEventListener("keydown", onKey, true);
      };
    }, [open, updatePosition]);

    if (skin === "off" || !hudMagi) return null;

    const ctxMetrics = computeContextMetrics(tel.pressure, tel.breakdown);
    const cacheMetrics = computeCacheMetrics(
      tel.tokenUsage,
      tel.turnTelemetry?.lastTurn,
      tel.turnTelemetry?.activeModel || "",
      tel.customPricing,
    );
    const cycleConsumedCny = getCycleCostCny(tel.ledger, quotaCycle);

    const quotaMetrics = computeQuotaMetrics({
      accountBalance: tel.account,
      budgetLimit: quotaBudget,
      currency: quotaCurrency || "CNY",
      cycle: quotaCycle || "monthly",
      consumedCny: cycleConsumedCny,
    });

    const showSync = telemetryContextMode === "sync";
    const mainVal = !ctxMetrics.known
      ? "--.-"
      : (showSync ? ctxMetrics.syncPct : ctxMetrics.usedPct).toFixed(1);

    const statusLabel =
      ctxMetrics.level === "critical"
        ? (t ? t("magi.critical") : "シンクロ率低下")
        : ctxMetrics.level === "warn"
          ? (t ? t("magi.warn") : "精神汚染 CAUTION")
          : ctxMetrics.level === "ok"
            ? (t ? t("magi.ok") : "MAGI 3/3 可決")
            : (t ? t("magi.standby") : "接続待機");

    const tooltip = ctxMetrics.known
      ? `${statusLabel} · ${ctxMetrics.used.toLocaleString()} / ${ctxMetrics.windowTokens.toLocaleString()} tokens（点击展开 NERV 作战资源遥测面板）`
      : "点击展开 NERV 作战资源遥测面板（上下文 / 缓存命中 / 额度明细）";

    const cores = [
      { id: "M", name: "MELCHIOR-1", on: ctxMetrics.litCores >= 1 },
      { id: "B", name: "BALTHASAR-2", on: ctxMetrics.litCores >= 2 },
      { id: "C", name: "CASPER-3", on: ctxMetrics.litCores >= 3 },
    ];

    const showCacheChip = telemetryShowCache && cacheMetrics.sessionHitPct !== null;
    const showQuotaChip = telemetryShowQuota && quotaMetrics.configured;
    const quotaCompactText =
      quotaMetrics.source === "live"
        ? formatMoney(quotaMetrics.remainingAmount, quotaMetrics.currency)
        : `余${Math.round(quotaMetrics.remainPct)}%`;

    return (
      <>
        <button
          ref={pillRef}
          type="button"
          className={`evsk-magi-pill is-${ctxMetrics.level}${open ? " is-open" : ""}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          title={tooltip}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="evsk-magi-diamonds" aria-hidden="true">
            {cores.map((core) => (
              <i key={core.id} className={core.on ? "is-lit" : undefined} title={core.name} />
            ))}
          </span>
          <span className="evsk-magi-tag">{showSync ? "SYNC" : "MAGI"}</span>
          <span className="evsk-magi-val">
            {mainVal}
            <small>%</small>
          </span>
          {ctxMetrics.level === "warn" || ctxMetrics.level === "critical" ? (
            <span className="evsk-magi-alert">{ctxMetrics.level === "critical" ? "低下" : "汚染"}</span>
          ) : null}

          {showCacheChip ? (
            <>
              <span className="evsk-magi-sep" aria-hidden="true" />
              <span className={`evsk-magi-cache is-hit-${cacheMetrics.level}`}>
                HIT <b>{Math.round(cacheMetrics.sessionHitPct)}%</b>
              </span>
            </>
          ) : null}

          {showQuotaChip ? (
            <>
              <span className="evsk-magi-sep" aria-hidden="true" />
              <span className={`evsk-magi-quota is-q-${quotaMetrics.level}`}>
                {quotaCompactText}
              </span>
            </>
          ) : null}

          <span className="evsk-magi-caret" aria-hidden="true">▾</span>
        </button>

        {open
          ? createPortal(
              <div
                ref={popRef}
                className="evsk-telemetry-pop"
                style={{ right: `${pos.right}px`, top: `${pos.top}px`, maxHeight: `${pos.maxH}px` }}
                role="dialog"
                aria-label="NERV 作战资源遥测面板"
              >
                <TelemetryCockpit key={sessionId} sessionId={sessionId} prefs={prefs} />
              </div>,
              document.body,
            )
          : null}
      </>
    );
  };
}
