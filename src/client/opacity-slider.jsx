// 视觉透明度滑块（胶囊战术浮窗 / 设置面板共用）
// 拖动时只临时覆盖目标图层的 CSS 变量，保留机体专属的 opacity 倍率：
//   · 不碰 :root 变量——写自定义属性会让整份文档重新计算样式，拖起来必卡；
//   · 拖动期间临时关掉该层的 opacity transition，避免每一帧都重启一次过渡动画；
//   · 每帧最多一次写入（rAF 合并）。
// 松手才回写 prefs（一次 store 通知 + 一次宿主配置写），面板不再跟着每帧重渲染。

import React from "react";

const LAYER_OF = Object.freeze({
  lineartOpacity: ".evsk-lineart",
  blueprintOpacity: ".evsk-blueprint",
  scanlineOpacity: ".evsk-scan",
});

const VAR_OF = Object.freeze({
  lineartOpacity: "--evsk-lineart-op",
  blueprintOpacity: "--evsk-blueprint-op",
  scanlineOpacity: "--evsk-scanline-op",
});

function layerEl(fieldKey) {
  const sel = LAYER_OF[fieldKey];
  if (!sel || typeof document === "undefined") return null;
  return document.querySelector(sel);
}

export function OpacitySliderRow({
  prefs,
  fieldKey,
  storeValue,
  min,
  max,
  label,
  suffix = "%",
  disabled,
  className,
  active = true,
}) {
  const [draft, setDraft] = React.useState(storeValue);
  const drag = React.useRef(null);
  const draftRef = React.useRef(storeValue);
  const frameRef = React.useRef(0);

  // 外部更新由主题引擎同步根变量，滑块只同步草稿。
  React.useEffect(() => {
    if (drag.current) {
      drag.current.active = active;
      if (!active) drag.current.el?.style.removeProperty(VAR_OF[fieldKey]);
      return;
    }
    if (storeValue === draftRef.current) return;
    draftRef.current = storeValue;
    setDraft(storeValue);
  }, [storeValue, active, fieldKey]);

  React.useEffect(() => () => drag.current?.cleanup(), [fieldKey]);

  const schedulePaint = () => {
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const current = drag.current;
      if (current?.active) current.el?.style.setProperty(VAR_OF[fieldKey], String(draftRef.current / 100));
    });
  };

  const onChange = (e) => {
    const v = Math.min(max, Math.max(min, Number(e.target.value) || 0));
    draftRef.current = v;
    setDraft(v);
    if (drag.current) schedulePaint();
    else {
      prefs.set(fieldKey, v);
      prefs.flush();
    }
  };

  const endDrag = () => {
    if (!drag.current) return;
    // prefs.set 同步通知 theme.js，根变量生效后再撤掉预览。
    prefs.set(fieldKey, draftRef.current);
    drag.current?.cleanup();
    prefs.flush();
  };

  const beginDrag = () => {
    if (drag.current) return;
    const el = layerEl(fieldKey);
    const transition = el?.style.transition;
    const cleanup = () => {
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      if (el) {
        el.style.removeProperty(VAR_OF[fieldKey]);
        el.style.removeProperty("opacity");
        el.style.transition = transition;
      }
      drag.current = null;
    };
    drag.current = { el, active, cleanup };
    if (el) el.style.transition = "none";
    // 指针移出控件再松开也要收尾，否则 transition 会一直保持关闭、值也不会落盘
    window.addEventListener("pointerup", endDrag, { once: true });
    window.addEventListener("pointercancel", endDrag, { once: true });
  };

  return (
    <label className={className}>
      <span>
        {label} <b>{draft}{suffix}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        disabled={disabled}
        value={draft}
        onChange={onChange}
        onPointerDown={beginDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={beginDrag}
        onKeyUp={endDrag}
        onBlur={endDrag}
      />
    </label>
  );
}
