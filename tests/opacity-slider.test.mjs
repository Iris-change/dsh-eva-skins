import test from "node:test";
import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { compileClient } from "./load-client.mjs";
import { createStore } from "../src/shared/store-core.js";

const load = compileClient(`
  export { OpacitySliderRow } from "./client/opacity-slider.jsx";
  export { installThemeEngine } from "./client/theme.js";
  export { createPrefs } from "./client/prefs.js";
`);

function style() {
  return {
    transition: "opacity 1s",
    getPropertyValue(name) { return this[name] ?? ""; },
    setProperty(name, value) { this[name] = value; },
    removeProperty(name) { delete this[name]; },
  };
}

function slider(fieldKey, skin = "asuka") {
  const window = new EventTarget();
  const root = { style: style(), getAttribute() {}, setAttribute() {}, hasAttribute() {} };
  const layer = { style: style() };
  const cleanup = [], frames = new Map(), writes = [];
  let seq = 0, flushes = 0;
  const { OpacitySliderRow, installThemeEngine, createPrefs } = load({
    window, document: {
      documentElement: root, querySelector: () => layer,
      createElement: () => ({ dataset: {} }), head: { appendChild() {} },
    },
    requestAnimationFrame(fn) { frames.set(++seq, fn); return seq; },
    cancelAnimationFrame(id) { frames.delete(id); },
    setInterval() {}, clearTimeout,
    React: {
      useRef: (current) => ({ current }), useState: (v) => [v, () => {}],
      useEffect(fn) { const off = fn(); if (off) cleanup.push(off); },
      createElement: (type, props, ...children) => type === "input" ? props : children.at(-1),
    },
  });
  const prefs = createPrefs({});
  prefs.set("skin", skin);
  installThemeEngine({ effect: (fn) => fn() }, prefs, createStore({}));
  frames.clear(); // 忽略首次机体注册，仅保留实际的 prefs → 根变量订阅
  const input = OpacitySliderRow({
    prefs: {
      ...prefs,
      set(k, v) { writes.push([k, v]); return prefs.set(k, v); },
      flush() { flushes++; },
    },
    fieldKey, storeValue: prefs.get()[fieldKey], min: 0, max: 100,
  });
  return {
    input, prefs, window, root: root.style, layer: layer.style,
    change: (value) => input.onChange({ target: { value } }),
    paint() {
      assert.equal(frames.size, 1);
      const [id, fn] = frames.entries().next().value;
      frames.delete(id);
      fn();
    },
    unmount: () => cleanup.forEach((fn) => fn()),
    check(expected) {
      assert.equal(frames.size, 0);
      assert.deepEqual(writes, expected);
      assert.equal(flushes, expected.length);
      assert.equal(layer.style.transition, "opacity 1s");
      assert.equal(layer.style.getPropertyValue("opacity"), "");
      assert.deepEqual(Object.keys(layer.style).filter(k => k.startsWith("--evsk-")), []);
      for (const name of ["pointerup", "pointercancel"]) assert.equal(getEventListeners(window, name).length, 0);
    },
  };
}

test("蓝图：预览合帧，松手后开关和重置由根变量接管", async () => {
  const s = slider("blueprintOpacity");
  s.input.onPointerDown();
  s.change(30);
  s.change(60);
  s.paint();
  assert.equal(s.layer["--evsk-blueprint-op"], "0.6");
  assert.equal(s.root["--evsk-blueprint-op"], "0.55");
  s.window.dispatchEvent(new Event("pointerup"));
  s.input.onBlur();
  assert.equal(s.root["--evsk-blueprint-op"], "0.6");
  await s.prefs.set("hudBlueprint", false);
  assert.equal(s.root["--evsk-blueprint-op"], "0");
  await s.prefs.set("hudBlueprint", true);
  assert.equal(s.root["--evsk-blueprint-op"], "0.6");
  await s.prefs.resetVisuals();
  assert.equal(s.root["--evsk-blueprint-op"], "0.55");
  s.check([["blueprintOpacity", 60]]);
});

test("初号机：键盘预览保留 CSS 倍率，失焦只提交一次", () => {
  const s = slider("lineartOpacity", "shinji");
  s.input.onKeyDown();
  s.change(25);
  s.paint();
  assert.equal(s.layer["--evsk-lineart-op"], "0.25");
  assert.equal(s.layer.getPropertyValue("opacity"), "");
  s.input.onBlur();
  s.input.onKeyUp();
  assert.equal(s.root["--evsk-lineart-op"], "0.25");
  s.check([["lineartOpacity", 25]]);
});

test("取消拖动提交最新值，卸载撤销预览并清除监听和待执行帧", () => {
  const s = slider("scanlineOpacity");
  s.input.onPointerDown();
  s.change(42);
  s.window.dispatchEvent(new Event("pointercancel"));
  s.check([["scanlineOpacity", 42]]);
  s.input.onPointerDown();
  s.change(73);
  s.paint();
  s.change(80);
  s.unmount();
  s.window.dispatchEvent(new Event("pointerup"));
  s.check([["scanlineOpacity", 42]]);
});

test("连续拖动 100 次不积累 pointercancel 监听，未绘制的帧也会取消", () => {
  const s = slider("blueprintOpacity");
  const expected = [];
  for (let value = 1; value <= 100; value++) {
    s.input.onPointerDown();
    s.change(value);
    s.input.onPointerUp();
    expected.push(["blueprintOpacity", value]);
  }
  s.check(expected);
});
