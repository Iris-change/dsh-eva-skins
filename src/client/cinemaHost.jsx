// 开机动画壳层（挂载 DSH 原生 shell.overlay 槽位，懒加载 53 KiB 的 lib/client.cinema.js）
/* global __dshRequire */
import React from "react";
import { ASSET_PREFIX, isClassicLclEnabled } from "../shared/units.js";
import { runtime, useStore } from "./store.js";
import { markBootPlayed, shouldAutoPlayBoot } from "./prefs.js";

let chunkPromise = null;
function loadCinemaChunk() {
  if (!chunkPromise) {
    chunkPromise = __dshRequire.async("./client.cinema.js").catch((err) => {
      chunkPromise = null;
      throw err;
    });
  }
  return chunkPromise;
}

export function makeCinemaOverlay(prefs) {
  return function EvaCinemaOverlay({ useMediaQuery } = {}) {
    // DSH 0.3 标准 prop（依赖 inject uiResponsive）：系统「减弱动效」时交给 cinema 的静态标题卡分支
    const reduceMotion = typeof useMediaQuery === "function" ? useMediaQuery("(prefers-reduced-motion: reduce)") : false;
    const skin = useStore(prefs.store, (s) => s.skin);
    const bootMode = useStore(prefs.store, (s) => s.bootMode);
    const autoConfirm = useStore(prefs.store, (s) => s.autoConfirm);
    const voice = useStore(prefs.store, (s) => s.voice);
    const sfx = useStore(prefs.store, (s) => s.sfx);
    const reqSeq = useStore(runtime, (s) => s.cinemaRequestSeq);
    const reqMode = useStore(runtime, (s) => s.cinemaRequestMode);

    const [activeRun, setActiveRun] = React.useState(null);
    const hostRef = React.useRef(null);
    const autoCheckedRef = React.useRef(false);
    const prevSeqRef = React.useRef(reqSeq);

    // 首次启动按防疲劳策略决定是否自动播放
    React.useEffect(() => {
      if (autoCheckedRef.current) return;
      if (skin === "off") return;
      autoCheckedRef.current = true;
      if (shouldAutoPlayBoot(bootMode)) {
        markBootPlayed();
        setActiveRun({
          id: Date.now(),
          skin,
          mode: bootMode === "fast" ? "fast" : "full",
        });
      }
    }, [skin, bootMode]);

    // 响应胶囊 / 侧栏 / Ctrl+Alt+J 手动重播请求
    React.useEffect(() => {
      if (reqSeq === prevSeqRef.current) return;
      prevSeqRef.current = reqSeq;
      const currentSkin = prefs.get().skin;
      if (currentSkin === "off") return;
      const mode = reqMode || (prefs.get().bootMode === "fast" ? "fast" : "full");
      setActiveRun({ id: Date.now() + reqSeq, skin: currentSkin, mode });
    }, [reqSeq, reqMode]);

    // 切回默认主题时立刻收起动画
    React.useEffect(() => {
      if (skin === "off" && activeRun) {
        setActiveRun(null);
      }
    }, [skin, activeRun]);

    React.useEffect(() => {
      if (!activeRun || !hostRef.current) {
        runtime.set({ cinemaPlaying: false });
        return undefined;
      }
      let disposed = false;
      let instance = null;
      runtime.set({ cinemaPlaying: true });

      const finish = () => {
        if (disposed) return;
        runtime.set({ cinemaPlaying: false });
        setActiveRun(null);
      };

      // 防锁死兜底（26 秒）
      const failsafe = setTimeout(finish, 26000);

      loadCinemaChunk()
        .then((mod) => {
          if (disposed || !hostRef.current) return;
          const mount = mod.mountCinema || mod.default?.mountCinema;
          if (typeof mount !== "function") {
            finish();
            return;
          }
          instance = mount(hostRef.current, {
            unit: activeRun.skin,
            mode: activeRun.mode,
            autoConfirm,
            // 旧值 3.0s：用户反馈确认卡绿色倒计时太长，压到 1.2s，点击依旧可立即放行。
            autoConfirmSec: 1.2,
            lclOrange: isClassicLclEnabled(activeRun.skin, prefs.get()),
            voice,
            sfx,
            assetBase: ASSET_PREFIX,
            respectReducedMotion: reduceMotion,
            onDone: finish,
            onSkip: finish,
          });
        })
        .catch((err) => {
          console.warn("[dsh-eva-skins] failed to load cinema chunk", err);
          finish();
        });

      return () => {
        disposed = true;
        clearTimeout(failsafe);
        instance?.dispose?.();
        runtime.set({ cinemaPlaying: false });
      };
    }, [activeRun]);

    if (!activeRun) return null;
    return <div ref={hostRef} className="evsk-cinema-host" data-evsk-cinema-host="1" />;
  };
}
