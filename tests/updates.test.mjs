import test from "node:test";
import assert from "node:assert/strict";
import { compileClient } from "./load-client.mjs";

const load = compileClient('export { checkUpdate, updates } from "./client/updates.js"');
const local = "/eva-skins-version";
const registry = "https://registry.npmjs.org/dsh-eva-skins/latest";
const releases = "https://github.com/Iris-change/dsh-eva-skins/releases";
const api = "https://api.github.com/repos/Iris-change/dsh-eva-skins/releases/latest";

function fixture({ now = Date.now, storage = new Map() } = {}) {
  const responses = {
    [local]: { version: "3.0.1" },
    [registry]: { version: "3.0.3" },
    [api]: { tag_name: "v3.0.4", draft: false, prerelease: false },
  };
  const calls = [];
  const client = load({
    AbortSignal,
    Date: { now },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (k, v) => storage.set(k, v),
      removeItem: key => storage.delete(key),
    },
    async fetch(url) {
      calls.push(url);
      const body = responses[url];
      if (body instanceof Error) throw body;
      return { ok: !!body, json: async () => body };
    },
  });
  return { ...client, responses, calls, storage };
}

test("GitHub 先发 3.0.4：链接到对应发布页，不复制 npm 3.0.3 或尚未上架的版本", async () => {
  const { checkUpdate, updates, responses } = fixture();
  for (const self of ["3.0.1", "3.0.3"]) {
    responses[local].version = self;
    const info = await checkUpdate();
    assert.equal(info.self, self);
    assert.equal(info.latest, "3.0.4");
    assert.equal(info.hasUpdate, true);
    assert.equal(info.releaseUrl, `${releases}/tag/v3.0.4`);
    assert.equal(info.command, null);
    assert.equal(updates.get().info, info);
  }
});

test("两个来源同版或 npm 领先：命令使用 npm 确切版本，不将旧的 ZIP 标成最新版", async () => {
  const { checkUpdate, responses } = fixture();
  responses[registry].version = "3.0.4";
  const equal = await checkUpdate();
  assert.equal(equal.command, "dsh plugin --profile desktop add dsh-eva-skins@3.0.4");
  assert.equal(equal.releaseUrl, `${releases}/tag/v3.0.4`);
  responses[registry].version = "3.0.10";
  const ahead = await checkUpdate(true);
  assert.equal(ahead.command, "dsh plugin --profile desktop add dsh-eva-skins@3.0.10");
  assert.equal(ahead.releaseUrl, releases);
});

test("本地已是新版本、版本路由失败或无版本号时不提示降级", async () => {
  const { checkUpdate, responses, calls } = fixture();
  for (const version of ["3.0.4", "3.1.0"]) {
    responses[local] = { version };
    const info = await checkUpdate();
    assert.equal(info.hasUpdate, false);
    assert.equal(info.command, null);
  }
  calls.length = 0;
  for (const body of [null, {}, { version: "0.0.0" }]) {
    responses[local] = body;
    assert.equal(await checkUpdate(), null);
  }
  assert.deepEqual(calls, [local, local, local]);
});

test("首次查询单个来源失败时使用另一边；npm 离线时不复用旧的复制命令", async () => {
  const github = fixture();
  github.responses[registry] = new Error("offline");
  assert.equal((await github.checkUpdate()).releaseUrl, `${releases}/tag/v3.0.4`);
  const npm = fixture();
  npm.responses[api] = null;
  assert.equal((await npm.checkUpdate()).command, "dsh plugin --profile desktop add dsh-eva-skins@3.0.3");
  npm.responses[registry] = null;
  assert.equal(await npm.checkUpdate(true), null);
  assert.equal(npm.updates.get().info, null);
});

test("强刷时 GitHub 失联不退回旧 npm 命令，也不延长已知发布页的六小时有效期", async () => {
  let time = Date.now();
  const now = () => time;
  const { checkUpdate, responses, storage } = fixture({ now });
  assert.equal((await checkUpdate()).latest, "3.0.4");
  time += 6 * 60 * 60 * 1000 - 1000;
  responses[api] = new Error("timeout");
  const info = await checkUpdate(true);
  assert.equal(info.releaseUrl, `${releases}/tag/v3.0.4`);
  assert.equal(info.command, null);
  const next = fixture({ now, storage });
  next.responses[api] = null;
  assert.equal((await next.checkUpdate()).latest, "3.0.4");
  assert.deepEqual(next.calls, [local]);
  time += 1000;
  assert.equal((await next.checkUpdate()).latest, "3.0.3");
  assert.deepEqual(next.calls, [local, local, registry, api]);
});

test("GitHub 响应缺少有效版本时保留已确认的发布页，收到有效版本后以新响应为准", async () => {
  const { checkUpdate, responses } = fixture();
  assert.equal((await checkUpdate()).latest, "3.0.4");
  for (const body of [{}, { tag_name: "invalid" }]) {
    responses[api] = body;
    const info = await checkUpdate(true);
    assert.equal(info.releaseUrl, `${releases}/tag/v3.0.4`);
    assert.equal(info.command, null);
  }
  responses[api] = { tag_name: "v3.0.3" };
  assert.match((await checkUpdate(true)).command, /@3\.0\.3$/);
});

