// 工作台背景与护甲装饰层（独立 DOM 层，完全不侵入 DSH React 对话流）
// 包含：
//   1. 2px 顶边衔接缝（弥补 Electron titleBarOverlay 无法着色）
//   2. NERV 装甲护轨 + 暴走态高能警示边栏与顶部 400% BERSERK 标牌
//   3. NERV 总部工程蓝图叠层（六边形蜂窝细格 + 垂直标尺 + 机体番号大印章 + A10/CAGE 战术坐标微标）
//   4. 保留原汁原味的四套驾驶员人物线稿层（含透明冰蓝发光版零号机线稿，支持滑块实时调透明度）
//   5. CRT 扫描细纹与缓缓下扫的战术光带（受 scanlineOpacity 滑块和 prefers-reduced-motion 控制）

import { ASSET_PREFIX, getUnit } from "../shared/units.js";

const ASSET_BASE = ASSET_PREFIX || "/eva-skins-assets";

function buildBlueprintSvg(unit) {
  return `
    <div class="evsk-bp-ruler" aria-hidden="true"></div>
    <div class="evsk-bp-meta-left">
      <span>${unit.cage}</span>
      <span>${unit.code} // ${unit.pilotRole}</span>
      <span>A10 NERVE LINK · NOMINAL</span>
    </div>
    <div class="evsk-bp-meta-right">
      <span>${unit.kanji}</span>
      <span>${unit.pilotEn}</span>
      <span>DEEPSEEK HARNESS</span>
    </div>
  `;
}

export function installWorkbenchBackdrop(ctx, prefs, runtime) {
  ctx.effect(() => {
    const seam = document.createElement("div");
    seam.className = "evsk-seam u2-seam";
    seam.setAttribute("aria-hidden", "true");

    const frame = document.createElement("div");
    frame.className = "evsk-frame u2-frame";
    frame.setAttribute("aria-hidden", "true");
    // 暴走高能光晕独立子层：只动画 opacity，避免主线程每帧重绘全屏 box-shadow
    const frameGlow = document.createElement("div");
    frameGlow.className = "evsk-frame-glow u2-frame-glow";
    frameGlow.setAttribute("aria-hidden", "true");
    frame.append(frameGlow);

    const berserkBanner = document.createElement("div");
    berserkBanner.className = "evsk-berserk-banner";
    berserkBanner.setAttribute("aria-hidden", "true");
    berserkBanner.innerHTML =
      `<span>⚠ PATTERN ORANGE // SYNC 400% · BERSERK 暴走モード</span>`;

    const blueprint = document.createElement("div");
    blueprint.className = "evsk-blueprint";
    blueprint.setAttribute("aria-hidden", "true");

    const lineart = document.createElement("div");
    lineart.className = "evsk-lineart";
    lineart.setAttribute("aria-hidden", "true");

    const scan = document.createElement("div");
    scan.className = "evsk-scan";
    scan.setAttribute("aria-hidden", "true");

    document.body.append(blueprint, lineart, scan, frame, seam, berserkBanner);

    let lastSkin = "";
    let lastSig = "";
    let swapFrame = 0;
    let bannerTimer = 0;
    const LAYERS = [seam, frame, blueprint, lineart, scan, berserkBanner];
    const swapSkinLayers = () => {
      swapFrame = 0;
      const cur = prefs.get();
      if (cur.skin === "off") return;
      const u = getUnit(cur.skin);
      blueprint.innerHTML = buildBlueprintSvg(u);
      lineart.style.backgroundImage = `url("${ASSET_BASE}/${u.assets.lineart}")`;
      lineart.style.backgroundPosition = u.lineartLayout.position;
      lineart.style.backgroundSize = u.lineartLayout.size;
      lineart.style.mixBlendMode = u.lineartLayout.blendMode || "screen";
    };
    const update = () => {
      const s = prefs.get();
      const r = runtime.get();
      const hidden = s.skin === "off";
      // 开机动画期间必须隐掉人物线稿：背景层是挂在 <body> 上的高 z-index 装饰层，
      // 层级高于 shell.overlay 里的 cinema 容器，线稿会直接糊在开机动画画面上。
      // 动画放完 runtime.cinemaPlaying 归 false，这里会自动恢复显示。
      const cinema = Boolean(r.cinemaPlaying);
      // 拖动透明度滑块时 store 每秒会通知几十次，这里必须先比对签名再动 DOM，
      // 否则 6 个图层每帧反复写 hidden / class 会白白触发样式重算
      const berserkOn = !hidden && Boolean(s.hudBerserk && (s.manualBerserk || r.effortBerserk));
      const sig = `${s.skin}|${hidden}|${berserkOn}|${s.manualBerserk}|${cinema}`;
      if (sig === lastSig) return;
      lastSig = sig;

      for (const el of LAYERS) {
        const nextHidden = hidden || (cinema && (el === lineart || el === berserkBanner));
        if (el.hidden !== nextHidden) el.hidden = nextHidden;
      }
      if (hidden || cinema) {
        if (hidden) lastSkin = "off";
        clearTimeout(bannerTimer);
        berserkBanner.classList.remove("is-active");
        return;
      }
      clearTimeout(bannerTimer);
      if (!berserkOn) {
        berserkBanner.classList.remove("is-active");
      } else if (s.manualBerserk) {
        // 用户主动开启的 400% 暴走：铭牌常驻
        berserkBanner.classList.add("is-active");
      } else {
        // 仅由推理档位（reasoningEffort: max 等）自动触发的暴走：
        // 只做 3.6s 瞬态提示，避免铭牌常驻遮挡对话正文，警示交给边框脉冲与按钮高亮
        berserkBanner.classList.add("is-active");
        bannerTimer = setTimeout(() => berserkBanner.classList.remove("is-active"), 3600);
      }

      if (s.skin !== lastSkin) {
        lastSkin = s.skin;
        // 换机体时蓝图 innerHTML 重建 + 人物线稿换图也是重活，推到下一帧，
        // 别和主题换色挤在同一个任务里
        if (swapFrame) cancelAnimationFrame(swapFrame);
        swapFrame = requestAnimationFrame(swapSkinLayers);
      }
    };

    const unsubPrefs = prefs.subscribe(update);
    const unsubRt = runtime.subscribe(update);
    update();

    return () => {
      clearTimeout(bannerTimer);
      if (swapFrame) cancelAnimationFrame(swapFrame);
      unsubPrefs();
      unsubRt();
      seam.remove();
      frame.remove();
      berserkBanner.remove();
      blueprint.remove();
      lineart.remove();
      scan.remove();
    };
  }, "dsh-eva-skins: workbench backdrop");
}
