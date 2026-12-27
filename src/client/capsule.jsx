// 对话台标志性「三标签胶囊战术浮窗」（挂载 conversation.input.left）
// 区别于管理员藏在设置页切机体的做法，在这里 1 秒完成：
//   Tab 1 [机体与模式]：四台机体（含原版真实小头像）+ 默认主题无闪切换 / 手动暴走(400%) / 重播开机 / 4s 极速 / 语音开关 / 更新检查
//   Tab 2 [资源与额度]：NERV 作战资源遥测驾驶舱（上下文 / 缓存命中 / 已消耗 & 剩余额度 / 回合与模型明细）
//   Tab 3 [战术微调]：人物线稿透明度 / NERV 蓝图浓度 / CRT 扫描线滑块 + 开机防疲劳四档 + 全模块独立开关

import React from "react";
import { createPortal } from "react-dom";
import { ASSET_PREFIX, getUnit, UNIT_KEYS, UNITS } from "../shared/units.js";
import { requestReplayCinema, useStore, useStorePick } from "./store.js";
import { liveSessions, readSession } from "./telemetry.js";
import { TelemetryCockpit, useTelemetryCollector } from "./telemetry-panel.jsx";
import { OpacitySliderRow } from "./opacity-slider.jsx";

const ASSET_BASE = ASSET_PREFIX || "/eva-skins-assets";
const UPD_KEY = "unit02-update";
const UPD_TTL = 6 * 60 * 60 * 1000;

function cmpVer(a, b) {
  const pa = String(a || "0").split(".");
  const pb = String(b || "0").split(".");
  for (let i = 0; i < 3; i++) {
    const na = parseInt(pa[i], 10) || 0;
    const nb = parseInt(pb[i], 10) || 0;
    if (na !== nb) return na > nb ? 1 : -1;
  }
  return 0;
}

export async function checkNpmUpdate(force = false) {
  try {
    const selfRes = await fetch("/eva-skins-version", { cache: "no-store" });
    const self = selfRes.ok ? (await selfRes.json())?.version || "0.0.0" : "0.0.0";
    if (!force) {
      const cachedRaw = localStorage.getItem(UPD_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.at < UPD_TTL && cached.self === self) {
          return cached;
        }
      }
    }
    const r = await fetch("https://registry.npmjs.org/dsh-eva-skins/latest", { cache: "no-store" });
    if (!r.ok) return { self, latest: self, hasUpdate: false, at: Date.now() };
    const latest = (await r.json())?.version || self;
    const info = { self, latest, hasUpdate: cmpVer(latest, self) > 0, at: Date.now() };
    localStorage.setItem(UPD_KEY, JSON.stringify(info));
    return info;
  } catch {
    return null;
  }
}

// 装甲挂在当前胶囊所属的卡片，避开编辑器和宿主测宽的工具行。
function ComposerFrame({ unit, onOpen }) {
  const badge = (part, label) => (
    <button
      type="button"
      className={`evsk-cmp-${part}`}
      aria-label={`${label} ${unit.unitLabel} · 切换驾驶员`}
      title={`${unit.pilotZh} · 切换驾驶员`}
      onClick={onOpen}
    >
      <span>UNIT</span>
      <b>{unit.id}</b>
    </button>
  );
  return (
    <div className="evsk-cmp-frame">
      {badge("armor", "机体")}
      <div className="evsk-cmp-rail" aria-hidden="true">
        <b>◆ MAGI</b><span>INPUT STAGE 03</span>
      </div>
      {badge("stamp", "钢印")}
    </div>
  );
}

