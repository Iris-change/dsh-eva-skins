import test from "node:test";
import assert from "node:assert/strict";
import {
  UNITS,
  CLASSIC_LCL_PALETTE,
  LCL_ORANGE_PREF_KEYS,
  isClassicLclEnabled,
  resolveLclPalette,
} from "../src/shared/units.js";
import { DEFAULTS, sanitizePrefs } from "../src/client/prefs.js";
import { Config } from "../lib/index.js";
import { drawAct2LclOverlay } from "../src/cinema/hud2d.js";
import { compileClient } from "./load-client.mjs";

const loadUi = compileClient(`
  export { makeCapsuleSwitcher } from "./client/capsule.jsx";
  export { createPrefs } from "./client/prefs.js";
`);

test("LCL 橙色注入默认仅二号机生效，零/初/八号机默认保持各自机体色", () => {
  assert.equal(DEFAULTS.lclOrangeRei, false);
  assert.equal(DEFAULTS.lclOrangeShinji, false);
  assert.equal(DEFAULTS.lclOrangeMari, false);

  assert.equal(isClassicLclEnabled("asuka", DEFAULTS), true);
  assert.equal(isClassicLclEnabled("rei", DEFAULTS), false);
  assert.equal(isClassicLclEnabled("shinji", DEFAULTS), false);
  assert.equal(isClassicLclEnabled("mari", DEFAULTS), false);
  assert.equal(isClassicLclEnabled("off", DEFAULTS), false);

  const cfgDefaults = Config({});
  assert.equal(cfgDefaults.lclOrangeRei.get(), false);
  assert.equal(cfgDefaults.lclOrangeShinji.get(), false);
  assert.equal(cfgDefaults.lclOrangeMari.get(), false);
  assert.equal(Config({ lclOrangeRei: true }).lclOrangeRei.get(), true);
});

test("按角色独立开启橙色注入互不影响，非布尔值被消毒回默认值", () => {
  const onlyRei = sanitizePrefs({ lclOrangeRei: true, lclOrangeShinji: "yes", lclOrangeMari: 1 });
  assert.equal(onlyRei.lclOrangeRei, true);
  assert.equal(onlyRei.lclOrangeShinji, false);
  assert.equal(onlyRei.lclOrangeMari, false);
  assert.equal(isClassicLclEnabled("rei", onlyRei), true);
  assert.equal(isClassicLclEnabled("shinji", onlyRei), false);
  assert.equal(isClassicLclEnabled("mari", onlyRei), false);
  assert.equal(isClassicLclEnabled("asuka", onlyRei), true);

  const allOn = sanitizePrefs({ lclOrangeRei: true, lclOrangeShinji: true, lclOrangeMari: true });
  for (const unitKey of Object.keys(LCL_ORANGE_PREF_KEYS)) {
    assert.equal(isClassicLclEnabled(unitKey, allOn), true);
  }
});

test("resolveLclPalette 仅覆盖 LCL 液面色阶，保留各机体自身主题色", () => {
  for (const key of ["rei", "shinji", "mari"]) {
    const unit = UNITS[key];
    const nativePal = resolveLclPalette(unit, false);
    assert.equal(nativePal, unit.palette);

    const orangePal = resolveLclPalette(unit, true);
    assert.equal(orangePal.lclTop, CLASSIC_LCL_PALETTE.lclTop);
    assert.equal(orangePal.lclMid, CLASSIC_LCL_PALETTE.lclMid);
    assert.equal(orangePal.lclDeep, CLASSIC_LCL_PALETTE.lclDeep);
    assert.equal(orangePal.lclJuice, CLASSIC_LCL_PALETTE.lclJuice);
    // 机体专属色阶保持不变
    assert.equal(orangePal.bg, unit.palette.bg);
    assert.equal(orangePal.accent, unit.palette.accent);
    assert.equal(orangePal.marking, unit.palette.marking);
    assert.equal(orangePal.greenHot, unit.palette.greenHot);
  }
});

