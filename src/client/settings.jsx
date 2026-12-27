// DSH 原生设置面板（Settings -> General -> EVA 驾驶员驾驶舱）
// 与对话台「胶囊战术浮窗」共用同一套 prefs.store & configForms 持久化，两边改动实时同步。

import React from "react";
import { ASSET_PREFIX, UNIT_KEYS, UNITS } from "../shared/units.js";
import { requestReplayCinema, useStorePick } from "./store.js";
import { OpacitySliderRow } from "./opacity-slider.jsx";

const ASSET_BASE = ASSET_PREFIX || "/eva-skins-assets";

function Toggle({ checked, onChange, disabled, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      className={`evsk-switch${checked ? " is-on" : ""}`}
      onClick={() => onChange(!checked)}
    >
      <span className="evsk-switch-thumb" />
    </button>
  );
}

const BOOT_OPTIONS = [
  { id: "full", label: "完整剧场版 (20s)" },
  { id: "fast", label: "极速启动版 (4s)" },
  { id: "daily", label: "每日首次" },
  { id: "off", label: "关闭自动播放" },
];

export function makeSettingsPanel(prefs) {
  return function EvaSettingsPanel({ t }) {
    // 只订阅设置面板真正渲染的字段，避免额度/遥测等其他 prefs 变化带着整个面板重渲染
    const [skin, bootMode, lclOrangeRei, lclOrangeShinji, lclOrangeMari, lineartOpacity, blueprintOpacity, scanlineOpacity, hudBlueprint, autoConfirm, voice, sfx, hudBattery, hudMagi, telemetryShowCache, telemetryShowQuota, hudBerserk] =
      useStorePick(prefs.store, (s) => [
        s.skin,
        s.bootMode,
        s.lclOrangeRei,
        s.lclOrangeShinji,
        s.lclOrangeMari,
        s.lineartOpacity,
        s.blueprintOpacity,
        s.scanlineOpacity,
        s.hudBlueprint,
        s.autoConfirm,
        s.voice,
        s.sfx,
        s.hudBattery,
        s.hudMagi,
        s.telemetryShowCache,
        s.telemetryShowQuota,
        s.hudBerserk,
      ]);
    const state = {
      skin,
      bootMode,
      lclOrangeRei,
      lclOrangeShinji,
      lclOrangeMari,
      lineartOpacity,
      blueprintOpacity,
      scanlineOpacity,
      hudBlueprint,
      autoConfirm,
      voice,
      sfx,
      hudBattery,
      hudMagi,
      telemetryShowCache,
      telemetryShowQuota,
      hudBerserk,
    };
    const isOff = state.skin === "off";
    const allLclOrange = Boolean(state.lclOrangeRei && state.lclOrangeShinji && state.lclOrangeMari);
    const tr = (k, fb) => (t ? t(k) || fb : fb);

    return (
      <div className="evsk-settings">
        <div className="evsk-settings-head">
          <div className="evsk-settings-head-text">
            <div className="evsk-settings-title">{tr("settings.title", "EVA 驾驶员驾驶舱")}</div>
            <div className="evsk-settings-desc">
              {tr("settings.desc", "四位驾驶员深色战术工作台，支持对话台胶囊实时微调与原创开机动画。")}
            </div>
          </div>
          <div className="evsk-settings-actions">
            <button
              type="button"
              className="evsk-btn"
              disabled={isOff}
              onClick={() => requestReplayCinema("full")}
            >
              {tr("settings.replay", "重播开机动画")}
            </button>
            <button
              type="button"
              className="evsk-btn evsk-btn-ghost"
              disabled={isOff}
              onClick={() => requestReplayCinema("fast")}
            >
              {tr("settings.replayFast", "极速预览 (4s)")}
            </button>
          </div>
        </div>

        {/* 机体选择卡片组 */}
        <div className="evsk-settings-section">
          <div className="evsk-settings-label">{tr("settings.unit", "当前机体")}</div>
          <div className="evsk-unit-grid" role="radiogroup" aria-label="EVA 机体皮肤">
            {UNIT_KEYS.map((key) => {
              const u = UNITS[key];
              const active = state.skin === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`evsk-unit-card${active ? " is-active" : ""}`}
                  style={{ "--card-accent": u.palette.accent, "--card-mark": u.palette.marking }}
                  onClick={() => React.startTransition(() => prefs.set("skin", key))}
                >
                  <img src={`${ASSET_BASE}/${u.assets.nervMark}`} alt="" className="evsk-unit-card-icon" />
                  <span className="evsk-unit-card-info">
                    <strong>
                      {u.id} · {u.pilotZh}
                    </strong>
                    <small>{u.shortSub}</small>
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              role="radio"
              aria-checked={isOff}
              className={`evsk-unit-card evsk-unit-card-off${isOff ? " is-active" : ""}`}
              onClick={() => React.startTransition(() => prefs.set("skin", "off"))}
            >
              <span className="evsk-unit-card-info">
                <strong>OFF · 默认主题</strong>
                <small>一键恢复 DSH 原生外观</small>
              </span>
            </button>
          </div>
        </div>

        {/* 开机动画防疲劳模式 */}
        <div className={`evsk-settings-row${isOff ? " is-dim" : ""}`}>
          <div className="evsk-settings-row-text">
            <div className="evsk-settings-label">{tr("settings.bootMode", "开机动画模式")}</div>
            <div className="evsk-settings-desc">{tr("settings.bootMode.desc", "防疲劳可切极速版或每日首次")}</div>
          </div>
          <div className="evsk-seg-group">
            {BOOT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={isOff}
                className={`evsk-seg-btn${state.bootMode === opt.id ? " is-on" : ""}`}
                onClick={() => prefs.set("bootMode", opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* LCL 经典橙色注入（按角色独立开关） */}
        <div className={`evsk-settings-row${isOff ? " is-dim" : ""}`}>
          <div className="evsk-settings-row-text">
            <div className="evsk-settings-label">{tr("settings.lclOrange", "LCL 橙色注入")}</div>
            <div className="evsk-settings-desc">{tr("settings.lclOrange.desc", "02 明日香默认为橙色，可为其余角色分别开启经典 LCL 橙色注入")}</div>
          </div>
          <div className="evsk-seg-group">
            <button
              type="button"
              disabled={isOff}
              aria-pressed={allLclOrange}
              className={`evsk-seg-btn evsk-seg-btn-lcl${allLclOrange ? " is-on" : ""}`}
              onClick={() => {
                const next = !allLclOrange;
                const patch = { lclOrangeRei: next, lclOrangeShinji: next, lclOrangeMari: next };
                if (typeof prefs.setMany === "function") prefs.setMany(patch);
                else for (const [k, v] of Object.entries(patch)) prefs.set(k, v);
              }}
            >
              全员
            </button>
            {[
              ["lclOrangeRei", "00 绫波丽"],
              ["lclOrangeShinji", "01 碇真嗣"],
              ["lclOrangeMari", "08 真希波"],
            ].map(([key, lab]) => (
              <button
                key={key}
                type="button"
                disabled={isOff}
                aria-pressed={Boolean(state[key])}
                className={`evsk-seg-btn evsk-seg-btn-lcl${state[key] ? " is-on" : ""}`}
                onClick={() => prefs.set(key, !state[key])}
              >
                {lab}
              </button>
            ))}
          </div>
        </div>

        {/* 视觉微调滑块 */}
        <div className={`evsk-settings-sliders${isOff ? " is-dim" : ""}`}>
          {[
            { key: "lineartOpacity", label: tr("settings.lineartOpacity", "人物线稿透明度"), min: 0, max: 50, suf: "%" },
            { key: "blueprintOpacity", label: tr("settings.blueprintOpacity", "NERV 蓝图浓度"), min: 0, max: 100, suf: "%" },
            { key: "scanlineOpacity", label: tr("settings.scanlineOpacity", "CRT 扫描线强度"), min: 0, max: 100, suf: "%" },
          ].map((sl) => (
            <OpacitySliderRow
              key={sl.key}
              prefs={prefs}
              fieldKey={sl.key}
              storeValue={state[sl.key]}
              min={sl.min}
              max={sl.max}
              label={sl.label}
              suffix={sl.suf}
              disabled={isOff}
              className="evsk-slider-row"
              active={sl.key !== "blueprintOpacity" || state.hudBlueprint}
            />
          ))}
        </div>

        {/* 独立开关列表 */}
        <div className={`evsk-settings-toggles${isOff ? " is-dim" : ""}`}>
          {[
            { key: "autoConfirm", label: tr("settings.autoConfirm", "确认卡 1.2 秒自动通过"), desc: tr("settings.autoConfirm.desc", "") },
            { key: "voice", label: tr("settings.voice", "日语系统播报"), desc: tr("settings.voice.desc", "") },
            { key: "sfx", label: tr("settings.sfx", "WebAudio 工业音效"), desc: tr("settings.sfx.desc", "") },
            { key: "hudBattery", label: tr("settings.hudBattery", "活动限界 / 电量仪表"), desc: tr("settings.hudBattery.desc", "") },
            { key: "hudMagi", label: tr("settings.hudMagi", "MAGI 遥测胶囊"), desc: tr("settings.hudMagi.desc", "") },
            { key: "telemetryShowCache", label: tr("settings.telemetryShowCache", "顶栏显示缓存命中率"), desc: tr("settings.telemetryShowCache.desc", "") },
            { key: "telemetryShowQuota", label: tr("settings.telemetryShowQuota", "顶栏显示剩余额度"), desc: tr("settings.telemetryShowQuota.desc", "") },
            { key: "hudBerserk", label: tr("settings.hudBerserk", "暴走模式联动 (400%)"), desc: tr("settings.hudBerserk.desc", "") },
            { key: "hudBlueprint", label: tr("settings.hudBlueprint", "NERV 工程蓝图背景层"), desc: tr("settings.hudBlueprint.desc", "") },
          ].map((item) => (
            <div key={item.key} className="evsk-settings-row">
              <div className="evsk-settings-row-text">
                <div className="evsk-settings-label">{item.label}</div>
                {item.desc ? <div className="evsk-settings-desc">{item.desc}</div> : null}
              </div>
              <Toggle
                checked={Boolean(state[item.key])}
                disabled={isOff}
                label={item.label}
                onChange={(val) => prefs.set(item.key, val)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };
}
