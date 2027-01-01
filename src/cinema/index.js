// dsh-eva-skins v3.0 — 高清原图背景 + 全满 LCL + 原作 CRT MAGI-01 + 格纳库「機密」确认卡总控
//   Act 1 (0.0–3.0s)   : 预览图 1 原版暗红胶片墨影底图 + 柔和红晕 NERV 徽标 + 下沉大留白「系统唤醒」+ 竖排明朝
//   Act 2 (3.0–8.2s)   : 100% 全高插入栓机械管线底图 + 固定锐利双侧电子屏（仅数字与速率灯跳动）+ 0%→100% 满屏淹没「橙汁×特征色」LCL 与 3D 光尘
//   Act 3 (8.0–13.3s)  : 整张高清原图 MAGI-01 稳固不乱转 + 原作 CRT 声呐逐圈点亮 + 代码区段跳闪 + 细光束扫描 + 三叶投票逐片点亮
//   Act 4 (13.3s–16.1s): 完整保留清晰塔吊/网格/火星的 NERV 格纳库底图 + 切角「機密」确认卡（确认后直冲 100% 直切 Act 5，绝不回闪同心圆！）
//   Act 5 (16.15–20.0s): 极粗明朝剧场版启动标题卡 + 光学扫屏揭幕

import cinemaCss from "./cinema.css";
import { getUnit, VOICE_CUES } from "../shared/units.js";
import { createCinema3D } from "./scene3d.js";
import { drawCinemaHud, drawAct2LclOverlay, prewarmAct2Cockpit } from "./hud2d.js";
import { createSwivelWingPanels } from "./wing-panels.js";
import { EvaAudioEngine } from "./audio.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const FULL_TIMELINE = Object.freeze({
  // 严格与实测 voice.mp3 六句日语旁白毫秒级对齐：
  //   Phrase 1:  0.40s– 2.15s 「ネルフ、システム起動。」 -> Act 1 系统唤醒 (0.00–3.15s)
  //   Phrase 2:  3.35s– 5.50s 「LCL、注入開始。」       -> Act 2 LCL 0%→100% 满屏注满 (3.15–7.95s)
  //   Phrase 3:  8.15s– 9.45s 「シンクロ、開始。」       -> Act 3 MAGI-01 防壁与同步率爬升 (7.95–11.45s)
  //   Phrase 4: 11.55s–12.65s 「同期、確認。」           -> Act 4 弹出确认卡，自动升至 94%–95% 后停在 12.95s 等待手动点击！
  //   Phrase 5: 14.60s–15.50s 「アクセス許可。」         -> 点击确认即刻跳至 14.45s，圆环瞬间冲上 100.0% 绿锁！
  //   Phrase 6: 18.05s–19.50s 「システム、オンライン。」 -> Act 5 17.25s 切入「X号機 起動」，19.45s 扫屏揭幕！
  wakeOutStart: 2.75,
  wakeOutEnd: 3.30,
  lclStart: 3.15,
  lclPeak: 7.35,
  lclClearStart: 7.60,
  lclClearEnd: 8.20,
  magiStart: 7.95,
  authOpenAt: 11.45,
  holdAt: 12.95,
  resumeAt: 14.45,
  titleAt: 17.25,
  wipeStart: 19.45,
  endAt: 20.0,
});

export const FAST_TIMELINE = Object.freeze({
  wakeOutStart: 0.72,
  wakeOutEnd: 0.95,
  lclStart: 0.85,
  lclPeak: 1.75,
  lclClearStart: 1.85,
  lclClearEnd: 2.15,
  magiStart: 1.95,
  titleAt: 2.95,
  wipeStart: 3.55,
  endAt: 4.0,
});

