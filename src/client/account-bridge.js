// DSH DeepSeek 账户真实余额桥接（可选服务注入，零阻塞降级）
// 若本机 DSH 已启用 @deepseek-ai/dsh-client-ui-settings-account 与 remote.account，
// 则直接通过官方 RPC 读取真实钱包余额与赠金余额（标注 LIVE QUOTA）；
// 若未登录、使用第三方 API Key 或无账户插件，则安全降级为 LOCAL BUDGET。

import { registerAccountRefreshHandler, telemetryStore } from "./telemetry.js";
import { runtime } from "./store.js";

const MIN_AUTO_REFRESH_MS = 30_000;

export function installAccountBridge(ctx) {
  if (!ctx?.inject) return;

  // DSH 0.4 (Cordis 4.3+) 将关联服务键改为冒号 `remote:account`；DSH 0.3 使用旧点号 `remote.account`。
  // 两者都声明并通过单一持有者守卫去重：0.4 下即使 P19 兼容层同时触发两条 inject 也只挂载一次。
  let activeOwner = null;

  const mountBridge = (ownerKey) => (actx) => {
    if (activeOwner !== null) return;
    activeOwner = ownerKey;
    let disposed = false;
    let hasAccess = false;
    let generation = 0;
    let lastFetchAt = 0;
    let inFlight = null;

    const readLocale = () => {
      try {
        return actx.locale?.getSnapshot?.()?.active || navigator.language || "zh-CN";
      } catch {
        return "zh-CN";
      }
    };

    const publishAccount = (patch) => {
      if (disposed) return;
      const prev = telemetryStore.get().account;
      telemetryStore.set({ account: { ...prev, ...patch } });
    };

    const syncFromUiState = (uiState, reset = false) => {
      const view = uiState?.view;
      const signedIn = view?.status === "credential-stored";
      // 切号时新旧账户都可能是已登录态，必须同时处理宿主的 reset 信号。
      const invalidate = reset || !signedIn;
      if (invalidate) {
        generation++;
        inFlight = null;
        lastFetchAt = 0;
      }
      const ready = !invalidate && telemetryStore.get().account.status === "ready";
      publishAccount({
        available: hasAccess,
        signedIn,
        usageUrl: view?.links?.usageUrl || "",
        topUpUrl: view?.links?.topUpUrl || "",
        status: !hasAccess ? "unavailable" : !signedIn ? "signed-out" : ready ? "ready" : "loading",
        ...(invalidate ? { wallets: [], bonusWallets: [], updatedAt: 0, refreshing: false } : {}),
      });
      return signedIn;
    };

    const fetchBalance = async (force = false, state, reset = false) => {
      if (disposed || !hasAccess) return;
      const signedIn = syncFromUiState(state ?? actx.accountUi.getSnapshot(), reset);
      if (!signedIn) return;

      const now = Date.now();
      if (!force && now - lastFetchAt < MIN_AUTO_REFRESH_MS) return;
      if (inFlight) return inFlight;

      const requestGeneration = generation;
      publishAccount({ refreshing: true });
      const job = (async () => {
        try {
          const meta = actx.accountUi.clientMetadata(readLocale());
          const res = await actx.remote.account.getBalance(meta);
          if (disposed || requestGeneration !== generation) return;
          lastFetchAt = Date.now();
          if (res?.ok && res.value?.status === "ready") {
            publishAccount({
              status: "ready",
              wallets: Array.isArray(res.value.value) ? res.value.value : [],
              bonusWallets: Array.isArray(res.value.bonusWallets) ? res.value.bonusWallets : [],
              updatedAt: lastFetchAt,
              refreshing: false,
            });
          } else {
            publishAccount({
              status: telemetryStore.get().account.wallets.length > 0 ? "ready" : "failed",
              refreshing: false,
            });
          }
        } catch {
          if (!disposed && requestGeneration === generation) {
            publishAccount({
              status: telemetryStore.get().account.wallets.length > 0 ? "ready" : "failed",
              refreshing: false,
            });
          }
        }
      })().finally(() => {
        if (inFlight === job) inFlight = null;
      });
      inFlight = job;
      return job;
    };

    const releaseAccess = () => {
      if (!hasAccess) return;
      hasAccess = false;
      syncFromUiState(undefined);
    };

    actx.effect(() => {
      registerAccountRefreshHandler(() => fetchBalance(true));
      return () => {
        releaseAccess();
        disposed = true;
        if (activeOwner === ownerKey) activeOwner = null;
        registerAccountRefreshHandler(null);
      };
    }, "dsh-eva-skins: account refresh handler");

    // 监听账户登录/切号事件
    actx.effect(() => {
      const offChange = actx.on?.("account-ui/change", (state, reset) => {
        void fetchBalance(true, state, reset);
      });
      const offRefresh = actx.on?.("account-ui/refresh", () => fetchBalance(true));
      return () => {
        offChange?.();
        offRefresh?.();
      };
    }, "dsh-eva-skins: account events");

    // 当 AI 回合刚结束时自动刷新一次余额（受 30s 节流保护，绝不刷接口）
    actx.effect(() => {
      let prev = runtime.get();
      return runtime.subscribe((rt) => {
        if (prev.mainSessionId === rt.mainSessionId && prev.sessionRunning && !rt.sessionRunning) {
          void fetchBalance(false);
        }
        prev = rt;
      });
    }, "dsh-eva-skins: post-turn balance refresh");

    // 初始获取（具备 account/watch 权限时触发）
    actx.remoteAccess.whenAccess("account/watch", () => {
      hasAccess = true;
      void fetchBalance(true, actx.accountUi.getSnapshot(), true);
      return releaseAccess;
    });
  };

  ctx.inject(["remote", "remote:account", "remoteAccess", "accountUi"], mountBridge("remote:account"));
  ctx.inject(["remote", "remote.account", "remoteAccess", "accountUi"], mountBridge("remote.account"));
}
