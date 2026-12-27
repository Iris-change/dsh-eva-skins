import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compileClient } from "./load-client.mjs";

const load = compileClient(`
  export { makeCapsuleSwitcher } from "./client/capsule.jsx";
  export { makeBerserkEffortWidget } from "./client/hud-berserk.jsx";
`);

// 模拟宿主挂载 ref 后执行 layout effect，再渲染 portal。无需真实账户、网络或定时器。
function fixture(card = {}, manualBerserk = true) {
  let index;
  const hooks = [], layouts = [];
  const React = {
    useMemo: fn => fn(),
    useCallback: fn => fn,
    useEffect() {},
    useLayoutEffect: fn => layouts.push(fn),
    useSyncExternalStore: (_, read) => read(),
    useRef(value) {
      const k = index++;
      return hooks[k] ??= { current: value };
    },
    useState(value) {
      const k = index++;
      if (!(k in hooks)) hooks[k] = value;
      return [hooks[k], next => { hooks[k] = typeof next === "function" ? next(hooks[k]) : next; }];
    },
    createElement(type, props, ...children) {
      if (typeof type === "function") return type(props);
      if (props?.className?.includes("evsk-capsule ") && props.ref) {
        props.ref.current = { closest: selector => selector === "[data-composer-card]" ? card : null };
      }
      return { type, ...props, children };
    },
  };
  const api = load({ React, window: { innerWidth: 960, innerHeight: 640 }, document: { body: {} } });
  const state = { skin: "asuka", manualBerserk, hudBerserk: true };
  const prefs = { store: { get: () => state } };
  const capsule = api.makeCapsuleSwitcher(prefs);
  const effort = api.makeBerserkEffortWidget(prefs);
  const model = { id: "m", reasoning: { efforts: [{ id: "low" }, { id: "max" }] } };
  const directory = { getSnapshot: () => ({
    current: { provider: "p", model: "m", reasoningEffort: "max" },
    groups: [{ id: "p", models: [model] }],
  }) };
  function render(skin) {
    state.skin = skin;
    index = 0;
    const left = capsule({ sessionId: "s" });
    const right = effort({ sessionId: "s", available: true, directory });
    for (const effect of layouts.splice(0)) effect();
    return { left, right };
  }
  render("asuka");
  return render;
}

function find(node, cls) {
  if (node?.className?.split(" ").includes(cls)) return node;
  for (const child of node?.children ?? []) {
    const match = find(child, cls);
    if (match) return match;
  }
}

test("切换四套机体同步装甲与钢印，原胶囊和暴走 400% 仍可操作", () => {
  const render = fixture();
  for (const [skin, id] of Object.entries({ asuka: "02", rei: "00", shinji: "01", mari: "08" })) {
    const { left, right } = render(skin);
    const frame = find(left, "evsk-cmp-frame");
    assert.equal(find(frame, "evsk-cmp-rail").children[0].children[0], "◆ MAGI");
    for (const part of ["armor", "stamp"]) {
      const badge = find(frame, "evsk-cmp-" + part);
      assert.equal(badge.children[1].children[0], id);
      assert.equal(badge.type, "button");
      assert.equal(typeof badge.onClick, "function");
    }
    assert.equal(find(left, "evsk-capsule-txt").children[0], "UNIT-" + id + " · 400%");
    assert.equal(typeof find(left, "evsk-capsule").onClick, "function");
    assert.equal(find(right, "evsk-effort-tag").children[0], "暴走");
    assert.equal(find(right, "evsk-effort-num").children[0], "400%");
    assert.equal(typeof right.onClick, "function");
  }
  const off = render("off");
  assert.equal(find(off.left, "evsk-cmp-frame"), undefined);
  assert.equal(find(off.left, "evsk-capsule")["data-on"], "false");
  assert.equal(off.right, null);
  assert.ok(find(render("rei").left, "evsk-cmp-frame"));
});

test("编号只打开所属卡片的驾驶员面板，不触发宿主工作区选择，缺少卡片时不挂装甲", () => {
  const first = fixture(), second = fixture();
  const chip = first("mari").left;
  let stopped = false;
  find(chip, "evsk-cmp-stamp").onClick({ stopPropagation() { stopped = true; } });
  assert.equal(stopped, true);
  assert.ok(find(first("mari").left, "evsk-pod-units"));
  assert.equal(find(second("mari").left, "evsk-pod"), undefined);
  const detached = fixture(null)("asuka");
  assert.equal(find(detached.left, "evsk-cmp-frame"), undefined);
  assert.ok(find(detached.left, "evsk-capsule"));
});

const css = readFileSync(new URL("../src/client/ui.css", import.meta.url), "utf8");

test("切换胶囊单独使用圆角描边，不受宿主全局斜切角影响", () => {
  const chip = css.match(/html\[data-evsk-skin\] \.evsk-capsule\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(chip, /corner-shape:\s*round;/);
  assert.match(chip, /border-radius:\s*3px;/);
});

test("驾驶员面板四个快捷按钮给单行文案留出空间，包括暴走开关两态", () => {
  for (const manual of [false, true]) {
    const render = fixture({}, manual);
    find(render("asuka").left, "evsk-capsule").onClick();
    const row = find(render("asuka").left, "evsk-pod-actions-4");
    assert.equal(row.children.length, 4);
    assert.equal(row.children[0].children[0], manual ? "⚡ 暴走中" : "⚡ 400%暴走");
    assert.ok(row.children.every(button => button.className.split(" ").includes("evsk-pod-act")));
  }
  const action = css.match(/\.evsk-pod-act\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(action, /white-space:\s*nowrap;/);
  assert.match(action, /padding-inline:\s*2px;/);
});

test("按卡片宽度收窄装甲和钢印，保留滚动区、浮层和宿主按钮状态", () => {
  const section = css.slice(css.indexOf("16. 对话框"));
  assert.match(section, /container: evsk-input \/ inline-size/);
  assert.match(section, /:not\(\[data-composer-overlay\], \.evsk-cmp-frame, \[data-input-scroll\] ~ \*\)/);
  assert.match(section, /@container evsk-input \(max-width: 410px\)[\s\S]*--cmp-armor: 44px/);
  assert.match(section, /:not\(\[data-sending\]\)::after\s*\{\s*content: attr\(aria-label\)/);
  assert.doesNotMatch(section, /\[data-composer-(?:input|placeholder)\]/);
  assert.doesNotMatch(section, /\.evsk-(?:capsule|effort-badge)[^{]*\{[^}]*display:\s*none/);
});