function loadImg(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function setUnitCssVars(el, unit) {
  const p = unit.palette;
  el.style.setProperty("--evsk-bg", p.bg);
  el.style.setProperty("--evsk-bg-deep", "#050406");
  el.style.setProperty("--evsk-layer1", p.layer1);
  el.style.setProperty("--evsk-text", p.text);
  el.style.setProperty("--evsk-text-sec", p.textSecondary);
  el.style.setProperty("--evsk-text-ter", p.textTertiary);
  el.style.setProperty("--evsk-accent", p.accent);
  el.style.setProperty("--evsk-accent-hot", p.accentHot);
  el.style.setProperty("--evsk-accent-deep", p.accentDeep);
  el.style.setProperty("--evsk-marking", p.marking);
  el.style.setProperty("--evsk-marking-hot", p.markingHot);
  el.style.setProperty("--evsk-green", p.green);
  el.style.setProperty("--evsk-green-hot", p.greenHot);
  el.style.setProperty("--evsk-border-l2", p.borderL2);
  el.style.setProperty("--evsk-border-l3", p.borderL3);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function buildRingTicksSvg(cx, cy, rInner, rOuter, count = 72) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const cardinal = i % 18 === 0;
    const major = i % 6 === 0;
    const r0 = rInner;
    const r1 = cardinal ? rOuter + 6 : major ? rOuter + 3 : rOuter;
    const x1 = (cx + Math.cos(a) * r0).toFixed(2);
    const y1 = (cy + Math.sin(a) * r0).toFixed(2);
    const x2 = (cx + Math.cos(a) * r1).toFixed(2);
    const y2 = (cy + Math.sin(a) * r1).toFixed(2);
    out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(255,196,132,${cardinal ? "0.95" : major ? "0.72" : "0.38"})" stroke-width="${cardinal ? "2" : major ? "1.4" : "0.95"}" />`;
  }
  return out;
}

function computeFrameState(time, wallTime, unit, fastMode, confirmed, holdingConfirm) {
  const T = fastMode ? FAST_TIMELINE : FULL_TIMELINE;

  const wakeAlpha = (1 - smooth(T.wakeOutStart, T.wakeOutEnd, time)) * smooth(0, 0.25, time);
  const lclFill = smooth(T.lclStart, T.lclPeak, time);
  const lclClear = smooth(T.lclClearStart, T.lclClearEnd, time);
  const lclIntensity = smooth(T.lclStart, T.lclStart + 0.55, time) * (1 - lclClear);

  const magiAlpha = smooth(T.magiStart, T.magiStart + (fastMode ? 0.22 : 0.45), time);
  const magiLocalT = Math.max(0, time - T.magiStart);

  let syncRatio = 0;
  let magiProgress = 0;
  let lockPulse = 0;

  if (fastMode) {
    const s = smooth(T.magiStart, T.titleAt - 0.12, time);
    syncRatio = s * 100;
    magiProgress = smooth(T.magiStart, T.titleAt - 0.25, time);
    lockPulse = smooth(T.titleAt - 0.2, T.titleAt + 0.25, time);
  } else {
    const authAt = T.authOpenAt ?? T.holdAt;
    magiProgress = smooth(T.magiStart + 0.15, authAt - 0.35, time);
    if (!confirmed && time <= T.holdAt + 0.001) {
      // Act 3 爬升至 ~86%，进入 Act 4 确认卡后在 11.45s→12.95s 平滑加载到 94.x% 并稳稳停住等待用户点击！
      const s = smooth(T.magiStart, T.holdAt - 0.15, time);
      const jitter = s > 0.04 && s < 0.96 ? Math.sin(wallTime * 19) * 0.36 * (1 - s) : 0;
      syncRatio = clamp(s * unit.syncStop + jitter, 0, unit.syncStop);
    } else {
      // 用户点击确认瞬间，在 0.85 秒内凌厉冲上 100.0% 完全同步！
      const surge = smooth(T.resumeAt, T.resumeAt + 0.85, time);
      syncRatio = unit.syncStop + (100 - unit.syncStop) * surge;
      lockPulse = smooth(T.resumeAt, T.titleAt - 0.1, time);
    }
  }

  // 在「同期、確認。」(11.45s) 瞬间切入确认卡并持续保持到 Act 5 标题卡 (17.25s)，确认后绝不回闪 Act 3！
  const authAt = T.authOpenAt ?? T.holdAt;
  const authEnter = !fastMode ? smooth(authAt - 0.18, authAt + 0.18, time) : 0;
  const confirmDim = !fastMode && (holdingConfirm || time >= authAt - 0.18) && time < T.titleAt + 0.25
    ? (holdingConfirm || confirmed ? 1 : authEnter)
    : 0;

  const titleAlpha = smooth(T.titleAt, T.titleAt + 0.24, time);
  const wipeProgress = smooth(T.wipeStart, T.endAt, time);

  let phase = "01 // SYSTEM WAKE";
  if (time >= T.titleAt) phase = "05 // LAUNCH AUTHORIZED";
  else if (!fastMode && confirmDim > 0.5) phase = "04 // PILOT AUTHENTICATION";
  else if (time >= T.magiStart) phase = "03 // MAGI-01 DEFENSE SYNC";
  else if (time >= T.lclStart) phase = "02 // LCL IMMERSION";

  return {
    unit,
    time,
    wallTime,
    phase,
    fastMode,
    wakeAlpha,
    lclFill,
    lclClear,
    lclIntensity,
    magiAlpha,
    magiLocalT,
    magiProgress,
    syncRatio,
    confirmDim,
    titleAlpha,
    lockPulse,
    wipeProgress,
  };
}

