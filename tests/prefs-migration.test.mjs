import test from "node:test";
import assert from "node:assert/strict";
import { compileClient } from "./load-client.mjs";

const load = compileClient(`export { createPrefs } from "./client/prefs.js";`);

function storage(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    map,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => void map.set(k, String(v)),
    removeItem: (k) => void map.delete(k),
  };
}

function hostForm(value) {
  const writes = [];
  let listener = null;
  return {
    writes,
    getSnapshot: () => ({ status: "ready", value: { ...value }, writable: true }),
    subscribe(fn) { listener = fn; return () => { listener = null; }; },
    async set(field, v) { writes.push([field, v]); value[field] = v; listener?.(); return true; },
  };
}

function setup(seed, hostValue) {
  const localStorage = storage(seed);
  const { createPrefs } = load({ localStorage, sessionStorage: storage(), setTimeout, clearTimeout, console });
  const form = hostValue ? hostForm(hostValue) : null;
  const ctx = { configForms: { get: () => form }, effect: (fn) => fn() };
  return { prefs: createPrefs(ctx), form, localStorage };
}

const tick = () => new Promise((r) => setTimeout(r, 20));
const v3 = (skin) => JSON.stringify({ skin, bootMode: "fast" });

test("3.x → 2.1.7 改机体 → 3.x：以经典版旧键为准并回写宿主配置", async () => {
  const { prefs, form, localStorage } = setup(
    { "dsh-eva-skins:prefs-v3": v3("asuka"), "unit02-skin-set": "rei", "unit02-skin": "on" },
    { skin: "asuka", bootMode: "fast" },
  );
  assert.equal(prefs.get().skin, "rei");
  assert.equal(prefs.get().bootMode, "fast");
  await tick();
  assert.deepEqual(form.writes, [["skin", "rei"]]);
  assert.equal(JSON.parse(localStorage.getItem("dsh-eva-skins:prefs-v3")).skin, "rei");
  assert.equal(prefs.get().skin, "rei");
});

test("经典版关闭皮肤后升级：保持关闭", async () => {
  const { prefs, form } = setup(
    { "dsh-eva-skins:prefs-v3": v3("shinji"), "unit02-skin-set": "off", "unit02-skin": "off" },
    { skin: "shinji" },
  );
  await tick();
  assert.equal(prefs.get().skin, "off");
  assert.deepEqual(form.writes, [["skin", "off"]]);
});

test("旧键与 3.x 缓存一致时不改写宿主配置，宿主值优先", async () => {
  const { prefs, form } = setup(
    { "dsh-eva-skins:prefs-v3": v3("mari"), "unit02-skin-set": "mari", "unit02-skin": "on" },
    { skin: "shinji" },
  );
  await tick();
  assert.equal(prefs.get().skin, "shinji");
  assert.deepEqual(form.writes, []);
});

test("2.x 首次升级（无 v3 缓存）：迁移旧键机体并写入宿主", async () => {
  const { prefs, form } = setup({ "unit02-skin-set": "shinji", "unit02-skin": "on" }, { skin: "asuka" });
  await tick();
  assert.equal(prefs.get().skin, "shinji");
  assert.deepEqual(form.writes, [["skin", "shinji"]]);
});

test("全新 3.x 用户：没有旧键时不写宿主", async () => {
  const { prefs, form } = setup({}, { skin: "rei" });
  await tick();
  assert.equal(prefs.get().skin, "rei");
  assert.deepEqual(form.writes, []);
});

test("3.x 切换机体同步维护经典版旧键，便于降级后保持选择", async () => {
  const { prefs, localStorage } = setup({}, null);
  await prefs.set("skin", "mari");
  assert.equal(localStorage.getItem("unit02-skin-set"), "mari");
  assert.equal(localStorage.getItem("unit02-skin"), "on");
  await prefs.set("skin", "off");
  assert.equal(localStorage.getItem("unit02-skin-set"), "off");
  assert.equal(localStorage.getItem("unit02-skin"), "off");
});

test("无宿主配置时也以旧键为准并刷新缓存", () => {
  const { prefs, localStorage } = setup(
    { "dsh-eva-skins:prefs-v3": v3("asuka"), "unit02-skin-set": "rei" },
    null,
  );
  assert.equal(prefs.get().skin, "rei");
  assert.equal(JSON.parse(localStorage.getItem("dsh-eva-skins:prefs-v3")).skin, "rei");
});
