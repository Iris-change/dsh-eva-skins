// 插件参数持久化与双向同步：
//   - 主存储：DSH 原生 Host Config（ctx.configForms.get("dsh-eva-skins")）
//   - 缓存层：localStorage 消除首帧闪烁，并与 2.x 旧键（unit02-skin-set / unit02-skin）双向同步，支持回退后再升级

import { createStore } from "../shared/store-core.js";
import { DEFAULT_SKIN, isValidSkin } from "../shared/units.js";

export const NAMESPACE = "dsh-eva-skins";
const HINT_KEY = "dsh-eva-skins:prefs-v3";
const LEGACY_SET_KEY = "unit02-skin-set";
const LEGACY_ON_KEY = "unit02-skin";
const BOOT_DAILY_KEY = "dsh-eva-skins:boot-day";
const BOOT_LAST_KEY = "unit02-boot-at";

export const BOOT_MODES = Object.freeze(["full", "fast", "daily", "off"]);

export const DEFAULTS = Object.freeze({
  skin: DEFAULT_SKIN,
  bootMode: "full",
  autoConfirm: false,
  lclOrangeRei: false,
  lclOrangeShinji: false,
  lclOrangeMari: false,
  voice: true,
  sfx: true,
  lineartOpacity: 24,
  blueprintOpacity: 55,
  scanlineOpacity: 36,
  hudBattery: true,
  hudMagi: true,
  hudBerserk: true,
  manualBerserk: false,
  hudBlueprint: true,
  telemetryContextMode: "used", // "used" | "sync"
  telemetryShowCache: true,
  telemetryShowQuota: true,
  quotaCurrency: "CNY", // "CNY" | "USD"
  quotaCycle: "monthly", // "monthly" | "daily"
  quotaBudget: 50,
});

function clampNum(v, min, max, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
}

export function sanitizePrefs(raw, fallback = DEFAULTS) {
  const out = { ...fallback };
  if (!raw || typeof raw !== "object") return out;
  if (isValidSkin(raw.skin)) out.skin = raw.skin;
  if (BOOT_MODES.includes(raw.bootMode)) out.bootMode = raw.bootMode;
  if (raw.telemetryContextMode === "used" || raw.telemetryContextMode === "sync") {
    out.telemetryContextMode = raw.telemetryContextMode;
  }
  if (raw.quotaCurrency === "CNY" || raw.quotaCurrency === "USD") {
    out.quotaCurrency = raw.quotaCurrency;
  }
  if (raw.quotaCycle === "monthly" || raw.quotaCycle === "daily") {
    out.quotaCycle = raw.quotaCycle;
  }
  for (const bKey of [
    "autoConfirm",
    "lclOrangeRei",
    "lclOrangeShinji",
    "lclOrangeMari",
    "voice",
    "sfx",
    "hudBattery",
    "hudMagi",
    "hudBerserk",
    "manualBerserk",
    "hudBlueprint",
    "telemetryShowCache",
    "telemetryShowQuota",
  ]) {
    if (typeof raw[bKey] === "boolean") out[bKey] = raw[bKey];
  }
  if (raw.lineartOpacity !== undefined) out.lineartOpacity = clampNum(raw.lineartOpacity, 0, 50, out.lineartOpacity);
  if (raw.blueprintOpacity !== undefined) out.blueprintOpacity = clampNum(raw.blueprintOpacity, 0, 100, out.blueprintOpacity);
  if (raw.scanlineOpacity !== undefined) out.scanlineOpacity = clampNum(raw.scanlineOpacity, 0, 100, out.scanlineOpacity);
  if (raw.quotaBudget !== undefined) {
    const n = Number(raw.quotaBudget);
    if (Number.isFinite(n)) out.quotaBudget = Math.min(100000, Math.max(0, Math.round(n * 100) / 100));
  }
  return out;
}

function readLegacySkin() {
  const legacySet = localStorage.getItem(LEGACY_SET_KEY);
  if (legacySet && isValidSkin(legacySet)) return legacySet;
  if (localStorage.getItem(LEGACY_ON_KEY) === "off") return "off";
  return null;
}

