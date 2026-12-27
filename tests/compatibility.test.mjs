import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { getEventListeners } from "node:events";
import { compileClient } from "./load-client.mjs";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const manifest = JSON.parse(await readFile(join(root, "package.json"), "utf8"));

test("manifest targets DSH 0.3/0.4 and matches the lockfile", async () => {
  const lock = JSON.parse(await readFile(join(root, "package-lock.json"), "utf8"));
  assert.equal(lock.version, manifest.version);
  for (const key of ["version", "engines", "dependencies", "peerDependencies", "peerDependenciesMeta"]) {
    assert.deepEqual(lock.packages[""][key], manifest[key]);
  }
  assert.equal(manifest.engines.dsh, "^0.3.0-rc.3 || ^0.4.0-rc.1");
  assert.equal(manifest.dependencies["@deepseek-ai/schemastery"], "^3.18.5");
  for (const name of ["react", "react-dom"]) {
    assert.equal(manifest.peerDependencies[name], "^19.3.1");
    assert.equal(manifest.peerDependenciesMeta[name].optional, true);
    assert.ok(!manifest.dependencies[name]);
  }
  assert.deepEqual(manifest.dsh.client.inject, ["locale", "ui-theme", "ui-settings", "ui-layout",
    "ui-sidebar", "ui-conversation"].map(id => "@deepseek-ai/dsh-client-" + id));
  assert.equal(manifest.dsh?.client?.platform, "web");
});

test("bundle patch declares the expected plugin row", async () => {
  assert.equal(manifest.dsh.bundle.patch, "./cordis.patch.yml");
  const patch = await readFile(join(root, "cordis.patch.yml"), "utf8");
  assert.match(patch, /id:\s*dsh-eva-skins/);
  assert.match(patch, /name:\s*['"]dsh-eva-skins['"]/);
});

test("published package keeps the host, client and lazy chunk in the runtime allowlist", async () => {
  assert.deepEqual([...manifest.files].sort(),
    ["CHANGELOG.md", "LICENSE", "NOTICE.md", "README.md", "assets", "cordis.patch.yml", "lib"]);
  assert.equal(manifest.main, "./lib/index.js");
  assert.equal(manifest.exports["./client"].default, "./lib/client.js");
  for (const entry of [manifest.main, manifest.exports["./client"].default, "lib/client.cinema.js"]) {
    assert.ok((await readFile(join(root, entry))).length > 0);
  }
});

test("legacy skin API switches all four palettes on a light host and unload leaves no overlay or pending theme", async () => {
  const load = compileClient('export { apply } from "./client/index.js"');
  const window = new EventTarget();
  const attrs = new Map(), vars = new Map(), nodes = new Set(), frames = new Set(), timers = new Set();
  const document = {
    documentElement: {
      style: {
        setProperty: (k, v) => vars.set(k, v), getPropertyValue: k => vars.get(k),
        removeProperty: k => vars.delete(k),
      },
      setAttribute: (k, v) => attrs.set(k, v), getAttribute: k => attrs.get(k),
      hasAttribute: k => attrs.has(k), removeAttribute: k => attrs.delete(k),
    },
    createElement: () => ({
      dataset: {}, style: {}, setAttribute() {}, append() {}, classList: { add() {}, remove() {} },
      get isConnected() { return nodes.has(this); }, remove() { nodes.delete(this); },
    }),
    head: { appendChild: node => nodes.add(node) },
    body: { append: (...layers) => layers.forEach(node => nodes.add(node)) },
  };
  const client = load({
    window, document, clearTimeout, queueMicrotask,
    requestAnimationFrame(fn) { frames.add(fn); return fn; },
    cancelAnimationFrame: fn => frames.delete(fn),
    setInterval(fn) { timers.add(fn); return fn; }, clearInterval: fn => timers.delete(fn),
  });
  const cleanups = [], themes = new Map();
  let preference = "light", themeChange;
  client.apply({
    effect(fn) { const cleanup = fn(); if (cleanup) cleanups.push(cleanup); },
    on(event, fn) { if (event === "theme/change") themeChange = fn; },
    configForms: { get: id => id === "ui-theme" ? { getSnapshot: () => ({ value: { preference: "light" } }) } : null },
    theme: {
      getTheme: () => ({ preference }),
      register(theme) { themes.set(theme.id, theme); return () => themes.delete(theme.id); },
      setTheme(id) { preference = id; },
    },
  });
  const api = window.unit02Skin;
  assert.equal(api, window.dshEvaSkins);
  assert.deepEqual([...api.skins()], ["off", "asuka", "rei", "shinji", "mari"]);
  assert.equal(await api.setSkin("unknown"), false);
  for (const id of ["asuka", "rei", "shinji", "mari", "off", "mari"]) {
    await api.setSkin(id);
    for (const fn of [...frames]) { frames.delete(fn); fn(); }
    assert.equal(api.getSkin(), id);
    if (id === "off") {
      assert.equal(preference, "light");
      assert.equal(attrs.size, 0);
      assert.equal(vars.size, 0);
      continue;
    }
    assert.equal(attrs.get("data-evsk-skin"), id);
    assert.equal(preference, "eva-skins-" + id);
    assert.equal(themes.get(preference).colorScheme, "dark");
    assert.equal(vars.get("--evsk-bg"), api.units.find(unit => unit.key === id).palette.bg);
  }
  assert.ok([...nodes].some(node => node.className?.includes("evsk-seam")));
  themeChange();
  for (const cleanup of cleanups.reverse()) cleanup();
  await Promise.resolve();
  assert.equal(preference, "light");
  assert.equal(window.unit02Skin, undefined);
  assert.equal(window.dshEvaSkins, undefined);
  assert.equal(getEventListeners(window, "keydown").length, 0);
  for (const collection of [nodes, themes, attrs, vars, frames, timers]) assert.equal(collection.size, 0);
});

test("Host requires authentication for unified assets and the version route", async () => {
  const { apply } = await import("../lib/index.js");
  const routes = [];
  const ctx = {
    inject([name], fn) {
      if (name === "webServer") fn(this);
    },
    get(name) {
      assert.equal(name, "webServer");
      return { register: route => routes.push(route) };
    },
    effect(fn) {
      return fn();
    },
  };

  apply(ctx);
  assert.ok(routes.every((route) => route.auth === "required"));
  assert.deepEqual(routes.map((route) => `${route.kind}:${route.path}`), [
    "prefix:/eva-skins-assets",
    "exact:/eva-skins-version",
  ]);

  const assets = routes[0];
  const response = await assets.resource(new Request("http://localhost/eva-skins-assets/audio/timeline.json"));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^application\/json/);
  assert.deepEqual(await response.json(), JSON.parse(await readFile(join(root, "assets/audio/timeline.json"), "utf8")));

  const missing = await assets.resource(new Request("http://localhost/eva-skins-assets/missing.json"));
  assert.equal(missing.status, 404);

  const version = await routes.at(-1).resource(new Request("http://localhost/eva-skins-version"));
  assert.deepEqual(await version.json(), { version: manifest.version });
});
