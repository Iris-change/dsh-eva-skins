import test from "node:test";
import assert from "node:assert/strict";
import { compileClient } from "./load-client.mjs";

const load = compileClient(`
  export * from "./client/telemetry.js";
  export { useSessionTelemetry, useTelemetryCollector } from "./client/telemetry-panel.jsx";
  export { createMainControls, runtime } from "./client/store.js";
  export { makeBerserkEffortWidget } from "./client/hud-berserk.jsx";
`);

function fixture() {
  const cleanups = [];
  const React = {
    useMemo: (fn) => fn(),
    useEffect(fn) { const off = fn(); if (off) cleanups.push(off); },
    useSyncExternalStore: (_, read) => read(),
    useDeferredValue: (value) => value,
    useState: (value) => [value, () => {}],
    createElement: (type, props) => typeof type === "function" ? type(props) : props,
  };
  const api = load({ React });
  const controls = api.createMainControls();
  function mount(fn) {
    fn();
    const callbacks = cleanups.splice(0);
    return () => callbacks.forEach((off) => off());
  }
  function collect(sessionId, used, running, model = sessionId) {
    const tokenUsage = { totalTokens: used, uncachedInputTokens: used, routes: [{ model }] };
    const projections = { contextPressure: { projectedTokens: used, contextWindow: 100 }, tokenUsage };
    return mount(() => api.useTelemetryCollector({
      sessionId, useSession: pick => pick({ sessionId, running }),
      useProjection: key => projections[key],
      useChat: pick => pick({ nodes: [{ kind: "turn-tail", data: { turn: 1, tokenUsage } }] }),
    }));
  }
  function effort(sessionId, reasoningEffort) {
    const prefs = { store: { get: () => ({ skin: "asuka", hudBerserk: true }) } };
    const widget = api.makeBerserkEffortWidget(prefs);
    const model = { id: "m", reasoning: { efforts: [{ id: "low" }, { id: "max" }] } };
    const directory = { getSnapshot: () => ({
      current: { provider: "p", model: "m", reasoningEffort },
      groups: [{ id: "p", models: [model] }],
    }) };
    return mount(() => widget({ sessionId, available: true, directory }));
  }
  return { ...api, React, controls, collect, effort };
}

const chip = variant => ({ closest: () => ({ dataset: { conversationVariant: variant } }) });
const main = chip("main");
const embedded = chip("embedded");
const header = { closest: () => null };

test("主会话和嵌入会话交错更新，读取和导出只包含所属会话的实时数据", () => {
  const f = fixture();
  f.controls.register("A", main, { openPicker() {} });
  f.collect("A", 30, true);
  const a = f.readSession("A");
  f.collect("B", 80, false);
  assert.equal(f.readSession("A"), a);
  assert.equal(f.getTelemetrySnapshot().turnTelemetry.activeModel, "A");
  assert.equal(f.useSessionTelemetry("B").turnTelemetry.lastTurn.totalTokens, 80);
  assert.equal(f.getTelemetrySnapshot().sessionRunning, true);
  assert.equal(f.useSessionTelemetry("B").sessionRunning, false);
  f.React.useDeferredValue = () => a;
  assert.equal(f.useSessionTelemetry("B").pressure.projectedTokens, 80);
  assert.equal(f.useSessionTelemetry("").tokenUsage, undefined);
  const b = JSON.parse(f.exportTelemetrySnapshotJson({}, "B"));
  assert.equal(b.sessionId, "B");
  assert.equal(b.context.usedPct, 80);
  assert.equal(b.sessionUsage.totalTokens, 80);
  assert.equal(JSON.parse(f.exportTelemetrySnapshotJson({})).sessionId, "A");
});

test("同会话重复采集及重挂不重复记账，空路由不沿用其他会话模型", () => {
  const f = fixture();
  const off = f.collect("A", 30, true);
  const other = f.collect("A", 30, true);
  off();
  assert.equal(f.readSession("A").sessionId, "A");
  other();
  assert.equal(f.readSession("A").sessionId, "");
  f.collect("A", 30, false);
  f.collect("B", 80, true, "");
  f.collect("A", 35, false);
  const a = f.getTelemetrySnapshot("A");
  const b = f.getTelemetrySnapshot("B");
  assert.equal(a.ledger, b.ledger);
  assert.equal(a.account, b.account);
  assert.equal(a.customPricing, b.customPricing);
  assert.equal(b.ledger.sessions.B.model, "default");
  const { dayKey, monthKey } = f.getLocalBucketKeys();
  assert.equal(a.ledger.days[dayKey].uncached, 115);
  assert.equal(b.ledger.months[monthKey].uncached, 115);
});

