// dsh-eva-skins v3.0 — Client 浏览器侧总入口
// 整合：
//   - 四套通透深色 NERV 主题引擎（零闪切换，含零号机深海战术蓝）
//   - 工作台人物线稿 + NERV 总部工程蓝图 + 400% 暴走警示边框
//   - 五大 NERV HUD（活动限界内部电源 / MAGI 三核同步率 / 400% 暴走联动 / 总部蓝图 / 原生品牌槽位）
//   - 对话台标志性双标签「胶囊战术浮窗」+ DSH「设置 → 通用」双向持久化
//   - 懒加载开机动画壳（shell.overlay）+ 兼容旧版快捷键与 window.unit02Skin 控制台 API

import uiCss from "./ui.css";
import { LOCALE_NS, zh, en } from "./locale.js";
import { createPrefs } from "./prefs.js";
import { createMainControls, requestReplayCinema, runtime } from "./store.js";
import { installThemeEngine } from "./theme.js";
import { installWorkbenchBackdrop } from "./backdrop.js";
import { makeBrandMark, makeBrandName, makeHeroBrandMark, makeSidebarReplay } from "./brand.jsx";
import { makeMagiSyncWidget } from "./hud-magi.jsx";
import { makeBatteryWidget } from "./hud-battery.jsx";
import { makeBerserkEffortWidget } from "./hud-berserk.jsx";
import { checkNpmUpdate, makeCapsuleSwitcher } from "./capsule.jsx";
import { makeSettingsPanel } from "./settings.jsx";
import { makeCinemaOverlay } from "./cinemaHost.jsx";
import { makeSessionRowLed, makeSessionPanelSection } from "./session-seats.jsx";
import { installAccountBridge } from "./account-bridge.js";
import { getTelemetrySnapshot, triggerAccountRefresh } from "./telemetry.js";
import { isValidSkin, SKIN_IDS } from "../shared/units.js";

export const name = "dsh-eva-skins";
// uiResponsive：DSH 0.3 标准 prop 来源（useMediaQuery / useMobile 依赖它先就绪）
export const inject = ["slots", "locale", "theme", "configForms", "uiResponsive"];
export const BRAND_PRIORITY = -100;

