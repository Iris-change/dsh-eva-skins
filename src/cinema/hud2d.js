// dsh-eva-skins v3.0 — 高清原图全帧背景 + 原作级 CRT 动效 2D 渲染引擎
//   Act 1 (0.0–3.0s)   : 完整可见的原图暗红/机体色胶片墨影底图 + 带柔和红晕的原版 NERV 徽标 + 下沉大留白「系统唤醒」+ 竖排「X号機 起動」
//   Act 2 (3.0–8.2s)   : 100% 全高满屏插入栓机械管线/圆形舱壁/网格底图（零底部空带！）+ 从 0% 一路注满至 100%+ 淹没全屏的清透「橙汁×特征色」LCL 液面与动漫气泡
//   Act 3 (8.0–13.3s)  : 整张高清原图 magi-full-base.webp 稳固不乱转（告别黑胶唱片怪异感！），改做原作第 13 集真实 CRT 逐圈声呐点亮 + 代码区段跳闪 + 极细雷达指针 + 三叶投票逐片点亮
//   Act 4 (13.3s–16.1s): 完整保留清晰塔吊/钢架/红网格/火星的 NERV 格纳库全彩底图 + 实时飘升火星粒子 + 确认后绝不再闪回 Act 3！
//   Act 5 (16.15–20.0s): 剧场版压扁极粗明朝「X号機 起動」启动标题卡 + 光学扫屏揭幕

import { resolveLclPalette } from "../shared/units.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const F_MINCHO = '"Unit02 Mincho","Noto Serif CJK JP","SimSun",serif';
const F_COND = '"EVA Condensed","Barlow Condensed","Arial Narrow",sans-serif';
const F_MONO = '"EVA Mono","Share Tech Mono",Consolas,monospace';
const F_DSEG = '"EVA DSEG7","EVA Mono",monospace';

const tintCache = new Map();

function getTintedMask(img, color, key) {
  if (!img || !img.complete || !img.naturalWidth) return null;
  const k = `${key}:${color}`;
  if (tintCache.has(k)) return tintCache.get(k);
  const oc = document.createElement("canvas");
  oc.width = img.naturalWidth;
  oc.height = img.naturalHeight;
  const octx = oc.getContext("2d");
  octx.drawImage(img, 0, 0);
  octx.globalCompositeOperation = "source-in";
  octx.fillStyle = color;
  octx.fillRect(0, 0, oc.width, oc.height);
  tintCache.set(k, oc);
  return oc;
}

function drawCover(c, img, w, h, offsetX = 0, offsetY = 0, scaleMul = 1) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const s = Math.max(w / iw, h / ih) * scaleMul;
  const dw = iw * s;
  const dh = ih * s;
  c.drawImage(img, (w - dw) * 0.5 + offsetX, (h - dh) * 0.5 + offsetY, dw, dh);
}