test("drawAct2LclOverlay 开启橙色注入后绘制经典 LCL 橙色渐变与水线", () => {
  const captureColors = (unit, lclOrange) => {
    const stops = [];
    const strokes = [];
    const grad = () => ({ addColorStop: (_p, col) => stops.push(col) });
    let curStroke = "";
    const ctx = {
      globalAlpha: 1,
      lineWidth: 1,
      lineCap: "butt",
      fillStyle: "",
      get strokeStyle() { return curStroke; },
      set strokeStyle(v) { curStroke = v; if (typeof v === "string") strokes.push(v); },
      save() {},
      restore() {},
      beginPath() {},
      closePath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      fill() {},
      stroke() {},
      createLinearGradient: grad,
      createRadialGradient: grad,
    };
    drawAct2LclOverlay(ctx, 1280, 720, 0.55, 1, 1.2, unit, lclOrange);
    return { stops, strokes };
  };

  const reiNative = captureColors(UNITS.rei, false);
  assert.ok(reiNative.stops.includes(UNITS.rei.palette.lclMid));
  assert.ok(reiNative.strokes.includes(UNITS.rei.palette.lclTop));
  assert.ok(!reiNative.stops.includes(CLASSIC_LCL_PALETTE.lclMid));

  const reiOrange = captureColors(UNITS.rei, true);
  assert.ok(reiOrange.stops.includes(CLASSIC_LCL_PALETTE.lclMid));
  assert.ok(reiOrange.stops.includes(CLASSIC_LCL_PALETTE.lclDeep));
  assert.ok(reiOrange.strokes.includes(CLASSIC_LCL_PALETTE.lclTop));
  assert.ok(!reiOrange.stops.includes(UNITS.rei.palette.lclMid));

  const shinjiOrange = captureColors(UNITS.shinji, true);
  assert.ok(shinjiOrange.stops.includes(CLASSIC_LCL_PALETTE.lclMid));
  assert.ok(!shinjiOrange.stops.includes(UNITS.shinji.palette.lclMid));

  const mariOrange = captureColors(UNITS.mari, true);
  assert.ok(mariOrange.stops.includes(CLASSIC_LCL_PALETTE.lclMid));
  assert.ok(!mariOrange.stops.includes(UNITS.mari.palette.lclMid));
});

test("胶囊「战术微调」按角色切换与「全员」快捷切换正确写入 prefs", () => {
  let index;
  const hooks = [];
  const React = {
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn,
    useEffect() {},
    useLayoutEffect() {},
    useSyncExternalStore: (_, read) => read(),
    useRef(v) { const k = index++; return (hooks[k] ??= { current: v }); },
    useState(v) {
      const k = index++;
      if (!(k in hooks)) hooks[k] = v;
      return [hooks[k], (next) => { hooks[k] = typeof next === "function" ? next(hooks[k]) : next; }];
    },
    createElement(type, props, ...children) {
      if (typeof type === "function") return type({ ...props, children });
      return { type, ...props, children: children.flat() };
    },
  };
  const { makeCapsuleSwitcher } = loadUi({
    React,
    window: { innerWidth: 960, innerHeight: 640 },
    document: { body: {} },
  });
  const state = { ...DEFAULTS, skin: "rei" };
  const prefs = {
    store: { get: () => state, subscribe: () => () => {} },
    get: () => state,
    set: (k, v) => { state[k] = v; return Promise.resolve(true); },
    flush: () => {},
  };
  const Capsule = makeCapsuleSwitcher(prefs);
  const render = () => { index = 0; return Capsule({ sessionId: "s" }); };
  const findAll = (node, pred, out = []) => {
    if (!node || typeof node !== "object") return out;
    if (pred(node)) out.push(node);
    for (const c of node.children ?? []) findAll(c, pred, out);
    return out;
  };
  // 打开胶囊并切到「战术微调」
  findAll(render(), (n) => n.className?.split(" ").includes("evsk-capsule"))[0].onClick();
  const tuneTab = findAll(render(), (n) => n.className?.includes("evsk-pod-tab") && n.children?.[0] === "战术微调")[0];
  tuneTab.onClick();

  const pills = () => findAll(render(), (n) => n.className?.includes("evsk-pod-pill-lcl"));
  assert.deepEqual(pills().map((b) => b.children[0]), ["全员", "00", "01", "08"]);
  assert.deepEqual(pills().map((b) => b["aria-pressed"]), [false, false, false, false]);

  // 单独点亮 00 零号机
  pills()[1].onClick();
  assert.equal(state.lclOrangeRei, true);
  assert.equal(state.lclOrangeShinji, false);
  assert.equal(state.lclOrangeMari, false);
  assert.deepEqual(pills().map((b) => b["aria-pressed"]), [false, true, false, false]);

  // 点「全员」全开
  pills()[0].onClick();
  assert.equal(state.lclOrangeRei, true);
  assert.equal(state.lclOrangeShinji, true);
  assert.equal(state.lclOrangeMari, true);
  assert.deepEqual(pills().map((b) => b["aria-pressed"]), [true, true, true, true]);

  // 再点「全员」全关
  pills()[0].onClick();
  assert.equal(state.lclOrangeRei, false);
  assert.equal(state.lclOrangeShinji, false);
  assert.equal(state.lclOrangeMari, false);
  assert.deepEqual(pills().map((b) => b["aria-pressed"]), [false, false, false, false]);
});

