// 纯 JS 轻量响应式 Store（零 React 依赖，供 Node 单测与浏览器端共用）

export function createStore(initial) {
  let state = { ...initial };
  const listeners = new Set();

  return {
    get: () => state,
    set(patch) {
      const next = typeof patch === "function" ? patch(state) : { ...state, ...patch };
      let changed = false;
      for (const k of Object.keys(next)) {
        if (next[k] !== state[k]) {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      state = next;
      for (const fn of listeners) {
        try {
          fn(state);
        } catch (err) {
          console.warn("[dsh-eva-skins] store listener error", err);
        }
      }
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
