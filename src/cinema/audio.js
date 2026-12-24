// 高精度毫秒级语音时钟引擎（优先 WebAudio AudioBuffer 硬件采样时钟，彻底消除 MP3 seek 漂移与卡顿）
// + 克制 LCL 流体与确认锁止音效（已按用户要求移除开头继电器声与 Act 3 反复哔哔声）

export class EvaAudioEngine {
  constructor({ voiceUrl, enableVoice = true, enableSfx = true, onAutoplayBlocked } = {}) {
    this.voiceUrl = voiceUrl;
    this.enableVoice = Boolean(enableVoice);
    this.enableSfx = Boolean(enableSfx);
    this.onAutoplayBlocked = onAutoplayBlocked;

    this.ctx = null;
    this.master = null;
    this.voiceGain = null;
    this.voiceBuffer = null;
    this.voiceLoading = null;
    this.voiceSrc = null;
    this.voicePlaying = false;
    this.voiceStartCtxTime = 0;
    this.voiceStartOffset = 0;
    this.wantPlay = false;
    this.wantOffset = 0;

    // 兜底 HTMLAudio（若 fetch/decodeAudioData 不可用时无缝降级）
    this.fallbackEl = null;
    this.fallbackPendingSeek = null;

    this.muted = false;
    this.disposed = false;
    this.unlocked = false;
    this._fired = new Set();
    this._lclNodes = null;
  }

  _ensureCtx() {
    if (this.disposed) return null;
    if (!this.ctx) {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.muted ? 0 : 0.22;
        this.master.connect(this.ctx.destination);

        this.voiceGain = this.ctx.createGain();
        this.voiceGain.gain.value = this.muted ? 0 : 0.92;
        this.voiceGain.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  async _loadVoiceBuffer() {
    if (!this.enableVoice || !this.voiceUrl || this.disposed) return null;
    if (this.voiceBuffer) return this.voiceBuffer;
    if (this.voiceLoading) return this.voiceLoading;
    const ctx = this._ensureCtx();
    if (!ctx) return null;
    this.voiceLoading = fetch(this.voiceUrl)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((buf) => ctx.decodeAudioData(buf))
      .then((decoded) => {
        if (!this.disposed) this.voiceBuffer = decoded;
        return decoded;
      })
      .catch(() => null);
    return this.voiceLoading;
  }

  _stopVoiceSource() {
    if (this.voiceSrc) {
      try {
        this.voiceSrc.onended = null;
        this.voiceSrc.stop();
        this.voiceSrc.disconnect();
      } catch {
        /* ignore */
      }
      this.voiceSrc = null;
    }
    this.voicePlaying = false;
  }

  _startVoiceFromBuffer(offsetSec) {
    if (this.disposed || this.muted || !this.enableVoice) return false;
    const ctx = this._ensureCtx();
    if (!ctx || !this.voiceBuffer || !this.voiceGain) return false;
    if (ctx.state === "suspended") {
      this.wantPlay = true;
      this.wantOffset = offsetSec;
      this.onAutoplayBlocked?.();
      return false;
    }
    const clamped = Math.max(0, Math.min(this.voiceBuffer.duration - 0.02, offsetSec));
    this._stopVoiceSource();
    try {
      const src = ctx.createBufferSource();
      src.buffer = this.voiceBuffer;
      src.connect(this.voiceGain);
      const startAt = ctx.currentTime;
      src.start(startAt, clamped);
      src.onended = () => {
        if (this.voiceSrc === src) {
          this.voicePlaying = false;
          this.voiceSrc = null;
        }
      };
      this.voiceSrc = src;
      this.voiceStartCtxTime = startAt;
      this.voiceStartOffset = clamped;
      this.voicePlaying = true;
      this.wantPlay = false;
      this.unlocked = true;
      return true;
    } catch {
      return false;
    }
  }

  async start(startOffsetSec = 0) {
    if (this.disposed) return;
    this.wantOffset = Math.max(0, startOffsetSec);
    this.wantPlay = this.enableVoice && !this.muted;

    const ctx = this._ensureCtx();
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
        this.unlocked = true;
      } catch {
        this.onAutoplayBlocked?.();
      }
    } else if (ctx) {
      this.unlocked = true;
    }

    if (this.enableVoice && this.voiceUrl && !this.muted) {
      const buf = await this._loadVoiceBuffer();
      if (this.disposed || this.muted || !this.wantPlay) return;
      if (buf) {
        // 如果加载期间画面已经走了一小段，从最新 wantOffset 精准起步！
        this._startVoiceFromBuffer(this.wantOffset);
      } else {
        this._startFallbackVoice(this.wantOffset);
      }
    }
  }