export function mountCinema(container, options = {}) {
  const unit = getUnit(options.unit || options.skin || "asuka");
  const fastMode = options.mode === "fast";
  // 默认由用户在确认卡手动点击确认，触发 94.x% → 100.0% 跃升（可在设置里按需开启自动通过）
  const autoConfirm = options.autoConfirm === true;
  const autoConfirmSec = Number(options.autoConfirmSec ?? 3.0);
  const lclOrange = options.lclOrange === true;
  const enableVoice = options.voice !== false && !fastMode;
  const enableSfx = options.sfx !== false;
  const assetBase = (options.assetBase || "/eva-skins-assets").replace(/\/+$/, "");
  const onDone = typeof options.onDone === "function" ? options.onDone : () => {};
  const onSkip = typeof options.onSkip === "function" ? options.onSkip : onDone;
  const reducedMotion =
    options.respectReducedMotion !== false &&
    typeof globalThis.matchMedia === "function" &&
    globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let styleTag = document.head.querySelector('style[data-evsk-cinema-css="1"]');
  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.dataset.evskCinemaCss = "1";
    document.head.appendChild(styleTag);
  }
  styleTag.textContent = cinemaCss;

  const root = document.createElement("div");
  root.className = "evsk-c-root";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", `${unit.nameEn} 启动序列`);
  setUnitCssVars(root, unit);
  container.appendChild(root);

  let disposed = false;
  let leaving = false;
  let leaveTimer = 0;
  let disposeOnExit = dispose;
  let rafId = 0;

  function finish(wasSkipped = false) {
    if (leaving || disposed) return;
    leaving = true;
    root.classList.add("is-leaving");
    leaveTimer = setTimeout(() => {
      disposeOnExit();
      if (wasSkipped) onSkip();
      else onDone();
    }, 240);
  }

  if (reducedMotion) {
    root.innerHTML = `
      <div class="evsk-c-static">
        <div class="evsk-c-static-ja">${escapeHtml(unit.titleJa)}</div>
        <div class="evsk-c-static-en">${escapeHtml(unit.titleEn)} · CLICK / ESC</div>
      </div>
    `;
    const onStaticKey = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        finish(true);
      }
    };
    root.addEventListener("click", () => finish(true));
    window.addEventListener("keydown", onStaticKey, { capture: true });
    const t = setTimeout(() => finish(false), 1850);
    function disposeStatic() {
      if (disposed) return;
      disposed = true;
      clearTimeout(t);
      clearTimeout(leaveTimer);
      // Node 24 的 EventTarget 移除监听器时不按布尔参数匹配捕获阶段。
      window.removeEventListener("keydown", onStaticKey, { capture: true });
      root.remove();
    }
    disposeOnExit = disposeStatic;
    return { dispose: disposeStatic, skip: () => finish(true) };
  }

  const canvas2d = document.createElement("canvas");
  canvas2d.className = "evsk-c-canvas-2d";
  const canvasLcl = document.createElement("canvas");
  canvasLcl.className = "evsk-c-canvas-lcl";
  const canvas3d = document.createElement("canvas");
  canvas3d.className = "evsk-c-canvas-3d";
  const scan = document.createElement("div");
  scan.className = "evsk-c-scan";

  const wings = createSwivelWingPanels(unit, assetBase);

  const caption = document.createElement("div");
  caption.className = "evsk-c-caption";
  caption.innerHTML = `<span class="evsk-c-caption-zh"></span><span class="evsk-c-caption-ja"></span>`;
  const capZh = caption.querySelector(".evsk-c-caption-zh");
  const capJa = caption.querySelector(".evsk-c-caption-ja");

  // Act 4 现代 EVA 格纳库「機密」重型机械切角确认卡（1:1 还原预览图 2 丰富细节！）
  const RING_R = 62;
  const RING_CIRC = 2 * Math.PI * RING_R;
  const ticksSvg = buildRingTicksSvg(90, 90, 72, 79, 72);
  const authStage = document.createElement("div");
  authStage.className = "evsk-c-auth-stage";
  authStage.innerHTML = `
    <div class="evsk-c-top-warn-strip" aria-hidden="true"><span>WARNING</span></div>
    <div class="evsk-c-auth-banner">
      <div class="evsk-c-hazard-wing"></div>
      <div class="evsk-c-auth-titles">
        <div class="evsk-c-auth-unit">${escapeHtml(unit.nameEn)}</div>
        <div class="evsk-c-auth-sub">SYNC COMPLETE</div>
      </div>
      <div class="evsk-c-hazard-wing"></div>
    </div>

    <section class="evsk-c-confirm" aria-label="驾驶员神经同步确认">
      <svg class="evsk-c-bezel-svg" viewBox="0 0 780 430" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="18,6 310,6 322,14 458,14 470,6 762,6 774,18 774,412 762,424 480,424 468,416 312,416 300,424 18,424 6,412 6,18" fill="none" stroke="var(--evsk-accent-hot)" stroke-opacity="0.78" stroke-width="1.8" />
        <polygon points="24,13 306,13 318,21 462,21 474,13 756,13 767,24 767,406 756,417 484,417 472,409 308,409 296,417 24,417 13,406 13,24" fill="none" stroke="var(--evsk-accent-hot)" stroke-opacity="0.28" stroke-width="1" />
        <rect x="330" y="6" width="120" height="4" fill="var(--evsk-accent-hot)" opacity="0.88" />
        <polygon points="318,424 462,424 454,418 326,418" fill="var(--evsk-accent-hot)" opacity="0.92" />
        <path d="M2,46 L2,2 L46,2 M734,2 L778,2 L778,46 M2,384 L2,428 L46,428 M734,428 L778,428 L778,384" fill="none" stroke="var(--evsk-accent-hot)" stroke-width="3.2" />
      </svg>

      <div class="evsk-c-secret-seal" aria-hidden="true"><span>機密</span></div>
      <div class="evsk-c-ribbons">
        <div class="evsk-c-ribbon"><span class="evsk-c-ribbon-gem">◈</span><span>PILOT AUTHENTICATED · 驾驶员已确认</span></div>
        <div class="evsk-c-ribbon"><span class="evsk-c-ribbon-gem">◈</span><span>MAGI 3/3 承認 · ACCESS GRANTED</span></div>
      </div>

      <div class="evsk-c-confirm-body">
        <div class="evsk-c-pilot-col">
          <div class="evsk-c-avatar-frame">
            <span class="evsk-c-av-br tl"></span>
            <span class="evsk-c-av-br tr"></span>
            <span class="evsk-c-av-br bl"></span>
            <span class="evsk-c-av-br br"></span>
            <div class="evsk-c-avatar-wrap">
              <img class="evsk-c-avatar" src="${escapeHtml(`${assetBase}/${unit.assets.avatar}`)}" alt="${escapeHtml(unit.pilotZh)}" />
            </div>
          </div>
          <div class="evsk-c-pilot-meta">
            <div class="evsk-c-pilot-title">${escapeHtml(unit.pilotFullZh)}</div>
            <div class="evsk-c-pilot-sub">${escapeHtml(unit.pilotEn)}</div>
            <div class="evsk-c-pilot-rule"></div>
            <div class="evsk-c-pilot-unit">${escapeHtml(unit.unitLabel)} ${escapeHtml(unit.designation)}</div>
            <div class="evsk-c-pilot-role">${escapeHtml(unit.pilotRole)}</div>
          </div>
        </div>

        <div class="evsk-c-ring-col">
          <div class="evsk-c-ring-box">
            <div class="evsk-c-ring-aura"></div>
            <svg class="evsk-c-ring-svg" viewBox="0 0 180 180" aria-hidden="true">
              <defs>
                <linearGradient id="evskRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ff6a94" />
                  <stop offset="48%" stop-color="#ffd582" />
                  <stop offset="100%" stop-color="#ff9946" />
                </linearGradient>
              </defs>
              <g class="evsk-c-ring-ticks">${ticksSvg}</g>
              <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(255,196,132,0.42)" stroke-width="1.2" />
              <circle cx="90" cy="90" r="${RING_R}" fill="none" stroke="rgba(255,140,160,0.16)" stroke-width="8" />
              <circle
                class="evsk-c-ring-arc"
                data-k="ringArc"
                cx="90"
                cy="90"
                r="${RING_R}"
                fill="none"
                stroke="url(#evskRingGrad)"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="${RING_CIRC.toFixed(2)}"
                stroke-dashoffset="${(RING_CIRC * (1 - unit.syncStop / 100)).toFixed(2)}"
              />
              <circle cx="90" cy="90" r="53" fill="none" stroke="rgba(255,214,142,0.28)" stroke-width="1" stroke-dasharray="3 4" />
            </svg>
            <div class="evsk-c-ring-center">
              <span class="evsk-c-ring-val" data-k="ringVal">${unit.syncStop.toFixed(1)}%</span>
              <span class="evsk-c-ring-lab">同步率</span>
            </div>
          </div>
          <span class="evsk-c-ring-code">${escapeHtml(unit.unitLabel)} · ${escapeHtml(unit.confirmCode)}</span>
        </div>
      </div>

      <button type="button" class="evsk-c-confirm-btn">
        <span class="evsk-c-confirm-btn-label">驾驶员确认，启动工作台 ↗</span>
      </button>
      <div class="evsk-c-confirm-rail" aria-hidden="true">
        <span class="evsk-c-confirm-auto-bar"></span>
      </div>
    </section>
  `;
  const confirmBtn = authStage.querySelector(".evsk-c-confirm-btn");
  const confirmBtnLabel = authStage.querySelector(".evsk-c-confirm-btn-label");
  const confirmAutoBar = authStage.querySelector(".evsk-c-confirm-auto-bar");
  const ringArcEl = authStage.querySelector('[data-k="ringArc"]');
  const ringValEl = authStage.querySelector('[data-k="ringVal"]');

  const skipBtn = document.createElement("button");
  skipBtn.type = "button";
  skipBtn.className = "evsk-c-skip";
  skipBtn.innerHTML = `<span>一键跳过</span><kbd>ESC</kbd><span>↗</span>`;

  const audioBtn = document.createElement("button");
  audioBtn.type = "button";
  audioBtn.className = "evsk-c-audio-btn";
  const updateAudioLabel = (blocked = false) => {
    audioBtn.classList.toggle("is-blocked", blocked);
    if (blocked) audioBtn.textContent = "🔇 点击开启语音/音效";
    else if (audio.muted || (!enableVoice && !enableSfx)) audioBtn.textContent = "🔇 已静音";
    else audioBtn.textContent = enableVoice ? "🔊 播报+音效" : "🔊 工业音效";
  };

  const controls = document.createElement("div");
  controls.className = "evsk-c-controls";
  controls.append(audioBtn, skipBtn);

  // 图层 z-order：背景底图(1) → 锐利双侧电子屏(2) → 0%→100% 全屏淹没 LCL 液面(3) → 3D 粒子光束(4) → 扫描纹(5) → 字幕(7) → 确认卡(8) → 控制条(10)
  root.append(canvas2d, wings.el, canvasLcl, canvas3d, scan, caption, authStage, controls);

  const scene3d = createCinema3D(canvas3d, unit, { lclOrange: lclOrange && unit.key !== "asuka" });
  const ctx2d = canvas2d.getContext("2d");
  const ctxLcl = canvasLcl.getContext("2d");

  const audio = new EvaAudioEngine({
    voiceUrl: enableVoice ? `${assetBase}/audio/voice.mp3` : null,
    enableVoice,
    enableSfx,
    onAutoplayBlocked: () => updateAudioLabel(true),
  });
  updateAudioLabel(false);

  // 预加载当前机体专属的 3 张纯净预览级高清背景 + NERV 蒙版 + MAGI 原图与三叶光晕
  const images = {
    nervLockup: null,
    bgAct1: null,
    bgAct2: null,
    bgAct4: null,
    magiFullBase: null,
    magiBlade0: null,
    magiBlade1: null,
    magiBlade2: null,
    magiBladeCore: null,
    dsh: null,
  };
  const assetMap = [
    ["nervLockup", `${assetBase}/cinema/nerv-lockup-mask.webp`],
    ["bgAct1", `${assetBase}/cinema/bg-act1-${unit.key}.webp`],
    ["bgAct2", `${assetBase}/cinema/bg-act2-${unit.key}.webp`],
    ["bgAct4", `${assetBase}/cinema/bg-act4-${unit.key}.webp`],
    ["magiFullBase", `${assetBase}/cinema/magi-full-base.webp`],
    ["magiBlade0", `${assetBase}/cinema/magi-blade-0.webp`],
    ["magiBlade1", `${assetBase}/cinema/magi-blade-1.webp`],
    ["magiBlade2", `${assetBase}/cinema/magi-blade-2.webp`],
    ["magiBladeCore", `${assetBase}/cinema/magi-blade-core.webp`],
    ["dsh", `${assetBase}/marks/dsh-mark.svg`],
  ];
  Promise.all(
    assetMap.map(([key, url]) =>
      loadImg(url).then((img) => {
        images[key] = img;
      }),
    ),
  ).then(() => {
    if (!disposed) renderFrame();
  });

  if (document.fonts?.load) {
    document.fonts.load('900 44px "Unit02 Mincho"', `${unit.titleJa}系统唤醒同步率機密活動限界外部`).catch(() => {});
    document.fonts.load('700 italic 36px "EVA DSEG7"', "0123456789.:").catch(() => {});
    document.fonts.load('700 28px "EVA Condensed"', "EMERGENCY MAGI SYNC").catch(() => {});
  }

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let prewarmTimer = 0;
  function handleResize() {
    viewW = root.clientWidth || window.innerWidth;
    viewH = root.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // 液面层几乎全是柔和渐变/半透明气泡，不需要满 DPR 像素密度：
    // 单独封顶 1.5 能把这块全屏图层的填充量再砍掉约 44%，肉眼差异极小。
    const lclDpr = Math.min(dpr, 1.5);
    const pw = Math.max(1, Math.round(viewW * dpr));
    const ph = Math.max(1, Math.round(viewH * dpr));
    canvas2d.width = pw;
    canvas2d.height = ph;
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvasLcl.width = Math.max(1, Math.round(viewW * lclDpr));
    canvasLcl.height = Math.max(1, Math.round(viewH * lclDpr));
    ctxLcl.setTransform(lclDpr, 0, 0, lclDpr, 0, 0);
    scene3d?.resize(viewW, viewH);
    // 空闲时预先把 Act2 底图光栅化进离屏缓存，避免 3.15s 进入注入首帧的一次性顿挫
    if (prewarmTimer) clearTimeout(prewarmTimer);
    prewarmTimer = setTimeout(() => {
      prewarmTimer = 0;
      try {
        prewarmAct2Cockpit(viewW, viewH, Math.min(window.devicePixelRatio || 1, 2), unit, images);
      } catch {
        /* 预跑失败不影响正片 */
      }
    }, 450);
  }
  handleResize();
  window.addEventListener("resize", handleResize);

  const T = fastMode ? FAST_TIMELINE : FULL_TIMELINE;
  let sceneTime = 0;
  let wallTime = 0;
  let lastTs = performance.now();
  let lastDrawTs = 0;
  let paused = false;
  let holdingConfirm = false;
  let holdElapsed = 0;
  let confirmed = fastMode;
  let lastPingBucket = -1;

  function triggerConfirm() {
    if ((!holdingConfirm && sceneTime < (T.authOpenAt ?? T.holdAt)) || confirmed) return;
    confirmed = true;
    holdingConfirm = false;
    // 即刻跳转至 14.45s（0.15s 后精准接上「アクセス許可。」），同时同步率冲向 100.0%！
    sceneTime = T.resumeAt ?? T.holdAt;
    lastTs = performance.now();
    confirmBtnLabel.textContent = "ACCESS GRANTED · 完全同期 100.0%";
    confirmAutoBar.style.transform = "scaleX(1)";
    audio.unlock(sceneTime, false);
    audio.playSyncLock();
    if (enableVoice) audio.resumeVoice(sceneTime);
  }

  function triggerSkip() {
    if (leaving || disposed) return;
    audio.playSkipClick();
    finish(true);
  }

  // 若首次加载被浏览器拦截自动播放，点击画面任意处立刻解锁语音并严格同步到当前画面秒数
  root.addEventListener("pointerdown", () => {
    if (audioBtn.classList.contains("is-blocked") && !audio.muted) {
      audio.unlock(sceneTime, !holdingConfirm && !paused);
      updateAudioLabel(false);
    }
  });

  confirmBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerConfirm();
  });
  skipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerSkip();
  });
  audioBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audioBtn.classList.contains("is-blocked")) {
      audio.unlock(sceneTime, !holdingConfirm && !paused);
      updateAudioLabel(false);
    } else {
      const nextMuted = !audio.muted;
      audio.setMuted(nextMuted);
      if (!nextMuted && !holdingConfirm && !paused && enableVoice) {
        audio.resumeVoice(sceneTime);
      }
      updateAudioLabel(false);
    }
  });

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      triggerSkip();
    } else if ((e.key === "Enter" || e.key === " ") && holdingConfirm) {
      e.preventDefault();
      e.stopPropagation();
      triggerConfirm();
    }
  };
  window.addEventListener("keydown", onKeyDown, { capture: true });

  function driveSfx(t) {
    if (!enableSfx || audio.muted) return;
    // 已彻底移除开头的合成继电器小音效与 Act 3 的反复哔哔小音效，只留克制的 LCL 液流声与确认锁止声
    if (t >= T.lclStart + 0.05) audio.once("lcl", () => audio.playLclSurge(fastMode ? 1.0 : 3.8));
    if (fastMode && t >= T.titleAt - 0.08) audio.once("fastLock", () => audio.playSyncLock());
  }

  function updateCaption(t) {
    if (fastMode || t >= T.wipeStart) {
      caption.classList.remove("is-visible");
      return;
    }
    const cue = VOICE_CUES.find((c) => t >= c.start && t <= c.end);
    if (cue && (!holdingConfirm || t <= (T.holdAt ?? 13) - 0.05)) {
      capZh.textContent = cue.zh;
      capJa.textContent = cue.ja;
      caption.classList.add("is-visible");
    } else {
      caption.classList.remove("is-visible");
    }
  }

  function renderFrame() {
    const state = computeFrameState(sceneTime, wallTime, unit, fastMode, confirmed, holdingConfirm);

    // 3D LCL 粒子与羽化折射光束
    scene3d?.render({
      time: state.time,
      wallTime: state.wallTime,
      lclIntensity: state.lclIntensity,
      lockPulse: state.lockPulse,
      titleFade: Math.max(state.titleAlpha, state.magiAlpha * 0.92, state.confirmDim * 0.9),
    });

    // Act 2 固定锐利双侧全息屏（仅实时数字与速率灯跳动）
    wings.update(state.lclIntensity, Math.max(0, state.time - T.lclStart));

    // Act 2 0%→100% 全屏淹没 LCL 液面层（在双侧电子屏之上、3D 光尘之下！）
    ctxLcl.clearRect(0, 0, viewW, viewH);
    if (state.lclFill > 0.002 && state.lclClear < 0.995) {
      drawAct2LclOverlay(ctxLcl, viewW, viewH, state.lclFill, 1 - state.lclClear, state.wallTime, unit, lclOrange);
    }

    // Act 4 确认卡（在 11.45s「同期、確認。」开启，持续至进入 Act 5 标题卡前，确认后直冲 100.0% 绝不回闪同心圆！）
    const cardOpen = !fastMode && state.confirmDim > 0.35 && state.time < T.titleAt + 0.02;
    authStage.classList.toggle("is-open", cardOpen);
    if (cardOpen && ringArcEl && ringValEl) {
      const pct = clamp(state.syncRatio / 100);
      ringArcEl.style.strokeDashoffset = (RING_CIRC * (1 - pct)).toFixed(2);
      ringArcEl.style.stroke = state.syncRatio >= 99.8 ? unit.palette.greenHot : "url(#evskRingGrad)";
      ringValEl.textContent = `${state.syncRatio.toFixed(1)}%`;
      if (!confirmed) {
        const railProg = clamp(state.syncRatio / 100);
        if (!autoConfirm) {
          confirmAutoBar.style.transform = `scaleX(${railProg.toFixed(4)})`;
          confirmBtnLabel.textContent = holdingConfirm
            ? `点击确认完全同步 (${state.syncRatio.toFixed(1)}% → 100%) ↗`
            : `神经同步加载中 (${state.syncRatio.toFixed(1)}%)...`;
        }
      }
    }

    // Act 3 期间将右下控制条自动抬升至 STOP/SLOW/NORMAL/RACING 铭牌正上方（还原预览图 3 布局且零重叠）
    const inMagi = state.magiAlpha > 0.3 && state.confirmDim < 0.5 && state.titleAlpha < 0.5;
    controls.classList.toggle("is-magi-phase", inMagi);

    // 终幕扫描线：给整层做 clip-path 自上而下掀开，扫过一截就露出一点工作台。
    // 原来只在 canvas2d 上擦除、最后再整体淡出，会让被遮挡剔除的整页合成器瓦片
    // 在淡出那一帧一次性重光栅（真机上就是「扫到工作台的时候卡一下」）；
    // 逐帧 clip 把这个重光栅摊进 0.55s 的扫描过程里。
    if (state.wipeProgress >= 1) {
      root.style.clipPath = "inset(100% 0 0 0)";
    } else if (state.wipeProgress > 0.001) {
      root.style.clipPath = `inset(${Math.round(state.wipeProgress * viewH)}px 0 0 0)`;
    } else if (root.style.clipPath) {
      root.style.clipPath = "";
    }

    drawCinemaHud(ctx2d, viewW, viewH, { ...state, images });
    updateCaption(sceneTime);

    if (typeof options.onProgress === "function") {
      options.onProgress({
        time: sceneTime,
        duration: T.endAt,
        phase: state.phase,
        holdingConfirm,
        syncRatio: state.syncRatio,
      });
    }
  }

  function loop(now) {
    if (disposed) return;
    const dt = Math.min(0.08, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;
    wallTime += dt;

    if (!paused) {
      if (holdingConfirm) {
        holdElapsed += dt;
        if (autoConfirm && autoConfirmSec > 0) {
          const remain = Math.max(0, autoConfirmSec - holdElapsed);
          confirmAutoBar.style.transform = `scaleX(${clamp(holdElapsed / autoConfirmSec).toFixed(4)})`;
          confirmBtnLabel.textContent = `驾驶员确认，启动工作台 (${remain.toFixed(1)}s) ↗`;
          if (holdElapsed >= autoConfirmSec) triggerConfirm();
        }
      } else {
        const voiceClock = enableVoice ? audio.getVoiceClock() : null;
        if (voiceClock !== null) {
          // 严格锁定硬件音频采样时钟，零漂移！
          if (!confirmed && voiceClock < T.holdAt + 0.35) sceneTime = voiceClock;
          else if (confirmed && voiceClock >= (T.resumeAt ?? T.holdAt) - 0.35) sceneTime = voiceClock;
          else sceneTime += dt;
        } else {
          sceneTime += dt;
          audio.syncLiveOffset(sceneTime);
        }
        driveSfx(sceneTime);

        if (!fastMode && !confirmed && sceneTime >= T.holdAt) {
          sceneTime = T.holdAt;
          holdingConfirm = true;
          holdElapsed = 0;
          audio.pauseVoice();
          audio.seekVoice(T.resumeAt ?? T.holdAt);
        }
        if (sceneTime >= T.endAt) {
          renderFrame();
          finish(false);
          return;
        }
      }
    }

    // 高刷屏（144Hz+）下把绘制频率封顶约 74fps：动画观感几乎无差，
    // 但注入阶段的全屏填充压力直接减半。
    if (now - lastDrawTs >= 13.5) {
      lastDrawTs = now;
      renderFrame();
    }
    rafId = requestAnimationFrame(loop);
  }

  audio.start(0);
  renderFrame();
  rafId = requestAnimationFrame(loop);

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearTimeout(leaveTimer);
    cancelAnimationFrame(rafId);
    if (prewarmTimer) clearTimeout(prewarmTimer);
    window.removeEventListener("resize", handleResize);
    window.removeEventListener("keydown", onKeyDown, { capture: true });
    const resources = { audio, scene3d };
    // 先把整层从 DOM 摘掉：这一帧立刻露出工作台，且之后它已经不可见。
    // 音频与 WebGL 上下文销毁（three renderer.dispose 会丢掉整个 GPU 上下文）挪到下一任务，
    // 避免「掀开工作台」的首帧被这批重资源回收阻塞。
    try {
      root.remove();
    } catch {
      // 已被宿主移除
    }
    setTimeout(() => {
      try {
        resources.audio?.dispose?.();
      } catch {
        // 音频上下文可能已关闭
      }
      try {
        resources.scene3d?.dispose?.();
      } catch {
        // WebGL 上下文可能已丢失
      }
    }, 0);
  }

  return {
    dispose,
    skip: triggerSkip,
    confirmNow: triggerConfirm,
    pause() {
      paused = true;
      audio.pauseVoice();
    },
    resume() {
      paused = false;
      lastTs = performance.now();
      if (!holdingConfirm && enableVoice) audio.resumeVoice(sceneTime);
    },
    seek(tSec) {
      sceneTime = clamp(Number(tSec) || 0, 0, T.endAt - 0.01);
      audio.seekVoice(sceneTime);
      if (!fastMode) {
        confirmed = sceneTime > T.holdAt + 0.05;
        holdingConfirm = Math.abs(sceneTime - T.holdAt) < 0.06 && !confirmed;
      }
      renderFrame();
    },
    getDuration: () => T.endAt,
  };
}

export default { mountCinema, FULL_TIMELINE, FAST_TIMELINE };
