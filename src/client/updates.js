import { createStore } from "../shared/store-core.js";

const CACHE_KEY = "unit02-update-v2"; // 旧缓存只有 npm 结果，不能据此生成命令。
const TTL = 6 * 60 * 60 * 1000;
const NPM = "https://registry.npmjs.org/dsh-eva-skins/latest";
const GITHUB = "https://api.github.com/repos/Iris-change/dsh-eva-skins/releases/latest";
const RELEASES = "https://github.com/Iris-change/dsh-eva-skins/releases";

// 只接受仓库使用的正式版本号。外部响应和缓存均不能直接用作链接或命令。
function stable(version) {
  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) return null;
  return version.split(".").every(part => Number.isSafeInteger(+part) && String(+part) === part) ? version : null;
}

function newer(a, b) {
  if (!a || !b) return Boolean(a);
  const right = b.split(".").map(Number);
  for (const [i, n] of a.split(".").map(Number).entries()) {
    if (n !== right[i]) return n > right[i];
  }
  return false;
}

function selectUpdate({ self, npm, github, at }) {
  const fromGitHub = newer(github, npm);
  const latest = fromGitHub ? github : npm;
  const hasUpdate = newer(latest, self);
  return {
    self, latest, hasUpdate, at,
    releaseUrl: github === latest ? `${RELEASES}/tag/v${github}` : RELEASES,
    command: hasUpdate && !fromGitHub ? `dsh plugin --profile desktop add dsh-eva-skins@${npm}` : null,
  };
}

async function readJson(url) {
  try {
    const response = await fetch(url, {
      cache: "no-store", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(5000),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

async function lookup(request) {
  const self = stable((await readJson("/eva-skins-version"))?.version);
  if (!self || self === "0.0.0") return null;
  if (!request.force) {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
      const age = Date.now() - cached?.at;
      if (cached?.self === self && Number.isFinite(cached.at) && age >= 0 && age < TTL
          && stable(cached.npm) && stable(cached.github)) {
        return selectUpdate(cached);
      }
    } catch { /* 存储不可用或缓存损坏，仍可联网检查。 */ }
  }

  const [registry, release] = await Promise.all([readJson(NPM), readJson(GITHUB)]);
  const npm = stable(registry?.version);
  const tag = release?.tag_name;
  const github = typeof tag === "string" && tag.startsWith("v") && !release.draft && !release.prerelease
    ? stable(tag.slice(1)) : null;
  if (!npm && !github) return null;
  const result = { self, npm, github, at: Date.now() };
  // 只缓存完整结果。强制刷新只查到一边时，不能让旧缓存覆盖刚发现的新版。
  try {
    if (npm && github) localStorage.setItem(CACHE_KEY, JSON.stringify(result));
    else localStorage.removeItem(CACHE_KEY);
  } catch { /* 可选缓存 */ }
  return selectUpdate(result);
}

export const updates = createStore({ info: null });
let pending;

// 同时挂载的多个会话共用同一次查询，控制台强制刷新也会更新胶囊。
export function checkUpdate(force = false) {
  if (pending) {
    pending.force ||= force;
    return pending.promise;
  }
  pending = { force };
  pending.promise = lookup(pending).then(info => {
    if (info) updates.set({ info });
    return info;
  }).finally(() => { pending = null; });
  return pending.promise;
}