function fmtClock(t) {
  const cs = Math.max(0, Math.floor(t * 100));
  const m = Math.floor(cs / 6000);
  const s = Math.floor(cs / 100) % 60;
  const c = cs % 100;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(c).padStart(2, "0")}`;
}

function drawDsegDigits(c, digits, ghost, x, y, size, color, align = "left", suffix = "") {
  c.save();
  c.font = `700 italic ${size}px ${F_DSEG}`;
  c.textAlign = align;
  c.textBaseline = "alphabetic";
  const wDigits = c.measureText(digits).width;

  c.fillStyle = color;
  c.globalAlpha = 0.14;
  c.fillText(ghost, x, y);

  c.globalAlpha = 1;
  c.shadowColor = color;
  c.shadowBlur = 12;
  c.fillText(digits, x, y);

  if (suffix) {
    c.shadowBlur = 5;
    c.font = `700 ${Math.max(14, Math.round(size * 0.62))}px ${F_COND}`;
    c.textAlign = "left";
    const sx = align === "right" ? x + 4 : x + wDigits + 6;
    c.fillText(suffix, sx, y - Math.round(size * 0.03));
  }
  c.restore();
}

// ======================================================================
// ACT 1: 完整保留预览图 1 暗红胶片墨影底图 + 柔和红晕 NERV 徽标 + 下沉「系统唤醒」+ 竖排明朝
// ======================================================================
function drawAct1Wake(c, w, h, alpha, time, wallTime, unit, images) {
  if (alpha <= 0.005) return;
  const p = unit.palette;
  const compact = w < 860;
  const cx = w * 0.5;
  const cy = h * 0.43;

  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = "#060406";
  c.fillRect(0, 0, w, h);

  // 100% 原始亮度呈现暗红/机体色胶片墨影背景（绝不二次压黑！）
  if (images.bgAct1) {
    c.save();
    c.globalAlpha = alpha;
    drawCover(c, images.bgAct1, w, h, Math.sin(wallTime * 0.35) * 10, 0, 1.03);
    c.restore();
  }

  // 原版高清 NERV 半叶徽标 + NERV 大字 + 右侧格言（加柔和原图同款发光红晕）
  const nervMask = images.nervLockup ? getTintedMask(images.nervLockup, p.accentHot, `nerv_${unit.key}`) : null;
  const lockW = Math.min(w * (compact ? 0.72 : 0.45), 600);
  const lockH = nervMask ? lockW * (nervMask.height / nervMask.width) : lockW * 0.47;
  const lockY = cy - lockH * 0.54;

  if (nervMask) {
    c.save();
    const scaleIn = 0.96 + 0.04 * clamp(time / 1.3, 0, 1);
    c.translate(cx, lockY + lockH * 0.5);
    c.scale(scaleIn, scaleIn);
    // 先画一层极克制的柔光底晕，再叠加零模糊的 2x 锐利矢量级主体（绝不发糊！）
    c.save();
    c.shadowColor = p.accentHot;
    c.shadowBlur = 16;
    c.globalAlpha = alpha * 0.42;
    c.drawImage(nervMask, -lockW * 0.5, -lockH * 0.5, lockW, lockH);
    c.restore();

    c.shadowBlur = 0;
    c.globalAlpha = alpha * 0.99;
    c.drawImage(nervMask, -lockW * 0.5, -lockH * 0.5, lockW, lockH);
    c.restore();
  }

  // 下沉后的「系统唤醒」+ 副标（拉开与上方 NERV 叶标的呼吸留白，完全对齐预览图 1 构图）
  const titleY = h * (compact ? 0.76 : 0.785);
  c.save();
  c.translate(cx, titleY);
  c.scale(0.9, 1);
  c.font = `900 ${compact ? 42 : 70}px ${F_MINCHO}`;
  c.fillStyle = "#F0EAE0";
  c.textAlign = "center";
  c.fillText("系统唤醒", 0, 0);
  c.restore();

  c.font = `600 ${compact ? 11 : 13.5}px ${F_COND}`;
  c.fillStyle = p.textSecondary;
  c.textAlign = "center";
  c.fillText(`${unit.nameEn} // ${unit.designation}`, cx, titleY + (compact ? 24 : 30));

  // 右侧竖排极粗明朝「弐号機 起動」
  if (!compact) {
    c.save();
    const vx = w - 62;
    const chars = [...unit.titleJa];
    const unitStep = Math.min(64, (h * 0.58) / Math.max(1, chars.length));
    let totalH = 0;
    const offsets = chars.map((ch) => {
      const y = totalH;
      totalH += ch === " " ? unitStep * 0.46 : unitStep;
      return y;
    });
    const startY = h * 0.49 - totalH * 0.5 + unitStep * 0.42;
    c.font = `900 46px ${F_MINCHO}`;
    c.fillStyle = "#F0EAE0";
    c.textAlign = "center";
    c.textBaseline = "middle";
    chars.forEach((ch, idx) => {
      if (ch === " ") return;
      c.fillText(ch, vx, startY + offsets[idx]);
    });
    c.restore();
  }

  // 四角 L 型微框 + 左上 UNIT-0x + 右上 00:01:42
  const m = 22;
  c.strokeStyle = p.accent;
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(m, m + 18); c.lineTo(m, m); c.lineTo(m + 18, m);
  c.moveTo(w - m - 18, m); c.lineTo(w - m, m); c.lineTo(w - m, m + 18);
  c.moveTo(m, h - m - 18); c.lineTo(m, h - m); c.lineTo(m + 18, h - m);
  c.stroke();

  c.fillStyle = p.textSecondary;
  c.font = `700 13.5px ${F_COND}`;
  c.textAlign = "left";
  c.fillText(unit.unitLabel, m + 10, m + 22);
  c.textAlign = "right";
  c.font = `400 13.5px ${F_MONO}`;
  c.fillText(fmtClock(time), w - m - 10, m + 22);

  c.restore();
}

// ======================================================================
// ACT 2 底层：100% 全高铺满的插入栓机械管线/圆形舱壁/网格背景（绝无底部空带！）
// ======================================================================
// 注入期间这张底图是静止的：缓存成离屏位图后每帧只做一次 1:1 blit，
// 省掉「每帧把 1344×756 底图放大到视口 + 两次文字光栅化」的重复开销。
let act2BgCache = null;