test("部分或全部断网后五分钟内不重复请求外网，强刷仍可重试", async () => {
  for (const allOffline of [false, true]) {
    let time = Date.now();
    const { checkUpdate, calls, responses } = fixture({ now: () => time });
    responses[api] = null;
    if (allOffline) responses[registry] = null;
    await checkUpdate();
    await checkUpdate();
    assert.deepEqual(calls, [local, registry, api, local]);
    time += 5 * 60 * 1000;
    responses[api] = { tag_name: "v3.0.4" };
    assert.equal((await checkUpdate()).latest, "3.0.4");
    responses[registry] = { version: "3.0.5" };
    assert.equal((await checkUpdate(true)).latest, "3.0.5");
  }
});

test("存储不可用时仍能跨会话复用结果，并在 npm 恢复后更新命令", async () => {
  const denied = () => { throw new Error("storage disabled"); };
  const { checkUpdate, responses, calls } = fixture({ storage: { get: denied, set: denied } });
  responses[registry] = null;
  assert.equal((await checkUpdate()).latest, "3.0.4");
  responses[api] = null;
  responses[registry] = { version: "3.0.3" };
  assert.equal((await checkUpdate()).latest, "3.0.4");
  assert.deepEqual(calls, [local, registry, api, local]);
  assert.equal((await checkUpdate(true)).command, null);
  responses[registry].version = "3.0.4";
  assert.match((await checkUpdate(true)).command, /@3\.0\.4$/);
});

test("存储写满时当前页复用内存结果，重新打开后不再读到旧的 npm 命令", async () => {
  const { checkUpdate, responses, calls, storage } = fixture();
  responses[api].tag_name = "v3.0.3";
  assert.match((await checkUpdate()).command, /@3\.0\.3$/);

  storage.set = () => { throw new DOMException("quota", "QuotaExceededError"); };
  responses[api].tag_name = "v3.0.4";
  assert.equal((await checkUpdate(true)).command, null);
  calls.length = 0;
  assert.equal((await checkUpdate()).latest, "3.0.4");
  assert.deepEqual(calls, [local]);

  const reopened = fixture({ storage });
  const info = await reopened.checkUpdate();
  assert.equal(info.command, null);
  assert.equal(info.latest, "3.0.4");
  assert.deepEqual(reopened.calls, [local, registry, api]);
});

test("无法确认本地版本或已换版本时，移除上一版本在胶囊中的操作", async () => {
  for (const body of [null, { version: "3.0.5" }]) {
    const { checkUpdate, updates, responses } = fixture();
    responses[registry].version = "3.0.4";
    assert.ok((await checkUpdate()).command);
    responses[local] = body;
    responses[registry] = responses[api] = null;
    assert.equal(await checkUpdate(), null);
    assert.equal(updates.get().info, null);
  }
});

test("强制刷新发现 GitHub 新版但 npm 暂不可用：下一会话不会回到旧的 npm 命令", async () => {
  const { checkUpdate, responses } = fixture();
  responses[api].tag_name = "v3.0.3";
  assert.match((await checkUpdate()).command, /@3\.0\.3$/);
  responses[api].tag_name = "v3.0.4";
  responses[registry] = null;
  assert.equal((await checkUpdate(true)).latest, "3.0.4");
  const next = await checkUpdate();
  assert.equal(next.latest, "3.0.4");
  assert.equal(next.command, null);
});

test("过滤草稿、预发布和非法版本，不采用响应中提供的任意链接或命令", async () => {
  const { checkUpdate, responses } = fixture();
  responses[registry] = { version: "3.0.6 extra" };
  for (const data of [{ draft: true }, { prerelease: true }, { tag_name: "v4.0.0-rc.1" },
    { tag_name: "v4.0.0/path" }, { tag_name: "v4.01.0" }, { tag_name: 4 }]) {
    responses[api] = { tag_name: "v4.0.0", ...data };
    assert.equal(await checkUpdate(true), null);
  }
  responses[api] = { tag_name: "v3.0.5", html_url: "https://example.org" };
  const info = await checkUpdate(true);
  assert.equal(info.releaseUrl, `${releases}/tag/v3.0.5`);
  assert.equal(info.command, null);
});

test("多会话合并检查；缓存过期、损坏、强制刷新时重新检查，结果同步到胶囊", async () => {
  const { checkUpdate, updates, calls, storage, responses } = fixture();
  await Promise.all([checkUpdate(), checkUpdate()]);
  assert.deepEqual(calls, [local, registry, api]);
  const [key, raw] = [...storage][0];
  const cached = JSON.parse(raw);
  storage.set(key, JSON.stringify({ ...cached, command: "ignored", releaseUrl: "ignored" }));
  responses[registry].version = "3.0.4";
  assert.equal((await checkUpdate()).command, null);
  assert.equal(calls.length, 4);
  await Promise.all([checkUpdate(), checkUpdate(true)]);
  assert.match(updates.get().info.command, /@3\.0\.4$/);
  for (const bad of ["{", JSON.stringify({ ...cached, at: Date.now() - 6 * 60 * 60 * 1000 }),
    JSON.stringify({ ...cached, npm: "3.0.5 extra" })]) {
    storage.set(key, bad);
    calls.length = 0;
    assert.match((await checkUpdate()).command, /@3\.0\.4$/);
    assert.deepEqual(calls, [local, registry, api]);
  }
});
