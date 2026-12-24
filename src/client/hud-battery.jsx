// 活动限界 / 内部电源电量仪表（挂载 conversation.session.header.utilities）
// 待机态显示 EXTERNAL · UMBILICAL（满格外部脐带电缆）；
// AI 思考/生成回合时自动切换为 INTERNAL 内部电源分段电池 + DSEG7 实时运行计时（读取真实回合起始时间戳）

import React from "react";
import { useStore } from "./store.js";
import { batterySegments, extractTurnStartTime, formatActivityClock } from "./running-adapter.js";

export function makeBatteryWidget(prefs) {
  return function EvaBatteryGauge({ t, sessionId, useSession, useChat }) {
    const skin = useStore(prefs.store, (s) => s.skin);
    const enabled = useStore(prefs.store, (s) => s.hudBattery);
    const running = useSession ? useSession((s) => s?.running === true) : false;
    const turnStart = useChat ? useChat(extractTurnStartTime) : undefined;

    const [nowMs, setNowMs] = React.useState(() => Date.now());
    const fallbackStartRef = React.useRef(null);
    const visible = skin !== "off" && enabled;

    React.useEffect(() => {
      if (!running) {
        fallbackStartRef.current = null;
        return undefined;
      }
      if (!fallbackStartRef.current || fallbackStartRef.current.sessionId !== sessionId) {
        fallbackStartRef.current = { sessionId, time: Date.now() };
      }
      if (!visible) return undefined;
      setNowMs(Date.now());
      const id = setInterval(() => setNowMs(Date.now()), 60);
      return () => clearInterval(id);
    }, [sessionId, running, visible]);

    if (!visible) return null;

    const fallback = fallbackStartRef.current;
    const effectiveStart = turnStart ?? (fallback?.sessionId === sessionId ? fallback?.time : undefined);
    const elapsedMs = running && effectiveStart ? Math.max(0, nowMs - effectiveStart) : 0;
    const clock = formatActivityClock(elapsedMs);
    const segs = running ? batterySegments(clock.totalSec, 300, 8) : { lit: 8, level: "external" };

    const title = running
      ? `${t ? t("battery.internal") : "内部電源 · 活動限界"} (${clock.main}:${clock.cs})`
      : t
        ? t("battery.external")
        : "EXTERNAL · UMBILICAL";

    return (
      <div
        className={`evsk-battery is-${running ? `internal is-${segs.level}` : "external"}`}
        role="status"
        title={title}
        aria-label={title}
      >
        <span className="evsk-battery-mode">
          <span className="evsk-battery-mode-full">{running ? "内部電源" : "EXTERNAL"}</span>
          <span className="evsk-battery-mode-short" aria-hidden="true">
            {running ? "内部" : "EXT"}
          </span>
        </span>
        <span className="evsk-battery-cells" aria-hidden="true">
          {Array.from({ length: 8 }, (_, idx) => (
            <i key={idx} className={idx < segs.lit ? "is-on" : undefined} />
          ))}
        </span>
        {running ? (
          <span className="evsk-battery-clock">
            {clock.main}
            <small>:{clock.cs}</small>
          </span>
        ) : (
          <span className="evsk-battery-umb">UMBILICAL</span>
        )}
      </div>
    );
  };
}