function act2BgKey(w, h, scale, unit, images) {
  return `${unit.key}|${Math.round(w)}x${Math.round(h)}|${scale.toFixed(2)}|${images?.bgAct2?.src || ""}`;
}

// 允许在空闲时间提前把这张底图光栅化好，避免第一帧进 Act2 时的一次性卡顿。
export function prewarmAct2Cockpit(w, h, scale, unit, images) {
  if (!unit || w <= 0 || h <= 0) return;
  const key = act2BgKey(w, h, scale, unit, images);
  if (act2BgCache && act2BgCache.key === key) return;
  // 超过 850 万像素不缓存（4K×DPR2 要 60MB+ 内存），直接逐帧绘制
  if (w * h * scale * scale > 8.5e6) {
    act2BgCache = { key, canvas: null };
    return;
  }
  const off = document.createElement("canvas");
  off.width = Math.max(1, Math.round(w * scale));
  off.height = Math.max(1, Math.round(h * scale));
  const oc = off.getContext("2d");
  if (!oc) {
    act2BgCache = { key, canvas: null };
    return;
  }
  oc.setTransform(scale, 0, 0, scale, 0, 0);
  paintAct2Cockpit(oc, w, h, unit.palette, unit, images);
  act2BgCache = { key, canvas: off };
}

function paintAct2Cockpit(c, w, h, p, unit, images) {
  c.fillStyle = p.bg;
  c.fillRect(0, 0, w, h);
  if (images.bgAct2) {
    drawCover(c, images.bgAct2, w, h);
  }

  // 左上极简任务标（还原预览图 2）
  c.fillStyle = "#DCEAF6";
  c.font = `700 13px ${F_COND}`;
  c.textAlign = "left";
  c.fillText(`${unit.nameEn} // ${unit.pilotRole}`, 26, 28);
  c.fillStyle = p.textTertiary;
  c.font = `400 10px ${F_MONO}`;
  c.fillText("ACT 2: LCL IMMERSION", 26, 42);
}

function drawAct2CockpitBg(c, w, h, clarity, unit, images) {
  if (clarity <= 0.005) return;
  let scale = 1;
  try {
    scale = c.getTransform ? c.getTransform().a || 1 : 1;
  } catch {
    scale = 1;
  }
  prewarmAct2Cockpit(w, h, scale, unit, images);
  c.save();
  c.globalAlpha = clarity;
  if (act2BgCache.canvas) {
    c.drawImage(act2BgCache.canvas, 0, 0, w, h);
  } else {
    paintAct2Cockpit(c, w, h, unit.palette, unit, images);
  }
  c.restore();
}