// 返回 { values, legacySkin }：legacySkin 非空表示应以 2.x 旧键中的机体为准，并在宿主配置就绪后回写。
function readHint() {
  try {
    const legacy = readLegacySkin();
    const raw = localStorage.getItem(HINT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const values = sanitizePrefs(parsed);
        // 3.x 每次写缓存都会同步旧键；两者不一致说明回退到 2.x 期间改过机体，以旧键为准
        if (legacy && legacy !== values.skin) return { values: { ...values, skin: legacy }, legacySkin: legacy };
        return { values, legacySkin: null };
      }
    }
    // 从 2.x 迁移旧用户已选皮肤
    if (legacy) return { values: { ...DEFAULTS, skin: legacy }, legacySkin: legacy };
  } catch {
    /* storage unavailable */
  }
  return { values: { ...DEFAULTS }, legacySkin: null };
}

function writeHint(values) {
  try {
    localStorage.setItem(HINT_KEY, JSON.stringify(values));
    // 同步维护旧键，便于外部脚本或平滑回滚
    localStorage.setItem(LEGACY_SET_KEY, values.skin);
    localStorage.setItem(LEGACY_ON_KEY, values.skin === "off" ? "off" : "on");
  } catch {
    /* ignore */
  }
}

export function shouldAutoPlayBoot(bootMode, cooldownMs = 20 * 60 * 1000) {
  if (bootMode === "off") return false;
  try {
    if (sessionStorage.getItem("evsk-boot-lock") === "1") return false;
    if (bootMode === "daily") {
      const today = new Date().toISOString().slice(0, 10);
      return localStorage.getItem(BOOT_DAILY_KEY) !== today;
    }
    const last = Number(sessionStorage.getItem(BOOT_LAST_KEY) || 0);
    return !(last && Date.now() - last < cooldownMs);
  } catch {
    return true;
  }
}

export function markBootPlayed() {
  try {
    sessionStorage.setItem("evsk-boot-lock", "1");
    sessionStorage.setItem(BOOT_LAST_KEY, String(Date.now()));
    localStorage.setItem(BOOT_DAILY_KEY, new Date().toISOString().slice(0, 10));
  } catch {
    /* ignore */
  }
}

