// DSH 原生品牌槽位（sidebar.brand.mark / sidebar.brand.name / conversation.hero.brand.mark）+ 侧栏底部快捷重播按钮
import React from "react";
import { ASSET_PREFIX, getUnit } from "../shared/units.js";
import { requestReplayCinema, useStore } from "./store.js";

const ASSET_BASE = ASSET_PREFIX || "/eva-skins-assets";

export function makeBrandMark(prefs) {
  return function EvaBrandMark({ size = 26 }) {
    const skin = useStore(prefs.store, (s) => s.skin);
    if (skin === "off") return null;
    const unit = getUnit(skin);
    const px = Math.max(20, Number(size) || 26);
    return (
      <span className="evsk-brand-mark" title={`${unit.nameEn} · ${unit.pilotZh}`}>
        <img
          src={`${ASSET_BASE}/${unit.assets.nervMark}`}
          alt={unit.nameEn}
          width={px}
          height={px}
          style={{ width: px, height: px, objectFit: "contain", display: "block" }}
        />
      </span>
    );
  };
}

export function makeBrandName(prefs) {
  return function EvaBrandName() {
    const skin = useStore(prefs.store, (s) => s.skin);
    if (skin === "off") return null;
    const unit = getUnit(skin);
    return (
      <span className="evsk-brand-name">
        <span className="evsk-brand-title">{unit.nameEn}</span>
        <span className="evsk-brand-sub">
          {unit.kanji} · {unit.pilotZh}
        </span>
      </span>
    );
  };
}

export function makeHeroBrandMark(prefs) {
  return function EvaHeroBrandMark() {
    const skin = useStore(prefs.store, (s) => s.skin);
    if (skin === "off") return null;
    const unit = getUnit(skin);
    return (
      <div className="evsk-hero-plate" aria-hidden="true">
        <div className="evsk-hero-top">
          <img
            src={`${ASSET_BASE}/${unit.assets.nervMark}`}
            alt=""
            className="evsk-hero-leaf"
          />
          <div className="evsk-hero-meta">
            <span className="evsk-hero-code">{unit.cage}</span>
            <span className="evsk-hero-pilot">
              {unit.pilotEn} // {unit.pilotRole}
            </span>
          </div>
          <span className="evsk-hero-num">{unit.id}</span>
        </div>
        <div className="evsk-hero-ja">{unit.heroJa}</div>
        <div className="evsk-hero-en">{unit.heroEn}</div>
      </div>
    );
  };
}

export function makeSidebarReplay(prefs) {
  return function EvaSidebarReplay({ t, wide }) {
    const skin = useStore(prefs.store, (s) => s.skin);
    if (skin === "off") return null;
    const label = t ? t("footer.replay") : "重播 EVA 开机动画";
    return (
      <button
        type="button"
        className={`evsk-sidebar-replay${wide ? " is-wide" : ""}`}
        title={label}
        aria-label={label}
        onClick={() => requestReplayCinema()}
      >
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M3.5 3.2L12.5 8L3.5 12.8V3.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="miter"
          />
          <path d="M13.5 3.2V12.8" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        {wide ? <span>REBOOT</span> : null}
      </button>
    );
  };
}