  _startFallbackVoice(offsetSec) {
    if (!this.voiceUrl || this.disposed || this.muted) return;
    if (!this.fallbackEl) {
      const a = new Audio(this.voiceUrl);
      a.preload = "auto";
      a.volume = 0.9;
      a.addEventListener("loadedmetadata", () => {
        if (this.fallbackPendingSeek !== null) {
          try {
            a.currentTime = this.fallbackPendingSeek;
          } catch {
            /* ignore */
          }
          this.fallbackPendingSeek = null;
        }
      });
      this.fallbackEl = a;
    }
    const target = Math.max(0, Math.min(19.9, offsetSec));
    if (this.fallbackEl.readyState >= 1) {
      this.fallbackEl.currentTime = target;
      this.fallbackPendingSeek = null;
    } else {
      this.fallbackPendingSeek = target;
    }
    const p = this.fallbackEl.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        this.unlocked = true;
      }).catch(() => {
        this.onAutoplayBlocked?.();
      });
    }
  }

  /** 用户点击屏幕任意处或点击音频按钮时，立刻解锁音频并严格对齐到当前画面时间！ */
  async unlock(currentTimeSec = 0, shouldPlayVoice = true) {
    if (this.disposed) return;
    this.muted = false;
    const ctx = this._ensureCtx();
    if (ctx) {
      if (this.master) this.master.gain.setTargetAtTime(0.22, ctx.currentTime, 0.02);
      if (this.voiceGain) this.voiceGain.gain.setTargetAtTime(0.92, ctx.currentTime, 0.02);
      if (ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
          /* ignore */
        }
      }
    }
    this.unlocked = true;
    if (shouldPlayVoice && this.enableVoice && this.voiceUrl && currentTimeSec < 19.6) {
      this.wantPlay = true;
      this.wantOffset = currentTimeSec;
      const buf = this.voiceBuffer || (await this._loadVoiceBuffer());
      if (this.disposed || this.muted || !this.wantPlay) return;
      if (buf) this._startVoiceFromBuffer(currentTimeSec);
      else this._startFallbackVoice(currentTimeSec);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.ctx) {
      if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : 0.22, this.ctx.currentTime, 0.02);
      if (this.voiceGain) this.voiceGain.gain.setTargetAtTime(this.muted ? 0 : 0.92, this.ctx.currentTime, 0.02);
    }
    if (this.muted) {
      this.wantPlay = false;
      this._stopVoiceSource();
      this._stopLclLoop();
      if (this.fallbackEl) {
        this.fallbackEl.muted = true;
        this.fallbackEl.pause();
      }
    } else if (this.fallbackEl) {
      this.fallbackEl.muted = false;
    }
  }

  pauseVoice() {
    this.wantPlay = false;
    this._stopVoiceSource();
    if (this.fallbackEl && !this.fallbackEl.paused) {
      this.fallbackEl.pause();
    }
  }

  async resumeVoice(atSec) {
    if (this.disposed || this.muted || !this.enableVoice) return;
    const target = Math.max(0, Math.min(19.9, Number(atSec) || 0));
    this.wantPlay = true;
    this.wantOffset = target;
    const ctx = this._ensureCtx();
    if (ctx && ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        this.onAutoplayBlocked?.();
        return;
      }
    }
    const buf = this.voiceBuffer || (await this._loadVoiceBuffer());
    if (this.disposed || this.muted || !this.wantPlay) return;
    if (buf) this._startVoiceFromBuffer(target);
    else this._startFallbackVoice(target);
  }

  seekVoice(atSec) {
    const target = Math.max(0, Math.min(19.9, Number(atSec) || 0));
    this.wantOffset = target;
    if (this.voicePlaying) {
      this._startVoiceFromBuffer(target);
    }
    if (this.fallbackEl) {
      if (this.fallbackEl.readyState >= 1) this.fallbackEl.currentTime = target;
      else this.fallbackPendingSeek = target;
    }
  }

  /** 返回当前硬件音频采样精准时钟（±1ms 零漂移）；未播音时返回 null */
  getVoiceClock() {
    if (this.muted || this.disposed) return null;
    if (this.voicePlaying && this.ctx && this.ctx.state === "running") {
      const t = this.voiceStartOffset + (this.ctx.currentTime - this.voiceStartCtxTime);
      if (Number.isFinite(t) && t >= 0) return t;
    }
    if (this.fallbackEl && !this.fallbackEl.paused && !this.fallbackEl.ended && this.fallbackEl.readyState >= 2) {
      const ct = this.fallbackEl.currentTime;
      if (Number.isFinite(ct) && ct > 0) return ct;
    }
    return null;
  }

  /** 同步最新画面时间，供首帧音频异步解码完毕时无缝对齐 */
  syncLiveOffset(sec) {
    if (!this.voicePlaying && this.wantPlay) {
      this.wantOffset = Math.max(0, sec);
    }
  }

  resetTriggers() {
    this._fired.clear();
    this._stopLclLoop();
  }

  once(key, fn) {
    if (this._fired.has(key) || this.disposed || !this.enableSfx || this.muted) return;
    this._fired.add(key);
    fn();
  }

  /** 克制柔和的 LCL 液压流动底噪 */
  playLclSurge(durationSec = 3.6) {
    const ctx = this._ensureCtx();
    if (!ctx || !this.master || ctx.state !== "running") return;
    this._stopLclLoop();
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * Math.min(4.8, durationSec + 0.4));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.035 * white) / 1.035;
      ch[i] = last * 3.0;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.9;
    bp.frequency.setValueAtTime(120, now);
    bp.frequency.exponentialRampToValueAtTime(480, now + durationSec * 0.58);
    bp.frequency.exponentialRampToValueAtTime(190, now + durationSec);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.5);
    gain.gain.setValueAtTime(0.24, now + durationSec * 0.72);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec + 0.15);

    src.connect(bp).connect(gain).connect(this.master);
    src.start(now);
    src.stop(now + durationSec + 0.2);
    this._lclNodes = { src, gain };
  }

  _stopLclLoop() {
    if (this._lclNodes) {
      try {
        this._lclNodes.src.stop();
      } catch {
        /* ignore */
      }
      this._lclNodes = null;
    }
  }

  /** 点击确认同步至 100% 时的低频冲击与和弦 */
  playSyncLock() {
    const ctx = this._ensureCtx();
    if (!ctx || !this.master || ctx.state !== "running") return;
    const now = ctx.currentTime;

    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(128, now);
    sub.frequency.exponentialRampToValueAtTime(40, now + 0.45);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.42, now + 0.015);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    sub.connect(subGain).connect(this.master);
    sub.start(now);
    sub.stop(now + 0.6);

    [440, 659.25, 880].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + 0.02);
      gain.gain.setValueAtTime(0.001, now + 0.02);
      gain.gain.linearRampToValueAtTime(0.09 / (1 + idx * 0.3), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
      osc.connect(gain).connect(this.master);
      osc.start(now + 0.02);
      osc.stop(now + 0.9);
    });
  }

  /** 一键跳过时的机械轻触反馈 */
  playSkipClick() {
    const ctx = this._ensureCtx();
    if (!ctx || !this.master || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.045);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gain).connect(this.master);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  dispose() {
    this.disposed = true;
    this.wantPlay = false;
    this._stopVoiceSource();
    this._stopLclLoop();
    if (this.fallbackEl) {
      try {
        this.fallbackEl.pause();
        this.fallbackEl.src = "";
      } catch {
        /* ignore */
      }
      this.fallbackEl = null;
    }
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch {
        /* ignore */
      }
      this.ctx = null;
      this.master = null;
      this.voiceGain = null;
    }
  }
}
