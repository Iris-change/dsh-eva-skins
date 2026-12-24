import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { transformSync } from "esbuild";
import { compileClient } from "./load-client.mjs";

const load = compileClient(`
  export { apply } from "./client/index.js";
  export { runtime } from "./client/store.js";
  export { makeBatteryWidget } from "./client/hud-battery.jsx";
  export { zh, en } from "./client/locale.js";
`);

test("电池仅在运行且可见时计时，重新显示沿用本轮起点", () => {
  let now = 1000, state = now, cleanup, deps;
  const ref = { current: null };
  const timers = new Set();
  const React = {
    useSyncExternalStore: (_, read) => read(),
    useRef: () => ref,
    useState: () => [state, v => { state = v; }],
    useEffect(fn, next) {
      if (deps && next.every((v, i) => deps[i] === v)) return;
      cleanup?.();
      deps = next;
      cleanup = fn();
    },
    createElement: (_, props) => props,
  };
  const api = load({
    React, Date: { now: () => now },
    setInterval(fn, ms) { assert.equal(ms, 60); timers.add(fn); return fn; },
    clearInterval(fn) { timers.delete(fn); },
  });
  const prefs = { skin: "asuka", hudBattery: true };
  const render = api.makeBatteryWidget({ store: { get: () => prefs } });
  const draw = (running = true, sessionId = "A") => render({ sessionId, useSession: pick => pick({ running }) });
  draw(false);
  assert.equal(timers.size, 0);
  draw();
  assert.equal(timers.size, 1);
  prefs.hudBattery = false;
  assert.equal(draw(), null);
  assert.equal(timers.size, 0);
  now += 7000;
  prefs.hudBattery = true;
  draw();
  assert.match(draw().title, /00:07/);
  prefs.skin = "off";
  assert.equal(draw(), null);
  assert.equal(timers.size, 0);
  prefs.skin = "rei";
  draw(true, "B");
  assert.match(draw(true, "B").title, /00:00/);
  assert.equal(timers.size, 1);
  draw(false, "B");
  assert.equal(timers.size, 0);
});

test("宿主 Ctrl+Alt+B 不被截获，J 重播一次，关闭皮肤或卸载后放行", () => {
  const window = new EventTarget();
  const api = load({ window });
  const cleanups = [];
  api.apply({
    inject() {},
    effect(fn, label) {
      if (label === "dsh-eva-skins: hotkeys") cleanups.push(fn());
    },
  });
  function press(key, extra = {}) {
    const e = Object.assign(new Event("keydown", { cancelable: true }), { ctrlKey: true, altKey: true, key, ...extra });
    window.dispatchEvent(e);
    return e.defaultPrevented;
  }
  assert.equal(press("b", { code: "KeyB" }), false);
  assert.equal(press("j", { repeat: true }), false);
  assert.equal(press("j", { shiftKey: true }), false);
  assert.equal(press("j", { code: "KeyJ" }), true);
  assert.equal(api.runtime.get().cinemaRequestSeq, 1);
  assert.equal(press("u"), true);
  assert.equal(press("j"), false);
  press("u");
  cleanups.forEach(fn => fn());
  assert.equal(press("j"), false);
  assert.equal(api.runtime.get().cinemaRequestSeq, 1);
});

const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("标题行容器查询收紧两种 HUD，保留告警、计时和八格电池", () => {
  const css = source("src/client/ui.css");
  assert.equal(transformSync(css, { loader: "css" }).warnings.length, 0);
  const section = css.slice(css.indexOf("@container (max-width: 620px)"), css.indexOf("@media (max-width: 1280px)"));
  assert.match(section, /\.evsk-battery-mode-short\s*\{\s*display: inline/);
  assert.match(section, /@container \(max-width: 460px\)[\s\S]*\.evsk-magi-cache,[\s\S]*\.evsk-magi-quota,[^{]*\{\s*display: none/);
  assert.match(section, /@container \(max-width: 400px\)[\s\S]*\.evsk-battery-cells i\s*\{\s*width: 3px/);
  assert.doesNotMatch(section, /evsk-battery-clock|evsk-magi-alert|evsk-magi-val/);
});

test("确认卡中英文文案、胶囊与实际自动确认时间一致", () => {
  const { zh, en } = load();
  const seconds = source("src/client/cinemaHost.jsx").match(/autoConfirmSec: ([\d.]+)/)[1];
  assert.equal(seconds, "1.2");
  for (const label of [zh["settings.autoConfirm"], en["settings.autoConfirm"], en["settings.autoConfirm.desc"]]) {
    assert.ok(label.includes(seconds));
  }
  assert.ok(source("src/client/capsule.jsx").includes(seconds + "s 自动确认"));
});
