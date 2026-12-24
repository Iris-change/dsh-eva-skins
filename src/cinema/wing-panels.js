// Act 2 左右座舱全息电子屏 —— 保持原图原生透视与锐利边缘，不做奇怪的 3D 贴屏放大与倾斜旋转
// 仅驱动左屏实时时钟、右屏斜向透视 DSEG7 04:59:88 与 STOP / SLOW / NORMAL / RACING 状态灯实时跳动。

function fmtActivityRemain(secElapsed) {
  const remain = Math.max(0, 299.99 - secElapsed);
  const m = Math.floor(remain / 60);
  const s = Math.floor(remain % 60);
  const cs = Math.floor((remain * 100) % 100);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(m)}:${pad(s)}:${pad(cs)}`;
}

function fmtLeftClock(secElapsed) {
  const remain = Math.max(0, 298.12 - secElapsed);
  const m = Math.floor(remain / 60);
  const s = Math.floor(remain % 60);
  const cs = Math.floor((remain * 100) % 100);
  const pad = (n) => String(n).padStart(2, "0");
  return `${m}:${pad(s)}:${pad(cs)}`;
}

export function createSwivelWingPanels(unit, assetBase = "/eva-skins-assets") {
  const base = assetBase.replace(/\/+$/, "");
  const wrap = document.createElement("div");
  wrap.className = "evsk-wings";
  wrap.setAttribute("aria-hidden", "true");

  wrap.innerHTML = `
    <div class="evsk-wing evsk-wing-left">
      <div class="evsk-wing-frame evsk-wing-frame-l">
        <img class="evsk-wing-art" src="${base}/cinema/wing-left-${unit.key}.webp" alt="" draggable="false" />
        <div class="evsk-wing-left-clock" data-k="leftClock">4:58:12</div>
      </div>
    </div>

    <div class="evsk-wing evsk-wing-right">
      <div class="evsk-wing-frame evsk-wing-frame-r">
        <img class="evsk-wing-art" src="${base}/cinema/wing-right-${unit.key}.webp" alt="" draggable="false" />
        <div class="evsk-wing-right-clock">
          <span class="evsk-wing-rc-ghost">88:88:88</span>
          <span class="evsk-wing-rc-live" data-k="rightClock">04:59:88</span>
        </div>
        <div class="evsk-wing-right-modes">
          <span data-m="0">STOP</span>
          <span data-m="1">SLOW</span>
          <span data-m="2" class="is-lit">NORMAL</span>
          <span data-m="3">RACING</span>
        </div>
      </div>
    </div>
  `;

  const leftWing = wrap.querySelector(".evsk-wing-left");
  const rightWing = wrap.querySelector(".evsk-wing-right");
  const leftClock = wrap.querySelector('[data-k="leftClock"]');
  const rightClock = wrap.querySelector('[data-k="rightClock"]');
  const modeEls = [...wrap.querySelectorAll(".evsk-wing-right-modes span")];

  /**
   * 稳稳嵌入座舱左右（零 CSS 3D 模糊重采样，零怪异贴脸靠近），仅做干净的淡入就位与实时数字跳动
   */
  function update(vis, localT) {
    if (vis <= 0.005) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "flex";
    const alpha = Math.min(1, vis * 1.45);
    wrap.style.opacity = alpha.toFixed(3);

    const settle = 1 - Math.pow(1 - Math.min(1, vis * 1.8), 3);
    const shift = (1 - settle) * 10;
    leftWing.style.transform = `translate3d(${(-shift).toFixed(1)}px, 0, 0)`;
    rightWing.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;

    if (leftClock) leftClock.textContent = fmtLeftClock(localT * 1.05);
    if (rightClock) rightClock.textContent = fmtActivityRemain(localT * 1.05);

    const activeMode = localT > 2.3 ? 3 : localT > 0.8 ? 2 : 1;
    modeEls.forEach((el, idx) => el.classList.toggle("is-lit", idx === activeMode));
  }

  return { el: wrap, update };
}
