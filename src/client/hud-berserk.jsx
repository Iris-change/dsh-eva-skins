// 思考同步率 & 400% 暴走模式联动（挂载 conversation.input.right，桥接 DSH 原生 modelDirectories）
// 读取并写入 DSH 当前会话的模型推理等级（reasoningEffort），当推理档位为 max / xhigh / ultra
// 或用户在胶囊浮窗中手动开启「400% 暴走」时，点亮全局 data-evsk-berserk="on" 高能视觉态。

import React from "react";
import { useStore } from "./store.js";
import { retainSession, updateSessionState } from "./telemetry.js";

const BERSERK_EFFORT = /^(max|maximum|xhigh|ultra)$/i;

const EMPTY_STORE = {
  getSnapshot: () => null,
  subscribe: () => () => {},
};

function findModel(state, current) {
  for (const group of state?.groups ?? []) {
    if (group.id !== current.provider) continue;
    const model = group.models?.find((m) => m.id === current.model);
    if (model) return model;
  }
  return undefined;
}

export function mapEffortToSync(state) {
  const current = state?.current;
  if (!current) return null;
  const reasoning = findModel(state, current)?.reasoning;
  if (!reasoning || !Array.isArray(reasoning.efforts) || reasoning.efforts.length === 0) return null;

  const stops = [];
  if (reasoning.defaultEffort === undefined) {
    stops.push({ effort: undefined, name: "AUTO", auto: true, rate: null, berserk: false });
  }
  for (const lvl of reasoning.efforts) {
    stops.push({ effort: lvl.id, name: lvl.name ?? lvl.id, auto: false, rate: 0, berserk: false });
  }
  const ranked = stops.filter((s) => !s.auto);
  const top = ranked[ranked.length - 1];
  const hasBerserk = ranked.length >= 2 && BERSERK_EFFORT.test(String(top.effort));
  const linear = hasBerserk ? ranked.slice(0, -1) : ranked;
  linear.forEach((s, idx) => {
    s.rate = Math.round(((idx + 1) / Math.max(1, linear.length)) * 1000) / 10;
  });
  if (hasBerserk) {
    top.rate = 400;
    top.berserk = true;
  }

  const effective = current.reasoningEffort ?? reasoning.defaultEffort;
  const idx = Math.max(
    0,
    stops.findIndex((s) => s.effort === effective),
  );
  return {
    provider: current.provider,
    model: current.model,
    stops,
    index: idx,
    active: stops[idx],
    busy: state.status === "selecting",
  };
}

export function makeBerserkEffortWidget(prefs) {
  // 以会话为 key，旧 select Promise 的错误回调不会写入下一会话的徽章。
  return (props) => <EvaBerserkEffort key={props.sessionId} {...props} />;

  function EvaBerserkEffort({ sessionId, available, directory, load, select }) {
    const skin = useStore(prefs.store, (s) => s.skin);
    const enabled = useStore(prefs.store, (s) => s.hudBerserk);
    const manualBerserk = useStore(prefs.store, (s) => s.manualBerserk);
    const [selectError, setSelectError] = React.useState("");

    const store = directory ?? EMPTY_STORE;
    const snap = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);

    React.useEffect(() => {
      if (available && typeof load === "function") load();
    }, [available, load]);

    const scale = available ? mapEffortToSync(snap) : null;
    const effortBerserk = Boolean(scale?.active?.berserk);

    React.useEffect(() => retainSession(sessionId, "effort"), [sessionId]);
    React.useEffect(() => {
      updateSessionState(sessionId, {
        effortBerserk: enabled ? effortBerserk : false,
        effortRate: scale?.active?.rate ?? null,
        effortLabel: scale?.active?.name ?? "",
      });
    }, [sessionId, enabled, effortBerserk, scale?.active?.rate, scale?.active?.name]);

    // 档位/手动开关变化后清掉上一次的失败提示（必须写在任何 early return 之前）
    React.useEffect(() => {
      setSelectError("");
    }, [scale?.active?.effort, manualBerserk, snap?.status]);

    if (skin === "off" || !enabled) return null;
    if (!scale) return null;

    const active = scale.active;
    const isBerserk = Boolean(active.berserk || manualBerserk);

    const submitSelection = (next) => {
      try {
        const pending = select({ provider: scale.provider, model: scale.model, reasoningEffort: next.effort });
        if (pending && typeof pending.then === "function") {
          pending
            .then((r) => {
              if (r && r.ok === false) setSelectError(r.error?.message || "选择失败");
            })
            .catch((e) => setSelectError(String((e && e.message) || e)));
        }
      } catch (e) {
        setSelectError(String((e && e.message) || e));
      }
    };

    const cycleNext = () => {
      if (scale.busy || typeof select !== "function") return;
      // 手动 400% 暴走开着时徽章被钉在「暴走 400%」：先撤销手动开关，读数才会回到真实推理档位
      if (manualBerserk) {
        prefs.set("manualBerserk", false);
        return;
      }
      const next = scale.stops[(scale.index + 1) % scale.stops.length];
      if (!next || next.effort === active.effort) return;
      submitSelection(next);
    };

    return (
      <button
        type="button"
        className={`evsk-effort-badge${isBerserk ? " is-berserk" : active.rate >= 100 ? " is-full" : ""}${selectError ? " is-error" : ""}`}
        disabled={scale.busy}
        onClick={cycleNext}
        title={
          selectError
            ? `切换失败：${selectError}`
            : manualBerserk
              ? "手动 400% 暴走中（点击取消，回到思考同步率档位）"
              : `思考同步率 · ${active.name}（点击循环切换推理档位；最高档触发 400% 暴走）`
        }
      >
        <span className="evsk-effort-tag">{selectError ? "ERR" : isBerserk ? "暴走" : "SYNC"}</span>
        <span className="evsk-effort-num">
          {selectError ? "--" : isBerserk ? "400%" : active.auto ? "AUTO" : `${active.rate.toFixed(0)}%`}
        </span>
      </button>
    );
  }
}
