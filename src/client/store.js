// 轻量响应式 Store（与 React useSyncExternalStore 兼容，零外部状态库依赖）
import React from "react";
import { createStore } from "../shared/store-core.js";
import { liveSessions, readSession } from "./telemetry.js";

export { createStore };

export function useStore(store, selector = (s) => s) {
  return React.useSyncExternalStore(
    store.subscribe,
    () => selector(store.get()),
    () => selector(store.get()),
  );
}

// 字段级订阅：pick 返回字段数组，逐项 Object.is 比较；值没变就复用上次的数组快照，
// 让组件只在它真正读的字段变化时才重渲染（代替整店 useStore(prefs.store)）。
export function useStorePick(store, pick) {
  const cache = React.useRef(null);
  const read = () => {
    const next = pick(store.get());
    const prev = cache.current;
    if (prev && prev.length === next.length && prev.every((v, i) => Object.is(v, next[i]))) {
      return prev;
    }
    cache.current = next;
    return next;
  };
  return React.useSyncExternalStore(store.subscribe, read, read);
}

// 运行时跨组件事件状态（播放开机动画、外部模型推理档位暴走信号、会话运行态）
export const runtime = createStore({
  cinemaPlaying: false,
  cinemaRequestSeq: 0,
  cinemaRequestMode: null, // null = 遵循设置，或强制 "full" / "fast"
  mainSessionId: "",
  effortBerserk: false,
  effortRate: null, // null | number (0..100 or 400)
  effortLabel: "",
  sessionRunning: false,
});

// rc.4 的主顶栏在 conversation.content 外，胶囊则同时存在于 main 和 embedded。
export function createMainControls() {
  const slots = new Set();
  let unsubscribe;
  const sync = ({ mainSessionId }) => {
    const { sessionRunning, effortBerserk, effortRate, effortLabel } = readSession(mainSessionId);
    runtime.set({ mainSessionId, sessionRunning, effortBerserk, effortRate, effortLabel });
  };
  const refresh = () => {
    const mainSessionId = [...slots].at(-1)?.sessionId ?? "";
    liveSessions.set({ mainSessionId });
    if (!slots.size) {
      unsubscribe?.();
      unsubscribe = null;
    }
  };
  const action = (key) => [...slots].reverse().find(
    (slot) => slot.sessionId === liveSessions.get().mainSessionId && slot[key],
  )?.[key];
  return {
    register(sessionId, element, actions) {
      const variant = element?.closest("[data-conversation-variant]")?.dataset.conversationVariant;
      if (!sessionId || !element || (actions.openPicker ? variant !== "main" : variant === "embedded")) return;
      const slot = { sessionId, ...actions };
      slots.add(slot);
      unsubscribe ??= liveSessions.subscribe(sync);
      refresh();
      return () => {
        slots.delete(slot);
        refresh();
      };
    },
    openPicker: (tab) => action("openPicker")?.(tab),
    openTelemetry: () => (action("openTelemetry") ?? action("openPicker"))?.("telemetry"),
  };
}

export function requestReplayCinema(forcedMode = null) {
  runtime.set((s) => ({
    ...s,
    cinemaRequestSeq: s.cinemaRequestSeq + 1,
    cinemaRequestMode: forcedMode,
  }));
}
