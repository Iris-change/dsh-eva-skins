// 四套通透深色 NERV 总部工作台主题引擎（含零号机深海战术钴蓝 + 冰蓝发光线稿）
// 使用 DSH 原生 ctx.theme.register / setTheme（先注册新主题再注销旧主题，切机体零闪烁）

import { ASSET_PREFIX, getUnit, UNIT_KEYS, UNITS } from "../shared/units.js";

const ASSET_BASE = ASSET_PREFIX || "/eva-skins-assets";

const mix = (color, pct) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

// ── 静态色阶推导 ──────────────────────────────────────────────
// DSH 原生组件（按钮、气泡、输入框、菜单、代码块）大量直接读取
// --dsw-static-neutral-* / --dsw-static-neutral-bluish-* / --dsw-static-blue-* /
// --dsw-static-deepseek-*；只覆盖 --dsw-alias-* 时整屏仍是原生灰蓝，
// 这里按每台机体的 bg / layer1~3 / text 折叠出完整色阶，让四套配色真正铺满全屏。
const HEX_RE = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

function hexToRgb(hex) {
  const raw = typeof hex === "string" ? hex.trim() : "";
  if (!HEX_RE.test(raw)) return null;
  let body = raw.slice(1);
  if (body.length === 3) body = body.split("").map((c) => c + c).join("");
  const num = Number.parseInt(body, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(rgb) {
  const part = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${part(rgb[0])}${part(rgb[1])}${part(rgb[2])}`;
}

// t = 0 返回 from，t = 1 返回 to；任一色值非 hex 时原样返回 from（绝不产出非法 CSS）
function blend(from, to, t) {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  if (!a || !b) return from;
  const k = Math.max(0, Math.min(1, t));
  return rgbToHex([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]);
}

// 在一组 { at, color } 锚点上做分段线性插值
function sampleRamp(anchors, t) {
  if (!Array.isArray(anchors) || anchors.length === 0) return "#000000";
  if (t <= anchors[0].at) return anchors[0].color;
  for (let i = 1; i < anchors.length; i += 1) {
    const prev = anchors[i - 1];
    const cur = anchors[i];
    if (t <= cur.at) {
      const span = cur.at - prev.at;
      return span <= 0 ? cur.color : blend(prev.color, cur.color, (t - prev.at) / span);
    }
  }
  return anchors[anchors.length - 1].color;
}

export function buildStaticRamps(p) {
  // 中性阶：正文亮色 → 中间层 → 最深代码块底色（浅 → 深，与 DSH 原生方向一致）
  const neutral = [
    { at: 0.02, color: p.text },
    { at: 0.13, color: blend(p.text, p.textSecondary, 0.55) },
    { at: 0.22, color: p.textSecondary },
    { at: 0.4, color: p.textTertiary },
    { at: 0.57, color: p.textDimmed },
    { at: 0.74, color: p.layer3 },
    { at: 0.84, color: p.layer2 },
    { at: 0.92, color: p.layer1 },
    { at: 0.985, color: p.codeBlock },
  ];
  const neutralStops = [
    [50, 0.02],
    [100, 0.13],
    [150, 0.18],
    [200, 0.23],
    [250, 0.29],
    [300, 0.34],
    [400, 0.45],
    [500, 0.55],
    [550, 0.6],
    [600, 0.66],
    [700, 0.78],
    [800, 0.87],
    [850, 0.915],
    [900, 0.985],
  ];

  // 「带机体主色偏移」的蓝灰阶：整体混入 accent，暗端落到 layer/code 层
  const bluish = [
    { at: 0, color: blend(blend(p.text, "#ffffff", 0.45), p.accent, 0.05) },
    { at: 0.1, color: blend(p.text, p.accent, 0.06) },
    { at: 0.19, color: blend(p.textSecondary, p.accent, 0.07) },
    { at: 0.34, color: blend(p.textTertiary, p.accent, 0.09) },
    { at: 0.52, color: blend(p.textDimmed, p.accent, 0.1) },
    { at: 0.72, color: blend(p.layer3, p.accent, 0.12) },
    { at: 0.86, color: blend(p.layer2, p.accent, 0.14) },
    { at: 0.945, color: blend(p.layer1, p.accent, 0.12) },
    { at: 0.99, color: p.bg },
    { at: 1, color: blend(p.bg, "#000000", 0.52) },
  ];
  const bluishStops = [
    [0, 0],
    [50, 0.1],
    [60, 0.145],
    [75, 0.185],
    [100, 0.24],
    [150, 0.3],
    [200, 0.37],
    [300, 0.47],
    [400, 0.56],
    [500, 0.64],
    [600, 0.72],
    [700, 0.8],
    [750, 0.845],
    [800, 0.885],
    [850, 0.915],
    [875, 0.935],
    [900, 0.955],
    [950, 0.99],
    [1000, 1],
  ];

  const out = {};
  for (const [stop, at] of neutralStops) out[`--dsw-static-neutral-${stop}`] = sampleRamp(neutral, at);
  for (const [stop, at] of bluishStops) out[`--dsw-static-neutral-bluish-${stop}`] = sampleRamp(bluish, at);

  // 主色阶：blue = 机体装甲色（按钮/链接/进度条），deepseek = 机体标识色（强调/高亮）
  const blue = [
    ["50", blend(p.accentDeep, p.bg, 0.62)],
    ["50p", blend(p.accentDeep, p.bg, 0.62)],
    ["75", blend(p.accentDeep, p.bg, 0.48)],
    ["100", blend(p.accentDeep, p.bg, 0.32)],
    ["300", blend(p.accent, p.accentHot, 0.58)],
    ["400", p.accentHot],
    ["450", blend(p.accent, p.accentHot, 0.36)],
    ["500", p.accent],
    ["600", blend(p.accent, p.bg, 0.2)],
    ["800", blend(p.accent, p.bg, 0.52)],
    ["900", p.accentDeep],
    ["950", blend(p.accentDeep, p.bg, 0.55)],
  ];
  for (const [stop, color] of blue) out[`--dsw-static-blue-${stop}`] = color;

  const deepseek = [
    ["50", blend(p.bg, p.marking, 0.16)],
    ["100", blend(p.bg, p.marking, 0.26)],
    ["200", blend(p.bg, p.marking, 0.42)],
    ["300", blend(p.marking, "#ffffff", 0.42)],
    ["400", p.markingHot],
    ["450", blend(p.marking, p.markingHot, 0.45)],
    ["500", p.marking],
    ["600", blend(p.marking, p.bg, 0.18)],
    ["800", blend(p.marking, p.bg, 0.55)],
    ["900", blend(p.marking, p.bg, 0.72)],
  ];
  for (const [stop, color] of deepseek) out[`--dsw-static-deepseek-${stop}`] = color;

  return out;
}

export function buildFontCss(assetBase = ASSET_BASE) {
  return `
@font-face{font-family:"Unit02 Mincho";src:url("${assetBase}/fonts/unit02-mincho-black.woff2") format("woff2");font-weight:900;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Condensed";src:url("${assetBase}/fonts/barlow-condensed-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Condensed";src:url("${assetBase}/fonts/barlow-condensed-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Mono";src:url("${assetBase}/fonts/share-tech-mono-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"EVA DSEG7";src:url("${assetBase}/fonts/DSEG7Classic-BoldItalic.ttf") format("truetype");font-weight:700;font-style:italic;font-display:swap}
`;
}

export function buildThemeTokens(unit) {
  const p = unit.palette;
  return {
    // 核心表面层级（通透有层次，不死黑）
    "--dsw-alias-bg-base": p.bg,
    "--dsw-alias-bg-document-preview": p.bg,
    "--dsw-alias-bg-document-selection": mix(p.accent, 34),
    "--dsw-alias-bg-layer-1": p.layer1,
    "--dsw-alias-bg-layer-2": p.layer2,
    "--dsw-alias-bg-layer-3": p.layer3,
    "--dsw-alias-bg-overlay": p.overlay,
    "--dsw-alias-bg-module-platform": p.layer2,
    "--dsw-alias-bg-multi-select": p.layer3,
    "--dsw-alias-bg-mask-drop": mix(p.bg, 82),
    "--dsw-alias-bg-skeleton": mix(p.marking, 10),
    // 边框层级
    "--dsw-alias-border-inverted": p.borderL1,
    "--dsw-alias-border-inverted2": p.borderL2,
    "--dsw-alias-border-l1": p.borderL1,
    "--dsw-alias-border-l2": p.borderL2,
    "--dsw-alias-border-l2-darkmode-thin": p.borderL1,
    "--dsw-alias-border-l3": p.borderL3,
    "--dsw-alias-border-l4": p.borderL4,
    // 品牌与按钮
    "--dsw-alias-brand-primary": p.accent,
    "--dsw-alias-brand-primary-invert": p.text,
    "--dsw-alias-brand-text": "#FFFFFF",
    "--dsw-alias-button-primary-fill": p.accent,
    "--dsw-alias-button-primary-hover": p.accentHot,
    "--dsw-alias-button-primary-dimmed": p.accentDeep,
    "--dsw-alias-button-contrast-fill": p.text,
    "--dsw-alias-button-elevated-fill": p.layer3,
    "--dsw-alias-button-floating-fill": p.layer2,
    "--dsw-alias-button-floating-hover": p.layer3,
    "--dsw-alias-button-ghost-active-fill": mix(p.accent, 22),
    "--dsw-alias-button-ghost-active-hover": mix(p.accent, 32),
    "--dsw-alias-button-ghost-active-border": p.borderL3,
    "--dsw-alias-button-info-fill": p.marking,
    "--dsw-alias-button-info-hover": p.markingHot,
    "--dsw-alias-button-tool-bar-fill": mix(p.layer3, 66),
    "--dsw-alias-button-tool-bar-hover": mix(p.layer3, 92),
    // 交互态
    "--dsw-alias-interactive-bg-hover": mix(p.tint, 9),
    "--dsw-alias-interactive-bg-active": mix(p.tint, 18),
    "--dsw-alias-interactive-bg-hover-accent": mix(p.tint, 26),
    "--dsw-alias-interactive-bg-hover-solid": p.layer3,
    // 文字色阶（保证高对比阅读清晰度）
    "--dsw-alias-label-primary": p.text,
    "--dsw-alias-label-primary-bluish": p.text,
    "--dsw-alias-label-primary-dimmed": p.textSecondary,
    "--dsw-alias-label-primary-foreground": p.bg,
    "--dsw-alias-label-primary-inverted": p.bg,
    "--dsw-alias-label-secondary": p.textSecondary,
    "--dsw-alias-label-tertiary": p.textTertiary,
    "--dsw-alias-label-caption": p.textTertiary,
    "--dsw-alias-label-dimmed": p.textDimmed,
    "--dsw-alias-label-document-preview": p.textSecondary,
    "--dsw-alias-menu-icon": p.textSecondary,
    "--dsw-alias-link": p.markingHot,
    // 代码块与 Markdown
    "--dsw-alias-markdown-code-block": p.codeBlock,
    "--dsw-alias-markdown-code-block-banner": p.codeBanner,
    "--dsw-alias-markdown-inline-code": mix(p.marking, 13),
    "--dsw-alias-markdown-citation": p.layer3,
    "--dsw-alias-markdown-tag": p.layer3,
    "--dsw-alias-markdown-placeholder": p.layer2,
    "--dsw-alias-markdown-code-segment-selected": p.layer3,
    "--dsw-alias-markdown-code-segment-unselected": p.layer1,
    // 状态语义
    "--dsw-alias-state-business-primary": p.marking,
    "--dsw-alias-state-business-tertiary": p.accentDeep,
    "--dsw-alias-state-done-primary": p.amber,
    "--dsw-alias-state-error-primary": p.redHot,
    "--dsw-alias-state-error-secondary": p.redHot,
    "--dsw-alias-state-idle-primary": p.textDimmed,
    "--dsw-alias-state-success-primary": p.green,
    "--dsw-alias-state-success-secondary": p.greenHot,
    "--dsw-alias-state-success-tertiary": p.greenDeep,
    "--dsw-alias-state-warn-label": p.amber,
    "--dsw-alias-state-warn-primary": p.amber,
    "--dsw-alias-state-warn-secondary": p.amber,
    // 具体组件表面
    "--dsw-specific-sidebar-fill": p.sidebar,
    "--dsw-specific-sidebar-wash-top": mix(p.accent, 8),
    "--dsw-specific-sidebar-wash-bottom": mix(p.marking, 7),
    "--dsw-specific-sidebar-nav-item-active": mix(p.accent, 24),
    "--dsw-specific-sidebar-nav-item-active-accent": p.marking,
    "--dsw-specific-bubble": p.layer2,
    "--dsw-specific-bubble-highlight": p.layer3,
    "--dsw-specific-input-major": p.layer1,
    "--dsw-specific-login-input": p.codeBlock,
    "--dsw-specific-selector": p.layer2,
    "--dsw-specific-menu": mix(p.layer1, 96),
    "--dsw-menu-surface-fill": mix(p.layer1, 96),
    "--dsw-alias-menu-group-header-fill": mix(p.bg, 94),
    "--dsw-specific-tip": p.layer3,
    "--dsw-alias-toast-bg": p.layer3,
    "--dsw-alias-toast-label": p.text,
    "--dsw-alias-tooltip-bg": p.layer3,
    "--dsw-alias-switch-thumb": p.marking,
    // 宿主焦点环：用机体标记色会变荧光方框，用中性色仍会留一圈浅框，这里直接置空。
    // 键盘导航时改用我们自己的 :focus-visible 样式（见 ui.css 末尾）补偿。
    "--dsw-focus-ring-color": "transparent",
    "--dsw-alias-scrollbar-bg-l1": mix(p.accent, 18),
    "--dsw-alias-scrollbar-bg-l2": mix(p.accent, 34),
    "--dsw-alias-scrollbar-hover-l1": mix(p.accent, 38),
    "--dsw-alias-scrollbar-hover-l2": mix(p.accent, 58),
    // 装甲斜切角几何
    "--dsw-radius-xs": "1px",
    "--dsw-radius-sm": "2px",
    "--dsw-radius-md": "3px",
    "--dsw-radius-lg": "4px",
    "--dsw-radius-xl": "6px",
    "--dsw-corner-shape": "bevel",
    // DSH 原生静态色阶：补齐后按钮、气泡、输入框、菜单与代码块才会跟着机体配色走
    ...buildStaticRamps(p),
    // 本插件专属自定义变量（供胶囊浮窗、五大 NERV HUD、背景层读取）
    ...buildSkinVars(p),
  };
}

// 独立皮肤变量表：除了随 tokens 注册，还会单独写进 <style> 与根节点内联样式，
// 避免宿主 ui-theme 水合后把自定义变量一起清掉（见 installThemeEngine.paintSkinVars）
export function buildSkinVars(p) {
  return {
    "--evsk-bg": p.bg,
    "--evsk-layer1": p.layer1,
    "--evsk-layer2": p.layer2,
    "--evsk-layer3": p.layer3,
    "--evsk-sidebar": p.sidebar,
    "--evsk-sidebar-glow": p.sidebarGlow,
    "--evsk-sidebar-glow2": p.sidebarGlow2,
    "--evsk-sidebar-edge": p.sidebarEdge,
    "--evsk-accent": p.accent,
    "--evsk-accent-hot": p.accentHot,
    "--evsk-accent-deep": p.accentDeep,
    "--evsk-marking": p.marking,
    "--evsk-marking-hot": p.markingHot,
    "--evsk-amber": p.amber,
    "--evsk-green": p.green,
    "--evsk-green-hot": p.greenHot,
    "--evsk-green-deep": p.greenDeep,
    "--evsk-red-hot": p.redHot,
    "--evsk-text": p.text,
    "--evsk-text-sec": p.textSecondary,
    "--evsk-text-ter": p.textTertiary,
    "--evsk-border-l1": p.borderL1,
    "--evsk-border-l2": p.borderL2,
    "--evsk-border-l3": p.borderL3,
    "--evsk-border-l4": p.borderL4,
    "--evsk-glow": p.glowHex,
  };
}

// 变量名清单（皮肤切到 off 时需要把内联声明整体撤掉，否则会残留上一台机体的配色）
const SKIN_VAR_KEYS = Object.freeze(Object.keys(buildSkinVars(getUnit("asuka").palette)));

export function installThemeEngine(ctx, prefs, runtime) {
  let active = null;
  let disposed = false;
  let retryTimer = 0;
  let retries = 0;
  let uiThemeForm = null;

  try {
    uiThemeForm = ctx?.configForms?.get?.("ui-theme") ?? null;
  } catch {
    uiThemeForm = null;
  }

  // 全局注入字体（插件生命周期常驻）
  ctx.effect(() => {
    const tag = document.createElement("style");
    tag.dataset.plugin = "dsh-eva-skins";
    tag.dataset.evskFonts = "1";
    tag.textContent = buildFontCss(ASSET_BASE);
    document.head.appendChild(tag);
    return () => tag.remove();
  }, "dsh-eva-skins: fonts");

  // ── 自定义变量独立注入（--evsk-* 绝不依赖主题 tokens） ──
  // 宿主 ui-theme 在插件初始化之后异步水合偏好并 setTheme，会连带重置
  // theme.register 注入的 tokens；--evsk-* 一旦丢失，胶囊 / 电池 / MAGI 里的
  // var() 全部计算为无效值（透明）。这里三重写入互为兜底：
  //   ① 常驻 <style data-evsk-vars>（被移除即重挂）
  //   ② documentElement 内联自定义属性（优先级最高，宿主改根节点也压不掉）
  //   ③ 1500ms 自愈巡检，任一层丢失就地补齐
  let varsTag = null;
  let paintedUnit = null;

  const ensureVarsTag = () => {
    if (!varsTag) {
      varsTag = document.createElement("style");
      varsTag.dataset.plugin = "dsh-eva-skins";
      varsTag.dataset.evskVars = "1";
    }
    if (!varsTag.isConnected) document.head.appendChild(varsTag);
    return varsTag;
  };

  const clearSkinVars = () => {
    const root = document.documentElement;
    if (root) {
      for (const key of SKIN_VAR_KEYS) root.style.removeProperty(key);
    }
    if (varsTag) {
      varsTag.textContent = "";
      varsTag.remove();
    }
    paintedUnit = null;
  };

  const paintSkinVars = (unit) => {
    if (!unit) {
      clearSkinVars();
      return;
    }
    const vars = buildSkinVars(unit.palette);
    const css = `:root{${Object.entries(vars)
      .map(([key, value]) => `${key}:${value};`)
      .join("")}}`;
    const tag = ensureVarsTag();
    const root = document.documentElement;
    // 幂等快路径：--evsk-* 只跟机体走，改参数时没必要重写 <style>
    // （<style> 文本一变，浏览器要把整张样式表重新解析并重算所有节点样式）
    if (
      paintedUnit === unit &&
      tag.isConnected &&
      tag.textContent === css &&
      root &&
      root.style.getPropertyValue("--evsk-accent") === vars["--evsk-accent"]
    ) {
      return;
    }
    if (tag.textContent !== css) tag.textContent = css;
    if (root) {
      for (const [key, value] of Object.entries(vars)) root.style.setProperty(key, value);
    }
    paintedUnit = unit;
  };

  const varsHealthy = (unit) => {
    if (!unit) return true;
    if (paintedUnit !== unit) return false;
    if (!varsTag?.isConnected) return false;
    const root = document.documentElement;
    return Boolean(root && root.style.getPropertyValue("--evsk-accent"));
  };

  const getHostPreference = () => {
    const pref = uiThemeForm?.getSnapshot?.()?.value?.preference;
    return pref === "light" || pref === "dark" || pref === "system" ? pref : "system";
  };

  // 只写「真的变了」的 DOM：属性与自定义属性的重复写入同样会触发样式重算，
  // 滑块拖动时每秒几十次会直接掉帧。
  const setAttr = (root, name, value) => {
    if (value === null) {
      if (root.hasAttribute(name)) root.removeAttribute(name);
    } else if (root.getAttribute(name) !== value) {
      root.setAttribute(name, value);
    }
  };
  const setRootVar = (root, name, value) => {
    if (root.style.getPropertyValue(name) !== value) root.style.setProperty(name, value);
  };

  const applyVisualParams = () => {
    const s = prefs.get();
    const r = runtime.get();
    const root = document.documentElement;
    if (!root) return;
    if (disposed || s.skin === "off") {
      setAttr(root, "data-evsk-skin", null);
      setAttr(root, "data-evsk-berserk", null);
      setAttr(root, "data-unit02", null);
      setAttr(root, "data-unit02-set", null);
      root.style.removeProperty("--evsk-lineart-op");
      root.style.removeProperty("--evsk-blueprint-op");
      root.style.removeProperty("--evsk-scanline-op");
      return;
    }
    setAttr(root, "data-evsk-skin", s.skin);
    // 兼容旧 CSS / 外部脚本检测属性
    setAttr(root, "data-unit02", "on");
    setAttr(root, "data-unit02-set", s.skin);
    setAttr(root, "data-evsk-berserk", s.hudBerserk && (s.manualBerserk || r.effortBerserk) ? "on" : null);
    setRootVar(root, "--evsk-lineart-op", String(s.lineartOpacity / 100));
    setRootVar(root, "--evsk-blueprint-op", s.hudBlueprint ? String(s.blueprintOpacity / 100) : "0");
    setRootVar(root, "--evsk-scanline-op", String(s.scanlineOpacity / 100));
  };

  const retract = (entry) => {
    try {
      entry.dispose?.();
    } catch {
      /* already disposed */
    }
  };

  const activateUnit = (unit, force = false) => {
    if (!force && active?.unit === unit) {
      // 参数变化走这条快路径：只刷视觉参数，变量层保持不动
      applyVisualParams();
      if (!varsHealthy(unit)) paintSkinVars(unit);
      return;
    }
    clearTimeout(retryTimer);
    let dispose = null;
    if (ctx?.theme?.register) {
      try {
        dispose = ctx.theme.register({
          id: unit.themeId,
          colorScheme: "dark",
          tokens: buildThemeTokens(unit),
        });
      } catch (err) {
        if (retries++ < 40) {
          retryTimer = setTimeout(() => {
            if (prefs.get().skin === unit.key) activateUnit(unit);
          }, 250);
        } else {
          console.warn("[dsh-eva-skins] theme.register failed", err);
        }
        return;
      }
    }
    retries = 0;
    const prev = active;
    active = { unit, dispose };
    applyVisualParams();
    paintSkinVars(unit);

    if (ctx?.theme?.setTheme) {
      try {
        if (ctx.theme.getTheme?.()?.preference !== unit.themeId) {
          ctx.theme.setTheme(unit.themeId);
        }
      } catch (err) {
        console.warn("[dsh-eva-skins] theme.setTheme failed", err);
      }
    }
    if (prev) retract(prev);
    try {
      window.dispatchEvent(
        new CustomEvent("unit02:change", { detail: { enabled: true, skin: unit.key, unitId: unit.id } }),
      );
    } catch {
      /* ignore */
    }
  };

  const deactivate = () => {
    clearTimeout(retryTimer);
    applyVisualParams();
    clearSkinVars();
    if (!active) return;
    const prev = active;
    active = null;
    if (ctx?.theme?.setTheme) {
      try {
        ctx.theme.setTheme(getHostPreference());
      } catch {
        /* ignore */
      }
    }
    retract(prev);
    try {
      window.dispatchEvent(
        new CustomEvent("unit02:change", { detail: { enabled: false, skin: "off", unitId: null } }),
      );
    } catch {
      /* ignore */
    }
  };

  // 切机体是「重活」：theme.register + setTheme 会让宿主把全部 --dsw-* 变量重铺一遍，
  // 再加上四个 HUD / 设置面板重渲染，落在点击事件里就是一次 100ms 级的长任务。
  // 这里把轻量的视觉参数同步刷掉，重活推到下一帧执行（同帧连点只会跑最后一次）。
  let themeFrame = 0;
  let lastThemeSkin = null;
  const runThemeApply = () => {
    themeFrame = 0;
    if (disposed) return;
    const cur = prefs.get();
    if (cur.skin === "off") deactivate();
    else activateUnit(getUnit(cur.skin));
  };
  const reconcile = () => {
    const s = prefs.get();
    applyVisualParams();
    if (s.skin === lastThemeSkin) return;
    lastThemeSkin = s.skin;
    if (typeof requestAnimationFrame === "function") {
      if (themeFrame) cancelAnimationFrame(themeFrame);
      themeFrame = requestAnimationFrame(runThemeApply);
    } else {
      setTimeout(runThemeApply, 0);
    }
  };

  ctx.effect(() => {
    const unsubPrefs = prefs.subscribe(reconcile);
    const unsubRt = runtime.subscribe(applyVisualParams);
    reconcile();
    return () => {
      disposed = true;
      unsubPrefs();
      unsubRt();
      if (themeFrame) cancelAnimationFrame(themeFrame);
      themeFrame = 0;
      deactivate();
    };
  }, "dsh-eva-skins: theme reconcile");

  // 宿主切回原生外观（ui-theme 水合完成 / 用户在设置里改了主题）时，
  // 只要皮肤仍开启就立刻把机体主题锁回去，并重绘独立的 --evsk-* 变量
  const lockHostTheme = (unit) => {
    if (!ctx?.theme?.setTheme) return;
    try {
      const info = ctx.theme.getTheme?.();
      const known = !Array.isArray(info?.themes) || info.themes.some((item) => item.id === unit.themeId);
      if (known && info?.preference !== unit.themeId) ctx.theme.setTheme(unit.themeId);
    } catch {
      /* 宿主主题暂不可写，交给下方 1500ms 自愈巡检 */
    }
  };

  ctx.effect(() => {
    if (typeof ctx.on !== "function") return undefined;
    const onThemeChange = () => {
      const s = prefs.get();
      if (disposed || s.skin === "off") return;
      const unit = active?.unit ?? getUnit(s.skin);
      applyVisualParams();
      paintSkinVars(unit);
      // 延到微任务再锁主题，避免与宿主本次水合写同一个 store 互相覆盖
      queueMicrotask(() => {
        if (!disposed && prefs.get().skin === unit.key) lockHostTheme(unit);
      });
    };
    return ctx.on("theme/change", onThemeChange);
  }, "dsh-eva-skins: theme change guard");

  // 1500ms 自愈巡检：<style> 被移除 / 内联变量被清 / 主题注册表被宿主清空 / 外观被改回原生
  ctx.effect(() => {
    const timer = setInterval(() => {
      const s = prefs.get();
      if (s.skin === "off") return;
      const unit = getUnit(s.skin);
      if (!varsHealthy(unit)) paintSkinVars(unit);
      let info = null;
      try {
        info = ctx.theme?.getTheme?.();
      } catch {
        info = null;
      }
      const registered = !Array.isArray(info?.themes) || info.themes.some((item) => item.id === unit.themeId);
      if (!registered) {
        activateUnit(unit, true);
        return;
      }
      lockHostTheme(unit);
    }, 1500);
    return () => clearInterval(timer);
  }, "dsh-eva-skins: theme self-heal");

  return {
    units: UNIT_KEYS.map((k) => UNITS[k]),
    getSkin: () => prefs.get().skin,
    setSkin: (skin) => prefs.set("skin", skin),
  };
}
