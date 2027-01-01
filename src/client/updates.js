import { createStore } from "../shared/store-core.js";

const CACHE_KEY = "unit02-update-v2"; // 旧缓存只有 npm 结果，不能据此生成命令。
const TTL = 6 * 60 * 60 * 1000;
const RETRY = 5 * 60 * 1000;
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
  if (!npm && !github) return null;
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

// 存储被禁用或写满时，至少在当前页面内共用检查结果。
let fallback;
function readCache(self) {
  let cached;
  try {
    cached = fallback ?? JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch { return null; }
  if (cached?.self !== self) return null;
  const { npm, github, at, githubAt } = cached;
  const now = Date.now();
  if (!Number.isFinite(at) || at > now || now - at >= TTL) return null;
  if (npm !== null && !stable(npm)) return null;
  if (github !== null && (!stable(github) || !Number.isFinite(githubAt)
      || githubAt > at || now - githubAt >= TTL)) return null;
  return cached;
}

async function lookup(request) {
  const self = stable((await readJson("/eva-skins-version"))?.version);
  if (!self || self === "0.0.0") return null;
  const cached = readCache(self);
  if (!request.force && cached) {
    const complete = cached.npm && cached.github && !cached.partial;
    if (Date.now() - cached.at < (complete ? TTL : RETRY)) return selectUpdate(cached);
  }

  const [registry, release] = await Promise.all([readJson(NPM), readJson(GITHUB)]);
  const npm = stable(registry?.version);
  const tag = release?.tag_name;
  const github = typeof tag === "string" && tag.startsWith("v") && !release.draft && !release.prerelease
    ? stable(tag.slice(1)) : null;
  const at = Date.now();
  const result = { self, npm, github, at, githubAt: github ? at : null, partial: !npm || !github };
  // 未取得有效的 GitHub 正式版时，只沿用仍有效的发布页，不延长时限或复用 npm 命令。
  if (!github && cached?.github && at - cached.githubAt < TTL) {
    result.github = cached.github;
    result.githubAt = cached.githubAt;
  }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(result));
    fallback = null;
  } catch {
    fallback = result;
    // 覆盖失败会留下旧命令；重载后应重新查询，而非回退到旧缓存。
    try { localStorage.removeItem(CACHE_KEY); } catch { /* 存储可能被禁用 */ }
  }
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
    updates.set({ info });
    return info;
  }).finally(() => { pending = null; });
  return pending.promise;
}
