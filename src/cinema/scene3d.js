// Three.js 轻量 3D 光学粒子与体积折射层（专精 LCL 注入景深微粒、气泡与斜向光束）
// 已移除旋转线框六边形隧道与浮空神经波形线，背景回归原版克制大气的深度空间。

import * as THREE from "three";
import { resolveLclPalette } from "../shared/units.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function createSoftParticleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.32, "rgba(255,255,255,0.78)");
  g.addColorStop(0.68, "rgba(255,255,255,0.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createSoftShaftTexture() {
  const w = 128;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const gx = ctx.createLinearGradient(0, 0, w, 0);
  gx.addColorStop(0, "rgba(255,255,255,0)");
  gx.addColorStop(0.24, "rgba(255,255,255,0.42)");
  gx.addColorStop(0.5, "rgba(255,255,255,1)");
  gx.addColorStop(0.76, "rgba(255,255,255,0.42)");
  gx.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gx;
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "destination-in";
  const gy = ctx.createLinearGradient(0, 0, 0, h);
  gy.addColorStop(0, "rgba(255,255,255,0)");
  gy.addColorStop(0.2, "rgba(255,255,255,1)");
  gy.addColorStop(0.8, "rgba(255,255,255,1)");
  gy.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gy;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createCinema3D(canvas, unit, { lclOrange = false } = {}) {
  const pal = unit.palette;
  const lclPal = resolveLclPalette(unit, lclOrange);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      // 这里全是加色混合的柔和粒子/羽化光束，MSAA 对观感零贡献却要付 4× 采样成本，
      // 关掉它能明显降低注入阶段的全屏填充压力。
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(new THREE.Color(pal.bg), 0.036);

  const camera = new THREE.PerspectiveCamera(50, 16 / 9, 0.1, 100);
  camera.position.set(0, 0, 10);

  const cLclTop = new THREE.Color(lclPal.lclTop);
  const cMarking = new THREE.Color(pal.marking);
  const cAccent = new THREE.Color(lclOrange ? lclPal.lclJuice : pal.accentHot);

  const disposables = [];
  const track = (obj) => {
    disposables.push(obj);
    return obj;
  };

  const softTex = track(createSoftParticleTexture());

  // ---------- 1. 近景大颗粒 LCL 悬浮光尘（注入阶段璀璨上浮） ----------
  const NEAR_COUNT = 220;
  const nearPos = new Float32Array(NEAR_COUNT * 3);
  const nearSeed = new Float32Array(NEAR_COUNT * 3);
  for (let i = 0; i < NEAR_COUNT; i++) {
    nearPos[i * 3] = (Math.random() - 0.5) * 18;
    nearPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
    nearPos[i * 3 + 2] = -Math.random() * 20 + 4.5;
    nearSeed[i * 3] = 0.5 + Math.random() * 1.5; // 上浮速率
    nearSeed[i * 3 + 1] = Math.random() * Math.PI * 2; // 摆动相位
    nearSeed[i * 3 + 2] = 0.4 + Math.random() * 0.6;
  }
  const nearGeo = track(new THREE.BufferGeometry());
  nearGeo.setAttribute("position", new THREE.BufferAttribute(nearPos, 3));
  const nearMat = track(new THREE.PointsMaterial({
    color: cLclTop,
    map: softTex,
    size: 0.22,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }));
  scene.add(new THREE.Points(nearGeo, nearMat));

  // ---------- 2. 远景细密环境粒子场（微弱景深氛围，绝不杂乱） ----------
  const FAR_COUNT = 260;
  const farPos = new Float32Array(FAR_COUNT * 3);
  const farSeed = new Float32Array(FAR_COUNT * 2);
  for (let i = 0; i < FAR_COUNT; i++) {
    farPos[i * 3] = (Math.random() - 0.5) * 26;
    farPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
    farPos[i * 3 + 2] = -8 - Math.random() * 26;
    farSeed[i * 2] = 0.25 + Math.random() * 0.75;
    farSeed[i * 2 + 1] = Math.random() * Math.PI * 2;
  }
  const farGeo = track(new THREE.BufferGeometry());
  farGeo.setAttribute("position", new THREE.BufferAttribute(farPos, 3));
  const farMat = track(new THREE.PointsMaterial({
    color: cMarking,
    map: softTex,
    size: 0.14,
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }));
  scene.add(new THREE.Points(farGeo, farMat));

  // ---------- 3. LCL 体积折射斜向光束（柔和羽化渐变贴图，零硬边矩形感） ----------
  const shaftTex = track(createSoftShaftTexture());
  const shafts = [];
  const shaftGeo = track(new THREE.PlaneGeometry(4.4, 22));
  for (let i = 0; i < 4; i++) {
    const sMat = track(new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? cLclTop : cAccent,
      map: shaftTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }));
    const mesh = new THREE.Mesh(shaftGeo, sMat);
    mesh.position.set((i - 1.5) * 3.4, 0, -4 - i * 2.2);
    mesh.rotation.z = -0.32 + i * 0.04;
    scene.add(mesh);
    shafts.push({ mesh, mat: sMat, baseX: (i - 1.5) * 3.4, phase: i * 1.4 });
  }

  function resize(w, h) {
    const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
    // 体积雾层不需要满像素密度：封顶 1.5 使全屏加色填充量下降约 44%，
    // 而粒子本身是模糊贴图，肉眼看不出差别。
    renderer.setPixelRatio(Math.min(dpr, 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
  }

  function render({ time = 0, wallTime = time, lclIntensity = 0, lockPulse = 0, titleFade = 0 }) {
    camera.position.x = Math.sin(wallTime * 0.35) * 0.22;
    camera.position.y = Math.cos(wallTime * 0.28) * 0.14;
    camera.lookAt(0, 0, -6);

    const sceneDim = 1 - titleFade * 0.78;
    const boost = 1 + lclIntensity * 2.4 + lockPulse * 1.8;

    // 更新近景 LCL 粒子上浮
    const nAttr = nearGeo.attributes.position;
    for (let i = 0; i < NEAR_COUNT; i++) {
      let y = nAttr.getY(i) + (0.011 + lclIntensity * 0.048) * nearSeed[i * 3];
      if (y > 6.5) y = -6.5;
      const x = nAttr.getX(i) + Math.sin(wallTime * 0.95 + nearSeed[i * 3 + 1]) * (0.006 + lclIntensity * 0.012);
      nAttr.setY(i, y);
      nAttr.setX(i, x);
    }
    nAttr.needsUpdate = true;
    nearMat.opacity = clamp((0.18 + lclIntensity * 0.72) * sceneDim, 0, 0.9);
    nearMat.size = 0.15 + lclIntensity * 0.17 + lockPulse * 0.08;

    // 更新远景光尘
    const fAttr = farGeo.attributes.position;
    for (let i = 0; i < FAR_COUNT; i++) {
      let y = fAttr.getY(i) + (0.006 + lclIntensity * 0.018) * farSeed[i * 2];
      if (y > 8) y = -8;
      fAttr.setY(i, y);
    }
    fAttr.needsUpdate = true;
    farMat.opacity = clamp((0.14 + lclIntensity * 0.32) * sceneDim, 0, 0.55) * Math.min(1.4, boost * 0.5);

    // LCL 斜向体积折射光束
    for (const s of shafts) {
      s.mesh.position.x = s.baseX + Math.sin(wallTime * 0.5 + s.phase) * 0.85;
      s.mat.opacity = lclIntensity * (0.14 + 0.05 * Math.sin(wallTime * 1.7 + s.phase)) * sceneDim;
    }

    renderer.render(scene, camera);
  }

  function dispose() {
    for (const d of disposables) {
      try {
        d.dispose?.();
      } catch {
        /* ignore */
      }
    }
    try {
      renderer.dispose();
    } catch {
      /* ignore */
    }
  }

  return { resize, render, dispose };
}
