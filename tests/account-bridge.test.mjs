import test from "node:test";
import assert from "node:assert/strict";
import { compileClient } from "./load-client.mjs";

const load = compileClient(`
  export { installAccountBridge } from "./client/account-bridge.js";
  export { telemetryStore, triggerAccountRefresh } from "./client/telemetry.js";
  export { runtime } from "./client/store.js";
`);

function bridge() {
  const { installAccountBridge, telemetryStore, triggerAccountRefresh, runtime } = load({ React: {} });
  const events = new Map(), cleanup = [], requests = [];
  const signedIn = { view: { status: "credential-stored" } };
  let state = signedIn, grant, revoke;
  installAccountBridge({
    inject: (_, start) => start({
      effect: (fn) => cleanup.push(fn()),
      on(name, fn) { events.set(name, fn); return () => events.delete(name); },
      accountUi: { getSnapshot: () => state, clientMetadata: () => ({}) },
      remoteAccess: { whenAccess(_, fn) { grant = fn; revoke = fn(); } },
      remote: { account: { getBalance() {
        const request = Promise.withResolvers();
        requests.push(request);
        return request.promise;
      } } },
    }),
  });
  return {
    requests, runtime, refresh: triggerAccountRefresh,
    account: () => telemetryStore.get().account,
    change(reset, login = true) {
      state = login ? signedIn : { view: undefined };
      events.get("account-ui/change")(state, reset);
    },
    finishTurn() { runtime.set({ sessionRunning: true }); runtime.set({ sessionRunning: false }); },
    revoke: () => revoke(),
    grant: () => { revoke = grant(); },
    dispose() { cleanup.reverse().forEach((fn) => fn()); revoke(); },
  };
}

function ready(balance) {
  return { ok: true, value: { status: "ready", value: [{ balance }], bonusWallets: [{ balance: 1 }] } };
}

test("退出后，旧余额响应不能恢复 LIVE QUOTA", async () => {
  const b = bridge();
  const old = b.refresh();
  b.change(true, false);
  b.requests[0].resolve(ready(100));
  await old;
  assert.equal(b.account().status, "signed-out");
  assert.equal(b.account().wallets.length, 0);
  assert.equal(b.account().refreshing, false);
});

for (const late of ["success", "error"]) {
  test(`切号立即清空钱包，旧请求迟到不影响新账户（${late}）`, async () => {
    const b = bridge();
    b.requests[0].resolve(ready(100));
    await b.refresh();
    const old = b.refresh();
    b.change(true);
    assert.equal(b.account().wallets.length, 0);
    assert.equal(b.account().bonusWallets.length, 0);
    assert.equal(b.account().updatedAt, 0);
    assert.equal(b.account().status, "loading");
    assert.equal(b.requests.length, 3);
    b.requests[2].resolve(ready(20));
    await b.refresh();
    const current = b.account();
    assert.equal(current.wallets[0].balance, 20);
    if (late === "success") b.requests[1].resolve(ready(101));
    else b.requests[1].reject(new Error("late"));
    await old;
    assert.equal(b.account(), current);
  });
}

test("旧请求先返回时不清除新账户的刷新状态和请求", async () => {
  const b = bridge();
  const old = b.refresh();
  b.change(true);
  b.requests[0].resolve(ready(100));
  await old;
  assert.equal(b.account().refreshing, true);
  const current = b.refresh();
  assert.equal(b.requests.length, 2);
  b.requests[1].resolve(ready(20));
  await current;
  assert.equal(b.account().wallets[0].balance, 20);
});

test("同账户刷新合并，普通通知保留余额，回合结束仍节流", async () => {
  const b = bridge();
  const pending = [b.refresh(), b.refresh()];
  assert.equal(b.requests.length, 1);
  b.requests[0].resolve(ready(100));
  await Promise.all(pending);
  b.finishTurn();
  assert.equal(b.requests.length, 1);
  b.change(false);
  assert.equal(b.account().wallets[0].balance, 100);
  b.requests[1].resolve(ready(99));
  await b.refresh();
  assert.equal(b.account().wallets[0].balance, 99);
});

test("切换主会话不能伪造回合结束，同会话运行结束仍触发刷新", async () => {
  const b = bridge();
  const init = b.refresh();
  b.requests[0].reject(new Error("offline"));
  await init; // 初始请求失败，未进入成功刷新后的节流窗口
  b.runtime.set({ mainSessionId: "A", sessionRunning: true });
  b.runtime.set({ mainSessionId: "B", sessionRunning: false });
  assert.equal(b.requests.length, 1);
  b.finishTurn();
  assert.equal(b.requests.length, 2);
  b.requests[1].resolve(ready(50));
  await b.refresh();
  assert.equal(b.account().wallets[0].balance, 50);
});

test("权限撤销和卸载均使请求失效，重新授权后可刷新", async () => {
  const b = bridge();
  const old = b.refresh();
  b.revoke();
  b.requests[0].resolve(ready(100));
  await old;
  assert.equal(b.account().available, false);
  assert.equal(b.account().wallets.length, 0);
  b.change(true);
  await b.refresh();
  assert.equal(b.requests.length, 1);
  b.grant();
  const pending = b.refresh();
  b.dispose();
  const final = b.account();
  b.requests[1].resolve(ready(20));
  await pending;
  assert.equal(b.account(), final);
  assert.equal(final.refreshing, false);
});

for (const mode of ["colon-only", "dot-only", "p19-both"]) {
  test(`账户桥接兼容 Cordis 关联键形态（${mode}）且不重复挂载`, async () => {
    const { installAccountBridge, telemetryStore, triggerAccountRefresh } = load({ React: {} });
    const cleanups = [];
    const requests = [];
    const injectedKeys = [];
    const signedIn = { view: { status: "credential-stored" } };
    const makeActx = () => ({
      effect: (fn) => cleanups.push(fn()),
      on: () => () => {},
      accountUi: { getSnapshot: () => signedIn, clientMetadata: () => ({}) },
      remoteAccess: { whenAccess: (_, fn) => fn() },
      remote: {
        account: {
          getBalance() {
            const req = Promise.withResolvers();
            requests.push(req);
            return req.promise;
          },
        },
      },
    });
    installAccountBridge({
      inject(keys, start) {
        injectedKeys.push(keys);
        const hasColon = keys.includes("remote:account");
        const hasDot = keys.includes("remote.account");
        if (mode === "colon-only" && hasColon) start(makeActx());
        else if (mode === "dot-only" && hasDot) start(makeActx());
        else if (mode === "p19-both") start(makeActx());
      },
    });
    assert.ok(injectedKeys.some((k) => k.includes("remote:account")));
    assert.ok(injectedKeys.some((k) => k.includes("remote.account")));
    assert.equal(requests.length, 1);
    requests[0].resolve(ready(66));
    await triggerAccountRefresh();
    assert.equal(telemetryStore.get().account.status, "ready");
    assert.equal(telemetryStore.get().account.wallets[0].balance, 66);
    cleanups.reverse().forEach((fn) => fn?.());
  });
}
