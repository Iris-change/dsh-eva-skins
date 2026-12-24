import test from "node:test";
import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { compileClient } from "./load-client.mjs";

const load = compileClient('export { mountCinema } from "./cinema/index.js"');

function staticCard(t) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const window = new EventTarget();
  let removed = 0;
  const root = Object.assign(new EventTarget(), {
    classList: { add() {} }, style: { setProperty() {} }, setAttribute() {},
    remove() { removed++; },
  });
  const { mountCinema } = load({
    document: { head: { querySelector: () => ({}) }, createElement: () => root },
    matchMedia: () => ({ matches: true }), window, setTimeout, clearTimeout, cancelAnimationFrame() {},
  });
  const calls = [];
  const card = mountCinema({ appendChild() {} }, {
    onDone: () => calls.push("done"), onSkip: () => calls.push("skip"),
  });
  assert.equal(getEventListeners(window, "keydown").length, 1);
  return { card, root, window, check(expected) {
    assert.deepEqual(calls, expected);
    t.mock.timers.tick(3000);
    card.dispose();
    assert.equal(removed, 1);
    assert.deepEqual(calls, expected);
    assert.equal(getEventListeners(window, "keydown").length, 0);
  } };
}

test("减弱动效：自动退出只清理静态卡", (t) => {
  const { check } = staticCard(t);
  t.mock.timers.tick(1850);
  t.mock.timers.tick(240);
  check(["done"]);
});

for (const key of ["click", "Escape", "Enter", " "]) {
  test(`减弱动效：${key} 跳过与重复退出只完成一次`, (t) => {
    const { root, window, card, check } = staticCard(t);
    if (key === "click") root.dispatchEvent(new Event("click"));
    else window.dispatchEvent(Object.assign(new Event("keydown"), { key }));
    t.mock.timers.tick(240);
    card.skip();
    check(["skip"]);
  });
}

test("减弱动效：离场期间卸载取消延迟回调", (t) => {
  const { card, check } = staticCard(t);
  card.skip();
  card.dispose();
  check([]);
});