export function createPrefs(ctx) {
  const { values: initial, legacySkin } = readHint();
  let pendingLegacySkin = legacySkin;
  const store = createStore({ ...initial, loaded: false, writable: false });

  let form = null;
  try {
    form = ctx?.configForms?.get?.(NAMESPACE) ?? null;
  } catch (err) {
    console.warn("[dsh-eva-skins] configForms unavailable, using localStorage fallback", err);
  }

  // ── 宿主配置写合并 ──
  // 滑块每帧都会调 prefs.set；若每次都 await form.set（IPC + 落盘 + 宿主设置页重渲染），
  // 拖动必然一顿一顿。这里把连续型参数合并成 180ms 一次的批量写。
  // 离散操作也统一挪出点击任务：视觉状态由本地 store 同步生效，
  // 宿主写放到下一轮任务，点击帧不再承担宿主配置面板的重渲染；
  // 开机节奏常被连续点选对比，额外用 160ms 窗口合并成一次写。
  const COALESCE_KEYS = new Set(["lineartOpacity", "blueprintOpacity", "scanlineOpacity", "quotaBudget"]);
  const DEFERRED_KEYS = new Set(["bootMode"]);
  const DEFERRED_MS = 160;
  const pendingWrites = new Map();
  const inFlightWrites = new Map();
  let writeSeq = 0;
  let writeTimer = 0;
  let writeChain = Promise.resolve();

  const syncFromHost = () => {
    if (!form) return;
    const snap = form.getSnapshot?.();
    if (!snap || snap.status === "loading") return;
    let values = sanitizePrefs(snap.value, store.get());
    if (pendingLegacySkin !== null) {
      // 回退版里选的机体只存在旧键里：宿主配置首次就绪时以它为准并回写宿主
      const skin = pendingLegacySkin;
      pendingLegacySkin = null;
      if (values.skin !== skin) {
        values = { ...values, skin };
        pendingWrites.set("skin", skin);
        scheduleWrite(0);
      }
    }
    // 批量写入期间，宿主每完成一个字段就会推送中间快照；
    // 保留在途与排队中的乐观写入值，避免「全员」等批量按钮出现逐个点亮/熄灭的闪烁。
    for (const [field, entry] of inFlightWrites) values[field] = entry.value;
    for (const [field, value] of pendingWrites) values[field] = value;
    writeHint(values);
    store.set({ ...values, loaded: true, writable: snap.writable === true });
  };

  const flushWrites = () => {
    if (writeTimer) {
      clearTimeout(writeTimer);
      writeTimer = 0;
    }
    if (!form || pendingWrites.size === 0) return writeChain;
    const batch = [...pendingWrites.entries()].map(([field, value]) => {
      const seq = ++writeSeq;
      inFlightWrites.set(field, { value, seq });
      return [field, value, seq];
    });
    pendingWrites.clear();
    writeChain = writeChain.then(async () => {
      for (const [field, value, seq] of batch) {
        try {
          const ok = await form.set(field, value);
          if (ok === false) console.warn("[dsh-eva-skins] configForms rejected", field);
        } catch (err) {
          console.warn("[dsh-eva-skins] configForms write failed", err);
        } finally {
          if (inFlightWrites.get(field)?.seq === seq) {
            inFlightWrites.delete(field);
          }
        }
      }
      if (inFlightWrites.size === 0 && pendingWrites.size === 0) {
        syncFromHost();
      }
    });
    return writeChain;
  };

  const scheduleWrite = (delay) => {
    if (writeTimer) return; // 已有更早的调度就用那个
    writeTimer = setTimeout(() => {
      writeTimer = 0;
      flushWrites();
    }, delay);
  };

  const queueWrite = (field, value) => {
    if (!form) return Promise.resolve(true);
    pendingWrites.set(field, value);
    scheduleWrite(180);
    return writeChain;
  };

  const applySet = async (field, value) => {
    if (!(field in DEFAULTS)) return false;
    const nextAll = sanitizePrefs({ ...store.get(), [field]: value });
    store.set(nextAll);
    writeHint(nextAll);
    if (!form) return true;
    if (COALESCE_KEYS.has(field)) return queueWrite(field, nextAll[field]);
    pendingWrites.set(field, nextAll[field]);
    scheduleWrite(DEFERRED_KEYS.has(field) ? DEFERRED_MS : 0);
    return writeChain;
  };

  const applySetMany = async (patch) => {
    if (!patch || typeof patch !== "object") return false;
    const keys = Object.keys(patch).filter((k) => k in DEFAULTS);
    if (keys.length === 0) return false;
    const nextAll = sanitizePrefs({ ...store.get(), ...patch });
    store.set(nextAll);
    writeHint(nextAll);
    if (!form) return true;
    for (const k of keys) pendingWrites.set(k, nextAll[k]);
    scheduleWrite(0);
    return writeChain;
  };

  // 连续参数节流：画面即时反馈由滑块直接改 CSS 变量负责，
  // store 每 110ms 最多通知一次，避免整棵胶囊/设置面板跟着每帧重渲染。
  const THROTTLE_MS = 110;
  const throttleTimers = new Map();
  const lastEmitAt = new Map();

  const setThrottled = (field, value) => {
    if (!(field in DEFAULTS)) return Promise.resolve(false);
    const pending = throttleTimers.get(field);
    if (pending) clearTimeout(pending);
    const now = Date.now();
    const wait = Math.max(0, THROTTLE_MS - (now - (lastEmitAt.get(field) ?? 0)));
    if (wait === 0) {
      lastEmitAt.set(field, now);
      return applySet(field, value);
    }
    const timer = setTimeout(() => {
      throttleTimers.delete(field);
      lastEmitAt.set(field, Date.now());
      applySet(field, value);
    }, wait);
    throttleTimers.set(field, timer);
    return Promise.resolve(true);
  };

  if (form) {
    ctx.effect(() => form.subscribe(syncFromHost), "dsh-eva-skins: prefs mirror");
    syncFromHost();
    // 插件卸载/页面离开时把还没落盘的滑块值补写出去
    ctx.effect(() => () => void flushWrites(), "dsh-eva-skins: prefs flush");
  } else {
    store.set({ loaded: true, writable: true });
    if (pendingLegacySkin !== null) writeHint(initial);
  }

  return {
    store,
    get: () => store.get(),
    subscribe: store.subscribe,
    set: applySet,
    // 批量原子写入：单帧同步更新本地 store，避免多字段写宿主期间出现逐个闪烁
    setMany: applySetMany,
    // 连续型参数（滑块）用节流写入，避免拖动时每帧都重渲染整棵面板
    setThrottled,
    // 指针抬起 / 关闭浮窗时强制把合并中的写请求落盘
    flush: flushWrites,
    async resetVisuals() {
      await applySetMany({
        lineartOpacity: DEFAULTS.lineartOpacity,
        blueprintOpacity: DEFAULTS.blueprintOpacity,
        scanlineOpacity: DEFAULTS.scanlineOpacity,
        manualBerserk: false,
      });
      await flushWrites();
    },
  };
}