export function makeCapsuleSwitcher(prefs, apiHooks = {}) {
  // 第三标签「战术微调」：只有切到该页时才挂载，并且只订阅调参页用到的字段
  function CapsuleTuneTab({ prefs, isOff }) {
    const [lineartOpacity, blueprintOpacity, scanlineOpacity, hudBlueprint, bootMode, lclOrangeRei, lclOrangeShinji, lclOrangeMari, hudBattery, hudMagi, telemetryShowCache, telemetryShowQuota, hudBerserk, autoConfirm, voice, sfx] =
      useStorePick(prefs.store, (s) => [
        s.lineartOpacity,
        s.blueprintOpacity,
        s.scanlineOpacity,
        s.hudBlueprint,
        s.bootMode,
        s.lclOrangeRei,
        s.lclOrangeShinji,
        s.lclOrangeMari,
        s.hudBattery,
        s.hudMagi,
        s.telemetryShowCache,
        s.telemetryShowQuota,
        s.hudBerserk,
        s.autoConfirm,
        s.voice,
        s.sfx,
      ]);
    const state = {
      lineartOpacity,
      blueprintOpacity,
      scanlineOpacity,
      hudBlueprint,
      bootMode,
      lclOrangeRei,
      lclOrangeShinji,
      lclOrangeMari,
      hudBattery,
      hudMagi,
      telemetryShowCache,
      telemetryShowQuota,
      hudBerserk,
      autoConfirm,
      voice,
      sfx,
    };
    const allLclOrange = Boolean(state.lclOrangeRei && state.lclOrangeShinji && state.lclOrangeMari);
    return (
      <div className="evsk-pod-body evsk-pod-tune">
        {/* 视觉实时滑块 */}
        {[
          { key: "lineartOpacity", label: "人物线稿透明度", min: 0, max: 50 },
          { key: "blueprintOpacity", label: "NERV 蓝图浓度", min: 0, max: 100 },
          { key: "scanlineOpacity", label: "CRT 扫描线强度", min: 0, max: 100 },
        ].map((sl) => (
          <OpacitySliderRow
            key={sl.key}
            prefs={prefs}
            fieldKey={sl.key}
            storeValue={state[sl.key]}
            min={sl.min}
            max={sl.max}
            label={sl.label}
            disabled={isOff}
            className="evsk-pod-slider"
            active={sl.key !== "blueprintOpacity" || state.hudBlueprint}
          />
        ))}

        {/* 开机动画模式速选 */}
        <div className="evsk-pod-mode-row">
          <span>开机节奏</span>
          <div className="evsk-pod-pills">
            {[
              ["full", "完整"],
              ["fast", "4s"],
              ["daily", "每日"],
              ["off", "关闭"],
            ].map(([id, lab]) => (
              <button
                key={id}
                type="button"
                disabled={isOff}
                className={`evsk-pod-pill${state.bootMode === id ? " is-on" : ""}`}
                onClick={() => prefs.set("bootMode", id)}
              >
                {lab}
              </button>
            ))}
          </div>
        </div>

        {/* LCL 经典橙色注入（按角色独立开关；02 明日香默认为橙色） */}
        <div className="evsk-pod-mode-row">
          <span title="按角色切换经典 LCL 橙色注入（02 明日香默认为橙色）">橙色注入</span>
          <div className="evsk-pod-pills">
            <button
              type="button"
              disabled={isOff}
              aria-pressed={allLclOrange}
              title="一键全选 / 取消全部角色的经典 LCL 橙色注入（02 明日香默认为橙色）"
              className={`evsk-pod-pill evsk-pod-pill-lcl${allLclOrange ? " is-on" : ""}`}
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
              ["lclOrangeRei", "00", "零号机 · 绫波丽"],
              ["lclOrangeShinji", "01", "初号机 · 碇真嗣"],
              ["lclOrangeMari", "08", "八号机 · 真希波"],
            ].map(([key, code, name]) => (
              <button
                key={key}
                type="button"
                disabled={isOff}
                aria-pressed={Boolean(state[key])}
                title={`${name}：${state[key] ? "经典 LCL 橙色注入已开启" : "当前为机体主题色（点击开启经典橙色 LCL 注入）"}`}
                className={`evsk-pod-pill evsk-pod-pill-lcl${state[key] ? " is-on" : ""}`}
                onClick={() => prefs.set(key, !state[key])}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* 模块微开关矩阵 */}
        <div className="evsk-pod-checks">
          {[
            ["hudBattery", "活动限界电量"],
            ["hudMagi", "MAGI 遥测"],
            ["telemetryShowCache", "顶栏缓存命中"],
            ["telemetryShowQuota", "顶栏剩余额度"],
            ["hudBerserk", "400% 暴走联动"],
            ["hudBlueprint", "NERV 工程蓝图"],
            ["autoConfirm", "1.2s 自动确认"],
            ["voice", "日语播报"],
            ["sfx", "工业音效"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              disabled={isOff}
              className={`evsk-pod-chk${state[key] ? " is-on" : ""}`}
              onClick={() => prefs.set(key, !state[key])}
            >
              <i />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="evsk-pod-foot">
          <button
            type="button"
            className="evsk-pod-reset"
            disabled={isOff}
            onClick={() => prefs.resetVisuals()}
          >
            重置视觉参数
          </button>
          <span className="evsk-pod-hint">Ctrl+Alt+U 开关 · J 重播</span>
        </div>
      </div>
    );
  }

  return function EvaCapsuleChip({ sessionId, useSession, useProjection, useChat, useDocumentViewport }) {
    // 只订阅胶囊外壳真正渲染的字段；不再整店订阅 prefs.store
    const [skin, manualBerserk, hudBerserk, voice, sfx] = useStorePick(prefs.store, (s) => [
      s.skin,
      s.manualBerserk,
      s.hudBerserk,
      s.voice,
      s.sfx,
    ]);
    const effortBerserk = useStore(liveSessions, () => readSession(sessionId).effortBerserk);
    const state = { skin, manualBerserk, hudBerserk, voice, sfx };
    // DSH 0.3 标准 prop：随窗口尺寸变化的文档视口（含滚动条扣除），替代手挂 window resize 监听
    const viewport = typeof useDocumentViewport === "function" ? useDocumentViewport() : null;
    const vpW = viewport?.width ?? window.innerWidth;
    const vpH = viewport?.height ?? window.innerHeight;

    // 即使顶栏 MAGI 开关被关闭，左下角胶囊仍持续保持遥测数据鲜活
    useTelemetryCollector({ sessionId, useSession, useProjection, useChat });

    const [open, setOpen] = React.useState(false);
    const [tab, setTab] = React.useState("units"); // "units" | "telemetry" | "tune"
    const [updateInfo, setUpdateInfo] = React.useState(null);
    const [copied, setCopied] = React.useState(false);
    const [pos, setPos] = React.useState({ left: 16, bottom: 72, maxH: 480 });
    const chipRef = React.useRef(null);
    const popRef = React.useRef(null);
    const [card, setCard] = React.useState(null);
    React.useLayoutEffect(() => {
      setCard(chipRef.current?.closest?.("[data-composer-card]") ?? null);
    }, [sessionId]);

    const isOff = state.skin === "off";
    const unit = isOff ? null : getUnit(state.skin);
    const berserkActive = !isOff && state.hudBerserk && (state.manualBerserk || effortBerserk);

    // 暴露给 window.unit02Skin.openPicker(tab?)
    React.useLayoutEffect(() => apiHooks.register?.(sessionId, chipRef.current, {
      openPicker(initialTab) {
        if (initialTab === "units" || initialTab === "telemetry" || initialTab === "tune") {
          setTab(initialTab);
        }
        setOpen(true);
      },
    }), [sessionId]);

    // 启动后 9 秒静默检查 npm 更新
    React.useEffect(() => {
      const timer = setTimeout(() => {
        checkNpmUpdate(false).then((info) => {
          if (info) setUpdateInfo(info);
        });
      }, 9000);
      return () => clearTimeout(timer);
    }, []);

    // 定位浮窗在输入框顶边正上方（不遮挡输入文字，同时防溢出视口）
    const updatePosition = React.useCallback(() => {
      const rect = chipRef.current?.getBoundingClientRect();
      if (!rect) return;
      const composerEl = card ?? chipRef.current?.closest?.('[class*="composer"], [class*="inputBar"], .composer');
      const composerRect = composerEl?.getBoundingClientRect?.();
      const anchorTop = composerRect && composerRect.top < rect.top ? composerRect.top : rect.top;
      const popW = tab === "telemetry" ? 376 : 344;
      const left = Math.max(12, Math.min(vpW - popW - 12, rect.left));
      // 多行草稿把顶边推高时，允许浮窗盖住部分草稿，保留可操作的顶栏。
      const bottom = Math.max(12, Math.min(vpH - anchorTop + 10, vpH - 236));
      const maxH = Math.max(0, vpH - bottom - 16);
      setPos({ left, bottom, maxH });
    }, [card, tab, vpW, vpH]);

    React.useEffect(() => {
      if (!open) return undefined;
      updatePosition();
      const onDown = (e) => {
        if (popRef.current?.contains(e.target) || chipRef.current?.contains(e.target)) return;
        setOpen(false);
      };
      const onKey = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("mousedown", onDown, true);
      window.addEventListener("keydown", onKey, true);
      return () => {
        window.removeEventListener("mousedown", onDown, true);
        window.removeEventListener("keydown", onKey, true);
      };
    }, [open, updatePosition]);

    const copyUpdateCmd = () => {
      if (!updateInfo?.latest) return;
      const cmd = `dsh plugin --profile desktop add dsh-eva-skins@${updateInfo.latest}`;
      navigator.clipboard?.writeText?.(cmd).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    };

    const chipLabel = isOff ? "默认" : unit.unitLabel;
    const audioOn = state.voice || state.sfx;
    const openUnits = (event) => {
      event.stopPropagation();
      setTab("units");
      setOpen(true);
    };

    return (
      <>
        <button
          ref={chipRef}
          type="button"
          className={`evsk-capsule u2-chip${open ? " is-open" : ""}${berserkActive ? " is-berserk" : ""}`}
          data-on={isOff ? "false" : "true"}
          title="EVA 驾驶员胶囊控制台（切机体 / 资源额度监控 / 暴走 / 调参数 / 重播开机）"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`evsk-capsule-dot u2-chip-dot${updateInfo?.hasUpdate ? " has-update" : ""}`}
            aria-hidden="true"
          />
          <span className="evsk-capsule-txt u2-chip-txt">
            {berserkActive ? `${chipLabel} · 400%` : chipLabel}
          </span>
          <span className="evsk-capsule-caret u2-chip-caret">▾</span>
        </button>

        {card && unit ? createPortal(<ComposerFrame unit={unit} onOpen={openUnits} />, card) : null}

        {open
          ? createPortal(
              <div
                ref={popRef}
                className={`evsk-pod${tab === "telemetry" ? " is-wide" : ""}`}
                style={{ left: `${pos.left}px`, bottom: `${pos.bottom}px`, maxHeight: `${pos.maxH}px` }}
                role="dialog"
                aria-label="EVA 三标签胶囊战术控制台"
              >
                {/* 浮窗顶栏 + 三标签切换 */}
                <div className="evsk-pod-head">
                  <div className="evsk-pod-tabs" role="tablist">
                    {[
                      ["units", "机体与模式"],
                      ["telemetry", "资源与额度"],
                      ["tune", "战术微调"],
                    ].map(([id, lab]) => (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={tab === id}
                        className={`evsk-pod-tab${tab === id ? " is-active" : ""}`}
                        onClick={() => setTab(id)}
                      >
                        {lab}
                      </button>
                    ))}
                  </div>
                  <span
                    className="evsk-pod-ver"
                    style={!isOff && unit?.badgeColor ? { color: unit.badgeColor } : undefined}
                  >
                    {isOff ? "OFF" : unit.id}
                  </span>
                </div>

                {tab === "units" ? (
                  <div className="evsk-pod-body">
                    <div className="evsk-pod-units">
                      {UNIT_KEYS.map((key) => {
                        const u = UNITS[key];
                        const active = state.skin === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            className={`evsk-pod-unit${active ? " is-active" : ""}`}
                            style={{
                              "--u-accent": u.palette.accent,
                              "--u-mark": u.badgeColor || u.palette.marking,
                            }}
                            onClick={() => React.startTransition(() => prefs.set("skin", key))}
                          >
                            <span className="evsk-pod-avatar-wrap">
                              <img
                                src={`${ASSET_BASE}/${u.assets.avatar}`}
                                alt={u.pilotZh}
                                className="evsk-pod-avatar"
                                style={{
                                  objectPosition: u.avatarCrop?.position || "50% 20%",
                                  transform: u.avatarCrop?.scale ? `scale(${u.avatarCrop.scale})` : undefined,
                                }}
                              />
                            </span>
                            <span className="evsk-pod-unit-main">
                              <b>
                                {u.pilotZh} · {u.unitLabel}
                              </b>
                              <small>{u.shortSub}</small>
                            </span>
                            <span className="evsk-pod-unit-num">{u.id}</span>
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        className={`evsk-pod-unit evsk-pod-unit-off${isOff ? " is-active" : ""}`}
                        onClick={() => React.startTransition(() => prefs.set("skin", "off"))}
                      >
                        <span className="evsk-pod-unit-main">
                          <b>默认主题 (OFF)</b>
                          <small>一键恢复 DeepSeek Harness 原生外观</small>
                        </span>
                        <span className="evsk-pod-off-tag">NATIVE</span>
                      </button>
                    </div>

                    {/* 快捷战术行动栏（4 项：暴走预览 / 重播开机 / 4s 极速 / 语音音效） */}
                    <div className="evsk-pod-actions evsk-pod-actions-4">
                      <button
                        type="button"
                        disabled={isOff}
                        className={`evsk-pod-act${state.manualBerserk ? " is-danger" : ""}`}
                        onClick={() => prefs.set("manualBerserk", !state.manualBerserk)}
                        title="手动切换工作台 400% 暴走高能警戒视觉态"
                      >
                        {state.manualBerserk ? "⚡ 暴走中" : "⚡ 400%暴走"}
                      </button>
                      <button
                        type="button"
                        disabled={isOff}
                        className="evsk-pod-act"
                        onClick={() => {
                          setOpen(false);
                          requestReplayCinema("full");
                        }}
                      >
                        ▶ 重播开机
                      </button>
                      <button
                        type="button"
                        disabled={isOff}
                        className="evsk-pod-act"
                        onClick={() => {
                          setOpen(false);
                          requestReplayCinema("fast");
                        }}
                      >
                        ⏩ 4s极速
                      </button>
                      <button
                        type="button"
                        disabled={isOff}
                        className={`evsk-pod-act${audioOn ? " is-audio-on" : ""}`}
                        title="一键切换开机动画日语播报与工业音效"
                        onClick={() => {
                          const next = !audioOn;
                          prefs.set("voice", next);
                          prefs.set("sfx", next);
                        }}
                      >
                        {audioOn ? "🔊 音效开" : "🔇 已静音"}
                      </button>
                    </div>

                    {updateInfo?.hasUpdate ? (
                      <button type="button" className="evsk-pod-update" onClick={copyUpdateCmd}>
                        {copied
                          ? "✓ 已复制升级命令"
                          : `新版本 v${updateInfo.latest} 可用 · 点击复制升级命令`}
                      </button>
                    ) : null}
                  </div>
                ) : tab === "telemetry" ? (
                  <div className="evsk-pod-body evsk-pod-tel-wrap">
                    <TelemetryCockpit key={sessionId} sessionId={sessionId} prefs={prefs} compact />
                  </div>
                ) : (
                  <CapsuleTuneTab prefs={prefs} isOff={isOff} />
                )}
              </div>,
              document.body,
            )
          : null}
      </>
    );
  };
}