test("清零保留多会话水位，重载和重挂不回填历史消耗，只计新增差额", () => {
  const db = new Map();
  const window = { localStorage: { getItem: k => db.get(k), setItem: (k, v) => db.set(k, v) } };
  let api = load({ window });
  const emit = (sessionId, n) => api.updateSessionTelemetry({
    sessionId, tokenUsage: { uncachedInputTokens: n, cacheReadTokens: 12, cacheWriteTokens: 23, outputTokens: 34 },
  });
  emit("A", 1000);
  emit("B", 2500);
  const before = api.getTelemetrySnapshot("A");
  assert.ok(api.getCycleCostCny(before.ledger, "daily") > 0);
  api.resetUsageLedger();
  assert.equal(api.getTelemetrySnapshot("A").tokenUsage, before.tokenUsage);
  api = load({ window });
  emit("A", 1000);
  emit("B", 2500);
  const cleared = api.getTelemetrySnapshot().ledger;
  assert.equal(cleared.sessions.A.costCny, 0);
  assert.equal(api.getCycleCostCny(cleared, "daily"), 0);
  assert.equal(api.getCycleCostCny(cleared, "monthly"), 0);
  assert.equal(Object.keys(cleared.days).length, 0);
  emit("A", 1010);
  emit("A", 1010);
  emit("C", 7);
  const ledger = api.getTelemetrySnapshot().ledger;
  for (const bucket of [...Object.values(ledger.days), ...Object.values(ledger.months)]) {
    assert.equal(bucket.uncached, 17);
    assert.equal(bucket.cacheRead, 12);
    assert.equal(bucket.cacheWrite, 23);
    assert.equal(bucket.output, 34);
  }
  assert.ok(api.getCycleCostCny(ledger, "monthly") > 0);
});

test("侧栏 max 不触发主视觉，主会话切换后按新会话投影运行和档位", () => {
  const f = fixture();
  f.collect("A", 30, false);
  f.collect("B", 80, true);
  const offA = f.controls.register("A", main, { openPicker() {} });
  f.effort("A", "low");
  f.effort("B", "max");
  assert.equal(f.readSession("B").effortRate, 400);
  assert.equal(f.runtime.get().effortBerserk, false);
  assert.equal(f.runtime.get().sessionRunning, false);
  const offB = f.controls.register("B", main, { openPicker() {} });
  offA();
  assert.equal(f.runtime.get().effortBerserk, true);
  assert.equal(f.runtime.get().effortLabel, "max");
  assert.equal(f.runtime.get().sessionRunning, true);
  offB();
  assert.equal(f.runtime.get().effortBerserk, false);
  assert.equal(f.getTelemetrySnapshot().sessionId, "");
});

test("侧栏和已替换的实例不能窃取或注销主入口，顶栏缺席时打开主胶囊遥测", () => {
  const { controls } = fixture();
  const calls = [];
  const old = controls.register("A", main, { openPicker: () => calls.push("old") });
  const latest = controls.register("A", main, { openPicker: tab => calls.push(tab) });
  const magi = controls.register("A", header, { openTelemetry: () => calls.push("magi") });
  const side = controls.register("B", embedded, { openPicker: () => calls.push("side") });
  controls.openPicker("units");
  old();
  side?.();
  controls.openTelemetry();
  magi();
  controls.openTelemetry();
  latest();
  controls.openPicker("tune");
  assert.deepEqual(calls, ["units", "magi", "telemetry"]);
});

test("最后一个档位徽章卸载即撤销自动暴走，同会话遥测仍保留", () => {
  const f = fixture();
  f.controls.register("A", main, { openPicker() {} });
  f.collect("A", 35, true);
  const stop = f.effort("A", "max");
  const duplicate = f.effort("A", "max");
  stop();
  assert.equal(f.runtime.get().effortBerserk, true);
  duplicate();
  assert.equal(f.runtime.get().effortBerserk, false);
  assert.equal(f.runtime.get().effortRate, null);
  assert.equal(f.getTelemetrySnapshot().tokenUsage.totalTokens, 35);
});

test("50 次挂载和卸载释放实时快照，账本水位保留", () => {
  const f = fixture();
  for (let i = 1; i <= 50; i++) {
    const id = String(i);
    const close = f.collect(id, i, false);
    const stop = f.effort(id, "low");
    close();
    stop();
  }
  assert.equal(f.liveSessions.get().byId.size, 0);
  assert.equal(Object.keys(f.telemetryStore.get().ledger.sessions).length, 50);
});