test("「全员」批量写宿主期间，中间快照不会把未落盘字段回滚造成逐个点亮或熄灭", async () => {
  const hostValue = { ...DEFAULTS };
  const listeners = new Set();
  const writes = [];
  const form = {
    getSnapshot: () => ({ status: "ready", value: { ...hostValue }, writable: true }),
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    async set(field, value) {
      writes.push([field, value]);
      await new Promise((r) => setTimeout(r, 10));
      hostValue[field] = value;
      // 模拟 DSH 宿主每写完一个字段就立刻推送中间配置快照
      for (const fn of listeners) fn();
      return true;
    },
  };
  const { createPrefs } = loadUi({
    localStorage: { getItem: () => null, setItem() {} },
    sessionStorage: { getItem: () => null, setItem() {} },
    setTimeout,
    clearTimeout,
    console,
  });
  const prefs = createPrefs({
    configForms: { get: () => form },
    effect: (fn) => fn(),
  });

  const observed = [];
  prefs.subscribe((s) => observed.push([s.lclOrangeRei, s.lclOrangeShinji, s.lclOrangeMari]));

  // 全员开启：从点击瞬间到全部 IPC 完成，绝不能出现 [true, false, false] 或 [true, true, false]
  await prefs.setMany({ lclOrangeRei: true, lclOrangeShinji: true, lclOrangeMari: true });
  await new Promise((r) => setTimeout(r, 80));
  assert.ok(observed.length >= 1);
  for (const triple of observed) {
    assert.deepEqual(triple, [true, true, true], `出现逐个点亮中间态: ${JSON.stringify(triple)}`);
  }
  assert.equal(writes.length, 3);
  assert.deepEqual([hostValue.lclOrangeRei, hostValue.lclOrangeShinji, hostValue.lclOrangeMari], [true, true, true]);

  // 全员关闭：同样绝不能出现 [false, true, true] 或 [false, false, true]
  observed.length = 0;
  await prefs.setMany({ lclOrangeRei: false, lclOrangeShinji: false, lclOrangeMari: false });
  await new Promise((r) => setTimeout(r, 80));
  for (const triple of observed) {
    assert.deepEqual(triple, [false, false, false], `出现逐个熄灭中间态: ${JSON.stringify(triple)}`);
  }
  assert.deepEqual([hostValue.lclOrangeRei, hostValue.lclOrangeShinji, hostValue.lclOrangeMari], [false, false, false]);
});