// ======================================================================
// ACT 2 液面层：从 0% 底部一路注满至 100%+ 完全淹没全屏的「经典暖金橙汁 × 机体特征色」清透 2D 液面
// ======================================================================
export function drawAct2LclOverlay(c, w, h, fill, clarity, wallTime, unit, lclOrange = false) {
  if (fill <= 0.002 || clarity <= 0.005) return;
  const p = resolveLclPalette(unit, lclOrange);

  // fill: 0 -> 1 驱动液面从视口底部 (h + 24) 一路漫至完全淹没视口顶部 (-0.10 * h)！
  const baseLevel = h + 24 - fill * (h * 1.12 + 24);

  c.save();
  const layers = [
    { amp: 11, freq: 0.065, spd: 0.72, off: -12, a: 0.24 },
    { amp: 7, freq: 0.095, spd: -0.58, off: -4, a: 0.38 },
    { amp: 5, freq: 0.125, spd: 0.88, off: 2, a: 0.56 },
  ];

  for (const ly of layers) {
    const level = baseLevel + ly.off;
    c.save();
    // 直接填充「液面多边形」而不是 clip + 全屏 fillRect：
    // 全屏裁剪 + 三次整屏渐变填充是注入阶段最大的开销来源（尤其 DPR=2 时），
    // 改成单路径 fill 后 GPU 只光栅化液体实际覆盖的区域。
    const waveY = (i) =>
      level +
      Math.sin(i * ly.freq + wallTime * ly.spd * 1.9) * ly.amp +
      Math.cos(i * ly.freq * 1.5 - wallTime * 1.1) * (ly.amp * 0.35);
    c.beginPath();
    c.moveTo(0, h + 4);
    c.lineTo(0, waveY(0));
    for (let i = 1; i <= 84; i++) {
      c.lineTo((w * i) / 84, waveY(i));
    }
    c.lineTo(w, h + 4);
    c.closePath();

    // 清透半透明 2D 液体（漫过左右电子屏时仍能清晰透出屏幕橙光，营造真实浸没座舱感！）
    const deepGrad = c.createLinearGradient(0, Math.max(-40, level), 0, h);
    deepGrad.addColorStop(0, p.lclMid);
    deepGrad.addColorStop(0.58, p.lclDeep);
    deepGrad.addColorStop(1, "#060C16");
    c.globalAlpha = ly.a * clarity;
    c.fillStyle = deepGrad;
    c.fill();

    // 标志性「经典暖金橙汁」透光渐变（与各机体特征色自然交融！）
    const glowY = clamp(level + 42, h * 0.18, h * 0.92);
    const juiceGlow = c.createRadialGradient(
      w * 0.65 + Math.sin(wallTime * 0.6) * 30,
      glowY,
      18,
      w * 0.62,
      glowY + 70,
      w * 0.44,
    );
    juiceGlow.addColorStop(0, p.lclJuice || "#F2A84B");
    juiceGlow.addColorStop(0.45, "rgba(242,168,75,0.30)");
    juiceGlow.addColorStop(1, "rgba(0,0,0,0)");
    c.globalAlpha = 0.72 * ly.a * clarity;
    c.fillStyle = juiceGlow;
    c.fill();

    // 细腻 2D 动漫透明上升气泡（带月牙反光点）：按描边色合批成 2 条 path + 1 条高光 path
    const topBound = Math.max(-20, level);
    const span = Math.max(60, h - topBound);
    const juiceCol = p.lclJuice || "#F6C87A";
    const bubbles = [];
    for (let b = 0; b < 28; b++) {
      const bx = ((b * 0.167 + 0.04) % 1) * w + Math.sin(wallTime * 1.25 + b) * 7;
      const by = h - (((wallTime * 0.17 + b * 0.131) % 1) * span);
      const br = 2.4 + (b % 5) * 2.2;
      bubbles.push({ bx, by, br, juice: b % 3 === 0 });
    }
    c.globalAlpha = 0.48 * clarity;
    c.lineWidth = 1.15;
    c.beginPath();
    for (const b of bubbles) {
      if (b.juice) continue;
      c.moveTo(b.bx + b.br, b.by);
      c.arc(b.bx, b.by, b.br, 0, Math.PI * 2);
    }
    c.strokeStyle = p.lclTop;
    c.stroke();
    c.beginPath();
    for (const b of bubbles) {
      if (!b.juice) continue;
      c.moveTo(b.bx + b.br, b.by);
      c.arc(b.bx, b.by, b.br, 0, Math.PI * 2);
    }
    c.strokeStyle = juiceCol;
    c.stroke();
    c.fillStyle = "rgba(255,250,240,0.6)";
    c.beginPath();
    for (const b of bubbles) {
      c.moveTo(b.bx - b.br * 0.32 + Math.max(0.8, b.br * 0.22), b.by - b.br * 0.32);
      c.arc(b.bx - b.br * 0.32, b.by - b.br * 0.32, Math.max(0.8, b.br * 0.22), 0, Math.PI * 2);
    }
    c.fill();
    c.restore();
  }

  // 当液面仍在屏幕视野内时，绘制发光弯月水线（漫过顶部后自然消隐，全屏完全浸润在 LCL 中！）
  if (baseLevel > -24 && baseLevel < h + 16) {
    c.save();
    const lineGrad = c.createLinearGradient(0, baseLevel, w, baseLevel);
    lineGrad.addColorStop(0, p.lclTop);
    lineGrad.addColorStop(0.42, p.lclTop);
    lineGrad.addColorStop(0.68, "#FFE4AE");
    lineGrad.addColorStop(1, p.lclTop);
    c.beginPath();
    for (let i = 0; i <= 84; i++) {
      const x = (w * i) / 84;
      const y = baseLevel + Math.sin(i * 0.095 - wallTime * 1.1) * 7 + Math.cos(i * 0.16 + wallTime * 0.8) * 2;
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.lineCap = "round";
    // 用「宽描边低透明度」替代 shadowBlur=14：高斯模糊阴影每帧都要生成整宽离屏缓冲，
    // 是注入阶段的主要卡顿源之一；双层描边的暖光观感几乎一致。
    c.strokeStyle = p.lclJuice || p.lclTop;
    c.globalAlpha = 0.22 * clarity;
    c.lineWidth = 11;
    c.stroke();
    c.strokeStyle = lineGrad;
    c.globalAlpha = 0.92 * clarity;
    c.lineWidth = 2.4;
    c.stroke();
    c.restore();
  }

  c.restore();
}

// ======================================================================
// ACT 3: 原作第 13 集真实 CRT 风格 MAGI-01 防壁（整张高清原图稳固不乱转！改做声呐逐圈点亮 + 代码区段跳闪 + 细光束扫描 + 三叶投票）
// ======================================================================
function drawAct3MagiDefense(c, w, h, alpha, localT, wallTime, syncRatio, magiProgress, unit, images) {
  if (alpha <= 0.005) return;
  const compact = w < 860;

  const scale = Math.max(w / 1344, h / 756);
  const imgW = 1344 * scale;
  const imgH = 756 * scale;
  const offX = (w - imgW) * 0.5;
  const offY = (h - imgH) * 0.5;
  const cx = offX + 670 * scale;
  const cy = offY + 380 * scale;

  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = "#050706";
  c.fillRect(0, 0, w, h);

  // 1. 整张高清无裁切原图稳固呈现（零拼接缝、零文字眩晕旋转！）
  if (images.magiFullBase) {
    // 刚切入的前 1.1s 由暗场 CRT 通电迅速亮起
    const powerUp = clamp(0.28 + localT * 0.85, 0.28, 1);
    c.save();
    c.globalAlpha = alpha * powerUp;
    c.drawImage(images.magiFullBase, offX, offY, imgW, imgH);
    c.restore();
  }

  // 2. 极克制的极细雷达扫描指针（已彻底移除错位的手画橙色圆环与绿色扇区弧线，保证 100% 与原图严丝合缝！）
  c.save();
  c.globalCompositeOperation = "lighter";
  c.save();
  c.translate(cx, cy);
  c.rotate(wallTime * 1.05);
  const scanR = 350 * scale;
  const beam = c.createRadialGradient(0, 0, 74 * scale, 0, 0, scanR);
  beam.addColorStop(0, "rgba(255,156,42,0.10)");
  beam.addColorStop(0.78, "rgba(108,245,118,0.10)");
  beam.addColorStop(1, "rgba(0,0,0,0)");
  c.globalAlpha = alpha;
  c.fillStyle = beam;
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, scanR, 0, 0.28);
  c.closePath();
  c.fill();
  c.strokeStyle = "rgba(148,255,160,0.42)";
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(74 * scale, 0);
  c.lineTo(scanR, 0);
  c.stroke();
  c.restore();

  // 3. 中央 Y 型三叶与 MAGI 01 核心逐片高亮锁止（经 2x 像素标尺逐点实测验证，四块边界严卡黑缝，±0.5px 零错位！）
  const sCore = 660 * scale;
  const thresholds = [0.22, 0.48, 0.74, 0.88];
  const blades = [images.magiBlade0, images.magiBlade1, images.magiBlade2, images.magiBladeCore];
  blades.forEach((bImg, idx) => {
    if (!bImg || magiProgress < thresholds[idx]) return;
    const flash = Math.max(0, 1 - (magiProgress - thresholds[idx]) * 4.2);
    c.globalAlpha = alpha * (0.24 + 0.10 * Math.sin(wallTime * 4.2 + idx) + flash * 0.42);
    c.drawImage(bImg, cx - sCore * 0.5, cy - sCore * 0.5, sCore, sCore);
  });
  c.restore();

  // 6. 与底图 1344x756 完全锁死同比例 (offX, offY, scale) 的四角动态 CRT 铭牌
  // 无论 720p / 1080p / 1440p / 4K 超宽屏，铭牌均 100% 严丝合缝盖满原图槽位，彻底零黑边！
  const orange = "#FF9624";
  const orangeHot = "#FFC85A";
  const green = "#6CF576";
  const px = (ix) => offX + ix * scale;
  const py = (iy) => offY + iy * scale;
  const sc = (v) => v * scale;

  const drawCrtPlate = (x, y, pw, ph) => {
    const bw = Math.max(4, sc(8));
    const gap = Math.max(3, sc(5));
    c.save();
    c.fillStyle = "rgba(8, 6, 8, 0.94)";
    c.fillRect(x, y, pw, ph);
    c.strokeStyle = orange;
    c.lineWidth = Math.max(1.5, sc(2.2));
    c.strokeRect(x, y, pw, ph);
    c.strokeStyle = "rgba(255,150,36,0.38)";
    c.lineWidth = 1;
    c.strokeRect(x + sc(3.5), y + sc(3.5), pw - sc(7), ph - sc(7));
    c.fillStyle = orange;
    c.fillRect(x - gap - bw, y + sc(2), bw, ph - sc(4));
    c.fillRect(x + pw + gap, y + sc(2), bw, ph - sc(4));
    c.restore();
  };

  // 自适应单行字号绘制，确保像 EVANGELION-02 // PRODUCTION MODEL 这样较长的名称也绝不溢出橙框
  const drawFitText = (text, x, y, maxW, baseSize, weight = 700, fontFam = F_COND) => {
    let fs = baseSize;
    c.font = `${weight} ${fs}px ${fontFam}`;
    const mw = c.measureText(text).width;
    if (mw > maxW && mw > 0) {
      fs = Math.max(10, Math.floor(fs * (maxW / mw)));
      c.font = `${weight} ${fs}px ${fontFam}`;
    }
    c.fillText(text, x, y);
  };

  // 左上：严格对齐原图槽位 [16..424, 16..134]
  const tlX = Math.max(18, px(30));
  const tlY = Math.max(14, py(18));
  const tlW = sc(380);
  const tlH = sc(114);
  drawCrtPlate(tlX, tlY, tlW, tlH);
  c.fillStyle = orangeHot;
  c.textAlign = "left";
  drawFitText(`${unit.nameEn} // ${unit.designation}`, tlX + sc(14), tlY + sc(50), tlW - sc(26), Math.round(sc(38)));
  c.strokeStyle = "rgba(255,150,36,0.52)";
  c.lineWidth = Math.max(1, sc(1.4));
  c.beginPath();
  c.moveTo(tlX + sc(10), tlY + sc(64));
  c.lineTo(tlX + tlW - sc(10), tlY + sc(64));
  c.stroke();
  c.fillStyle = "#D4E8D4";
  c.font = `600 ${Math.round(sc(12))}px ${F_MONO}`;
  c.fillText("STATUS:", tlX + sc(14), tlY + sc(84));
  c.fillText("SYSTEM ACTIVE", tlX + sc(14), tlY + sc(100));
  c.fillStyle = orangeHot;
  c.font = `700 ${Math.round(sc(25))}px ${F_COND}`;
  c.textAlign = "right";
  c.fillText("MAGI-01 ORIGINAL", tlX + tlW - sc(14), tlY + sc(98));

  // 右上：严格对齐原图槽位 [926..1328, 16..164]
  const trW = sc(372);
  const trH = sc(144);
  const trX = Math.min(w - trW - 18, px(942));
  const trY = Math.max(14, py(18));
  drawCrtPlate(trX, trY, trW, trH);
  c.fillStyle = orangeHot;
  c.font = `700 ${Math.round(sc(23))}px ${F_COND}`;
  c.textAlign = "left";
  c.fillText("SYNCHRO RATIO", trX + sc(14), trY + sc(30));
  c.fillStyle = "#D8E4D8";
  c.font = `600 ${Math.round(sc(11.5))}px ${F_MONO}`;
  c.textAlign = "right";
  c.fillText("SYNC LEVEL", trX + trW - sc(14), trY + sc(26));
  c.strokeStyle = "rgba(255,150,36,0.52)";
  c.beginPath();
  c.moveTo(trX + sc(10), trY + sc(39));
  c.lineTo(trX + trW - sc(10), trY + sc(39));
  c.stroke();

  const syncDigits = syncRatio.toFixed(1).padStart(5, "0");
  drawDsegDigits(
    c,
    syncDigits,
    "888.8",
    trX + sc(16),
    trY + sc(122),
    Math.round(sc(66)),
    syncRatio >= 98.5 ? orangeHot : orange,
    "left",
    "%",
  );
  c.fillStyle = orangeHot;
  c.font = `700 ${Math.round(sc(13))}px ${F_COND}`;
  c.textAlign = "right";
  c.fillText("A10 NERVE", trX + trW - sc(14), trY + sc(62));
  c.fillText("LINK", trX + trW - sc(14), trY + sc(76));

  // 左下：严格对齐原图槽位 [16..436, 626..742]
  if (!compact) {
    const blW = sc(392);
    const blH = sc(112);
    const blX = Math.max(18, px(30));
    const blY = Math.min(h - blH - 14, py(628));
    drawCrtPlate(blX, blY, blW, blH);
    c.fillStyle = orangeHot;
    c.font = `700 ${Math.round(sc(48))}px ${F_COND}`;
    c.textAlign = "left";
    c.fillText("PROTECT NO. 666", blX + sc(14), blY + sc(58));
    c.strokeStyle = "rgba(255,150,36,0.52)";
    c.beginPath();
    c.moveTo(blX + sc(10), blY + sc(69));
    c.lineTo(blX + blW - sc(10), blY + sc(69));
    c.stroke();
    c.fillStyle = "#D4E8D4";
    c.font = `600 ${Math.round(sc(11.5))}px ${F_MONO}`;
    c.fillText("MAGI-01", blX + sc(14), blY + sc(87));
    c.fillText("DEFENSE MATRIX", blX + sc(14), blY + sc(102));
    c.fillStyle = magiProgress >= 0.82 ? green : orangeHot;
    c.font = `700 ${Math.round(sc(23))}px ${F_COND}`;
    c.textAlign = "right";
    c.fillText(magiProgress >= 0.82 ? "A10 NERVE LINKED" : "SYNCHRONIZING...", blX + blW - sc(14), blY + sc(99));
  }

  // 右下：严格对齐原图槽位 [928..1328, 678..742]（零黑边！跳过按钮在 Act 3 自动贴靠其上方）
  const stripW = sc(370);
  const stripH = sc(60);
  const stripX = Math.min(w - stripW - 18, px(944));
  const stripY = Math.min(h - stripH - 14, py(680));
  drawCrtPlate(stripX, stripY, stripW, stripH);
  const modes = ["STOP", "SLOW", "NORMAL", "RACING"];
  const activeIdx = syncRatio >= 88 ? 3 : syncRatio >= 45 ? 2 : syncRatio >= 12 ? 1 : 0;
  const cellW = (stripW - sc(18)) / 4;
  modes.forEach((md, idx) => {
    const bx = stripX + sc(9) + idx * cellW;
    const isLit = idx === activeIdx;
    c.fillStyle = isLit ? (idx === 3 ? "#D82828" : orange) : "rgba(255,150,36,0.08)";
    c.fillRect(bx + sc(2), stripY + sc(10), cellW - sc(4), stripH - sc(20));
    c.strokeStyle = isLit ? orangeHot : "rgba(255,150,36,0.45)";
    c.lineWidth = 1;
    c.strokeRect(bx + sc(2), stripY + sc(10), cellW - sc(4), stripH - sc(20));
    c.fillStyle = isLit ? "#FFF4E4" : "rgba(255,168,68,0.68)";
    c.font = `700 ${Math.round(sc(16))}px ${F_COND}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(md, bx + cellW * 0.5, stripY + stripH * 0.52);
  });
  c.textBaseline = "alphabetic";

  c.restore();
}

// ======================================================================
// ACT 4 背景层: 100% 原始清晰度呈现 NERV 格纳库塔吊/钢架/网格/火星 + 动态上升火星粒子！
// ======================================================================
function drawAct4Backdrop(c, w, h, alpha, wallTime, unit, images) {
  if (alpha <= 0.005) return;
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = "#0F060A";
  c.fillRect(0, 0, w, h);

  // 100% 原始清晰度呈现全彩 NERV 格纳库塔吊与红网格，并均匀轻压一层哑光暗纱让前景卡片更突出
  if (images.bgAct4) {
    drawCover(c, images.bgAct4, w, h);
    c.fillStyle = "rgba(5, 2, 7, 0.34)";
    c.fillRect(0, 0, w, h);
  }

  // 动态缓慢飘升的暖金/红橙火星粒子（还原预览图 4 氛围火星）
  c.save();
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < 34; i++) {
    const seed = i * 13.73;
    const side = i % 2 === 0 ? 0.02 + ((i * 0.031) % 0.24) : 0.74 + ((i * 0.029) % 0.24);
    const x = side * w + Math.sin(wallTime * 0.9 + seed) * 14;
    const y = h - (((wallTime * (0.055 + (i % 4) * 0.015) + i * 0.071) % 1) * h);
    const r = 1.2 + (i % 3) * 1.1;
    const flick = 0.5 + 0.5 * Math.sin(wallTime * 4.5 + seed);
    c.globalAlpha = alpha * (0.35 + flick * 0.55);
    c.fillStyle = i % 3 === 0 ? "#FFD278" : "#FF6E42";
    c.shadowColor = "#FF5A2C";
    c.shadowBlur = 8;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();

  c.restore();
}

// ======================================================================
// ACT 5: 剧场版压扁极粗明朝「X号機 起動」启动标题卡
// ======================================================================
function drawAct5LaunchCard(c, w, h, alpha, unit, images) {
  if (alpha <= 0.005) return;
  const p = unit.palette;
  const compact = w < 860;
  const cx = w * 0.5;
  const cy = h * 0.49;

  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = "#050406";
  c.fillRect(0, 0, w, h);

  const g = c.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.42);
  g.addColorStop(0, p.glowHex);
  g.addColorStop(1, "rgba(0,0,0,0)");
  c.save();
  c.globalAlpha = alpha * 0.45;
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  c.restore();

  const barW = Math.min(w * 0.62, 760);
  c.fillStyle = p.accent;
  c.fillRect(cx - barW * 0.5, cy - (compact ? 62 : 98), barW, 2.5);
  c.fillRect(cx - barW * 0.5, cy + (compact ? 64 : 102), barW, 2.5);

  c.fillStyle = p.marking;
  c.font = `700 ${compact ? 12 : 15}px ${F_COND}`;
  c.textAlign = "center";
  c.fillText(`SYNCHRONIZATION 100.0%  //  ${unit.pilotEn}  //  ${unit.cage}`, cx, cy - (compact ? 76 : 114));

  c.save();
  c.translate(cx, cy + 8);
  c.scale(0.84, 1);
  c.font = `900 ${compact ? 56 : 116}px ${F_MINCHO}`;
  c.fillStyle = "#F0EAE0";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(unit.titleJa, 0, 0);
  c.restore();

  c.fillStyle = p.textSecondary;
  c.font = `600 ${compact ? 11 : 14}px ${F_MINCHO}`;
  c.textAlign = "center";
  c.fillText(`${unit.titleEn}  ·  DEEPSEEK HARNESS ONLINE`, cx, cy + (compact ? 88 : 130));

  if (images.dsh) {
    // DSH 鲸鱼标记是 512×377 的横版图形，按原比例绘制避免被压扁成正方形
    const box = compact ? 22 : 28;
    const ratio = (images.dsh.naturalWidth || 512) / (images.dsh.naturalHeight || 377);
    const logoW = Math.min(box * 2.6, box * ratio);
    const logoH = Math.min(box, logoW / ratio);
    c.drawImage(images.dsh, cx - logoW * 0.5, cy + (compact ? 106 : 150), logoW, logoH);
  }
  c.restore();
}

// ======================================================================
// 总 2D 背景与 HUD 调度器
// ======================================================================
export function drawCinemaHud(c, w, h, state) {
  const {
    unit,
    time,
    wallTime,
    wakeAlpha,
    lclFill,
    lclClear,
    magiAlpha,
    magiLocalT,
    magiProgress,
    syncRatio,
    confirmDim,
    titleAlpha,
    lockPulse,
    wipeProgress,
    images,
  } = state;

  c.clearRect(0, 0, w, h);

  if (wakeAlpha > 0.005) {
    drawAct1Wake(c, w, h, wakeAlpha, time, wallTime, unit, images);
  }

  if (lclFill > 0.002 && lclClear < 0.995) {
    drawAct2CockpitBg(c, w, h, 1 - lclClear, unit, images);
  }

  // 确认卡弹出或已确认之后（confirmDim >= 0.98）绝不再绘制 Act 3，彻底消除“卡片结束后又闪回同心圆”的 Bug！
  if (magiAlpha > 0.005 && titleAlpha < 0.98 && confirmDim < 0.98) {
    drawAct3MagiDefense(c, w, h, magiAlpha * (1 - titleAlpha) * (1 - confirmDim), magiLocalT, wallTime, syncRatio, magiProgress, unit, images);
  }

  if (confirmDim > 0.005 && titleAlpha < 0.98) {
    drawAct4Backdrop(c, w, h, confirmDim * (1 - titleAlpha), wallTime, unit, images);
  }

  if (titleAlpha > 0.005) {
    drawAct5LaunchCard(c, w, h, titleAlpha, unit, images);
  }

  if (wipeProgress > 0.001 && wipeProgress < 1) {
    const wipeY = h * wipeProgress;
    // 顶部区域整层已由 root 的 clip-path 掀开（露出来的就是工作台），
    // 这里只需清掉这块画布，省掉一次整宽 destination-out 合成。
    c.clearRect(0, 0, w, wipeY);

    c.save();
    const beam = c.createLinearGradient(0, wipeY - 14, 0, wipeY + 18);
    beam.addColorStop(0, "transparent");
    beam.addColorStop(0.5, unit.palette.markingHot);
    beam.addColorStop(1, "transparent");
    c.fillStyle = beam;
    c.fillRect(0, wipeY - 14, w, 32);
    c.restore();
  }
}
