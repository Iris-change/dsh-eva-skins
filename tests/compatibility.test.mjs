import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const manifest = JSON.parse(await readFile(join(root, "package.json"), "utf8"));

test("manifest targets the current DSH client contract", () => {
  assert.equal(manifest.version, "2.1.7");
  assert.equal(manifest.engines?.dsh, ">=0.2.0-rc.1 <0.3.0-0 || >=0.3.0-rc.4 <0.4.0-0");
  assert.equal(manifest.peerDependencies?.react, "^18.2.0 || ^19.3.1");
  assert.equal(manifest.peerDependencies?.["react-dom"], "^18.2.0 || ^19.3.1");
  assert.deepEqual(manifest.dsh?.client?.inject, ["@deepseek-ai/dsh-client-ui-theme"]);
  assert.equal(manifest.dsh?.client?.platform, "web");
});

test("bundle patch declares the expected plugin row", async () => {
  const patch = await readFile(join(root, "cordis.patch.yml"), "utf8");
  assert.match(patch, /id:\s*dsh-eva-skins/);
  assert.match(patch, /name:\s*['"]dsh-eva-skins['"]/);
});

test("published package keeps all runtime resources in files", () => {
  for (const entry of ["lib", "client", "cordis.patch.yml", "README.md", "CHANGELOG.md", "LICENSE", "NOTICE.md", "tests"]) {
    assert.ok(manifest.files.includes(entry), `missing package file entry: ${entry}`);
  }
});

test("public skin API and light-theme selector include current fixes", async () => {
  const source = await readFile(join(root, "client", "client.js"), "utf8");
  assert.match(source, /id === "mari"/);
  assert.match(source, /var SKIN_IDS = \["off", "asuka", "rei", "shinji", "mari"\]/);
  assert.match(source, /body:where\(:not\(\[data-ds-dark-theme\]\)\)/);
  assert.match(source, /seam\.remove\(\)/);
  assert.match(source, /var replayTimer = 0/);
  assert.match(source, /closeSkinMenu\(\)/);
});

test("replay hotkey leaves Ctrl+Alt+B to the DSH host and uses Ctrl+Alt+J", async () => {
  const source = await readFile(join(root, "client", "client.js"), "utf8");
  assert.match(source, /e\.ctrlKey && e\.altKey && \(e\.key === "j" \|\| e\.key === "J"\)/);
  assert.doesNotMatch(source, /e\.key === "b" \|\| e\.key === "B"/);
});

test("classic update badge only offers same-major (2.x) updates", async () => {
  const source = await readFile(join(root, "client", "client.js"), "utf8");
  assert.match(source, /hasUpdate: !!latest && sameMajor\(latest, self\) && cmpVer\(latest, self\) > 0/);
  const body = source.match(/function sameMajor\(a, b\) \{[\s\S]*?\n    \}/)[0];
  const sameMajor = new Function(`${body}; return sameMajor;`)();
  assert.equal(sameMajor("3.0.1", "2.1.7"), false);
  assert.equal(sameMajor("2.1.8", "2.1.7"), true);
});

test("Host registers the four intro mounts and version route", async () => {
  const { apply } = await import("../lib/index.js");
  const routes = [];
  const ctx = {
    webServer: {
      register(route) {
        routes.push(route);
        return () => {};
      },
    },
    effect(fn) {
      return fn();
    },
  };

  apply(ctx);
  assert.ok(routes.every((route) => route.auth === "required"));
  assert.deepEqual(routes.map((route) => `${route.kind}:${route.path}`), [
    "prefix:/unit02-intro",
    "prefix:/rei-intro",
    "prefix:/shinji-intro",
    "prefix:/mari-intro",
    "exact:/eva-skins-version",
  ]);

  const intro = routes[0];
  const response = await intro.resource(new Request("http://localhost/unit02-intro/intro.html"));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "text/html; charset=utf-8");
  assert.match(await response.text(), /<html/i);

  const missing = await intro.resource(new Request("http://localhost/unit02-intro/missing.html"));
  assert.equal(missing.status, 404);

  const version = await routes.at(-1).resource(new Request("http://localhost/eva-skins-version"));
  assert.deepEqual(await version.json(), { version: "2.1.7" });
});