export function apply(ctx) {
  // 1. 注册双语字典
  if (ctx.locale?.register) {
    ctx.effect(() => ctx.locale.register(LOCALE_NS, { zh, en }), "dsh-eva-skins: locale");
  }

  // 2. 注入组件与工作台装饰 CSS（带热重载自愈）
  ctx.effect(() => {
    const tag = document.createElement("style");
    tag.dataset.plugin = "dsh-eva-skins";
    tag.dataset.pluginCss = "dsh-eva-skins/ui";
    tag.textContent = uiCss;
    document.head.appendChild(tag);
    const heal = setInterval(() => {
      if (!tag.isConnected) document.head.appendChild(tag);
    }, 1500);
    return () => {
      clearInterval(heal);
      tag.remove();
    };
  }, "dsh-eva-skins: ui styles");

  // 3. 参数持久化 + 主题引擎 + 工作台背景/蓝图/线稿层 + 实时账户余额桥接
  const prefs = createPrefs(ctx);
  const themeEngine = installThemeEngine(ctx, prefs, runtime);
  installWorkbenchBackdrop(ctx, prefs, runtime);
  installAccountBridge(ctx);

  const apiHooks = createMainControls();
  let lastSkinBeforeOff = prefs.get().skin === "off" ? "asuka" : prefs.get().skin;
  ctx.effect(() =>
    prefs.subscribe((s) => {
      if (s.skin !== "off") lastSkinBeforeOff = s.skin;
    }),
  );

  // 4. 快捷键：Ctrl+Alt+U 开关皮肤 · Ctrl+Alt+J 重播（B 留给宿主右侧栏）
  ctx.effect(() => {
    const onKey = (e) => {
      if (!e.ctrlKey || !e.altKey || e.shiftKey || e.metaKey || e.defaultPrevented || e.repeat || e.isComposing) return;
      if (e.code === "KeyU" || e.key === "u" || e.key === "U") {
        e.preventDefault();
        const cur = prefs.get().skin;
        prefs.set("skin", cur === "off" ? lastSkinBeforeOff : "off");
      } else if ((e.code === "KeyJ" || e.key === "j" || e.key === "J") && prefs.get().skin !== "off") {
        e.preventDefault();
        requestReplayCinema();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, "dsh-eva-skins: hotkeys");

  // 5. 暴露兼容旧版的全局调试与脚本句柄 window.unit02Skin + window.dshEvaSkins
  ctx.effect(() => {
    const handle = {
      enable: () => prefs.set("skin", lastSkinBeforeOff),
      disable: () => prefs.set("skin", "off"),
      toggle: () => {
        const cur = prefs.get().skin;
        return prefs.set("skin", cur === "off" ? lastSkinBeforeOff : "off");
      },
      isOn: () => prefs.get().skin !== "off",
      getSkin: () => prefs.get().skin,
      setSkin: (id) => (isValidSkin(id) ? prefs.set("skin", id) : Promise.resolve(false)),
      skins: () => [...SKIN_IDS],
      openPicker: (tab) => apiHooks.openPicker?.(tab),
      openTelemetry: () => apiHooks.openTelemetry?.(),
      getTelemetry: () => getTelemetrySnapshot(),
      refreshAccount: () => triggerAccountRefresh(),
      replayBoot: (mode) => requestReplayCinema(mode || null),
      setBerserk: (on) => prefs.set("manualBerserk", Boolean(on)),
      getPrefs: () => prefs.get(),
      setPref: (k, v) => prefs.set(k, v),
      checkUpdate: (force = false) => checkNpmUpdate(force),
      units: themeEngine.units,
    };
    window.unit02Skin = handle;
    window.dshEvaSkins = handle;
    return () => {
      if (window.unit02Skin === handle) delete window.unit02Skin;
      if (window.dshEvaSkins === handle) delete window.dshEvaSkins;
    };
  }, "dsh-eva-skins: global handle");

  if (!ctx.slots?.inject) return;

  // 6. 对话台标志性双标签「胶囊战术浮窗」（conversation.input.left）
  ctx.slots.inject("conversation.input.left", () =>
    ctx.slots.register(
      { name: "conversation.input.left", id: "eva-skins-capsule", order: 6, locale: LOCALE_NS },
      makeCapsuleSwitcher(prefs, apiHooks),
    ),
  );

  // 7. 设置 → 通用 → EVA 驾驶员驾驶舱（settings.general.item）
  ctx.slots.inject("settings.general.item", () =>
    ctx.slots.register(
      { name: "settings.general.item", id: "dsh-eva-skins", order: 16, locale: LOCALE_NS, label: "EVA" },
      makeSettingsPanel(prefs),
    ),
  );

  // 8. 会话顶栏：MAGI + 缓存 + 额度遥测胶囊 + 活动限界 / 内部电源电量仪表
  ctx.slots.inject("conversation.session.header.utilities", () =>
    ctx.slots.register(
      { name: "conversation.session.header.utilities", id: "eva-skins-magi", order: 6, locale: LOCALE_NS },
      makeMagiSyncWidget(prefs, apiHooks),
    ),
  );
  ctx.slots.inject("conversation.session.header.utilities", () =>
    ctx.slots.register(
      { name: "conversation.session.header.utilities", id: "eva-skins-battery", order: 7, locale: LOCALE_NS },
      makeBatteryWidget(prefs),
    ),
  );

  // 9. 思考同步率 & 400% 暴走联动（conversation.input.right）
  ctx.inject(["slots", "modelDirectories", "sessions"], (scope) => {
    const models = scope.modelDirectories;
    const sessions = scope.sessions;
    scope.slots.inject("conversation.input.right", () =>
      scope.slots.register(
        {
          name: "conversation.input.right",
          id: "eva-skins-effort",
          order: 990,
          locale: LOCALE_NS,
          inject: (sessionId) => {
            const address = sessions.subagentAddress?.(sessionId);
            const available = address === undefined || address.mode === "continuable";
            if (!available) return { available };
            const dir = models.directoryFor(sessionId);
            return {
              available,
              directory: dir.store,
              load: () => dir.load().catch(() => {}),
              select: (sel) => dir.select(sel),
            };
          },
        },
        makeBerserkEffortWidget(prefs),
      ),
    );
  });

  // 10. 侧栏底部一键重播开机动画
  ctx.slots.inject("sidebar.footer.action", () =>
    ctx.slots.register(
      { name: "sidebar.footer.action", id: "eva-skins-replay", order: 52, locale: LOCALE_NS },
      makeSidebarReplay(prefs),
    ),
  );

  // 11. 懒加载开机动画壳（shell.overlay）
  ctx.slots.inject("shell.overlay", function* () {
    yield ctx.slots.register(
      { name: "shell.overlay", id: "eva-skins-cinema", order: 1000, locale: LOCALE_NS },
      makeCinemaOverlay(prefs),
    );
  });

  // 12. 原生品牌槽位（仅开启皮肤时占位，关闭后自动归还 DSH 原生品牌）
  const BrandMark = makeBrandMark(prefs);
  const BrandName = makeBrandName(prefs);
  const HeroBrand = makeHeroBrandMark(prefs);
  const brandSeats = [
    ["sidebar.brand.mark", BrandMark],
    ["sidebar.brand.name", BrandName],
    ["conversation.hero.brand.mark", HeroBrand],
  ];
  for (const [slotName, Component] of brandSeats) {
    ctx.slots.inject(slotName, () => {
      let dispose = null;
      const sync = () => {
        const on = prefs.get().skin !== "off";
        if (on && !dispose) {
          try {
            dispose = ctx.slots.register(
              { name: slotName, priority: BRAND_PRIORITY, registrant: "dsh-eva-skins" },
              Component,
            );
          } catch (err) {
            console.warn(`[dsh-eva-skins] brand seat "${slotName}" skipped`, err);
          }
        } else if (!on && dispose) {
          dispose();
          dispose = null;
        }
      };
      const off = prefs.subscribe(sync);
      sync();
      return () => {
        off();
        dispose?.();
      };
    });
  }

  // 13. DSH 0.3 新增槽位：侧栏空闲会话行前的驾驶员指示灯（16px 装饰位）
  ctx.slots.inject("sidebar.session.row.leading", () =>
    ctx.slots.register(
      { name: "sidebar.session.row.leading", id: "eva-skins-row-led", order: 20 },
      makeSessionRowLed(prefs),
    ),
  );

  // 14. DSH 0.3 新增槽位：会话面板「NERV 遥测」只读分区（list/session scope，label 必填）
  ctx.slots.inject("conversation.session.panel.section", () =>
    ctx.slots.register(
      {
        name: "conversation.session.panel.section",
        id: "eva-skins-nerv-telemetry",
        order: 20,
        label: () => "NERV 遥测",
      },
      makeSessionPanelSection(prefs),
    ),
  );
}

export default { name, inject, apply };
