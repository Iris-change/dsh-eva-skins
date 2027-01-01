window.__ModuleLoader__.load({ id: "dsh-eva-skins", factory: (require) => {
var __dshRequire = require;
var module = { exports: {} };
var exports = module.exports;
var fs=Object.create;var $e=Object.defineProperty;var gs=Object.getOwnPropertyDescriptor;var bs=Object.getOwnPropertyNames;var hs=Object.getPrototypeOf,xs=Object.prototype.hasOwnProperty;var ys=(e,t)=>{for(var s in t)$e(e,s,{get:t[s],enumerable:!0})},mt=(e,t,s,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of bs(t))!xs.call(e,a)&&a!==s&&$e(e,a,{get:()=>t[a],enumerable:!(n=gs(t,a))||n.enumerable});return e};var ae=(e,t,s)=>(s=e!=null?fs(hs(e)):{},mt(t||!e||!e.__esModule?$e(s,"default",{value:e,enumerable:!0}):s,e)),ws=e=>mt($e({},"__esModule",{value:!0}),e);var fn={};ys(fn,{BRAND_PRIORITY:()=>us,apply:()=>ms,default:()=>kn,inject:()=>ps,name:()=>ds});module.exports=ws(fn);var vt=`/* dsh-eva-skins v3.0 \u2014 \u5DE5\u4F5C\u53F0\u6DF1\u8272\u4E3B\u9898\u3001\u4E94\u5927 NERV \u6A21\u5757\u3001\u80F6\u56CA\u6218\u672F\u6D6E\u7A97\u4E0E\u8BBE\u7F6E\u9762\u677F\u6837\u5F0F */

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 1. \u9876\u8FB9\u8854\u63A5\u7F1D\u3001\u88C5\u7532\u62A4\u8F68\u4E0E\u66B4\u8D70\u9AD8\u80FD\u6001 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-seam {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 2147482400;
  pointer-events: none;
  background: linear-gradient(90deg, var(--evsk-accent), var(--evsk-marking) 55%, var(--evsk-accent));
}

.evsk-frame {
  position: fixed;
  inset: 0;
  z-index: 2147482001;
  pointer-events: none;
  border-left: 3px solid var(--evsk-accent);
  border-right: 3px solid var(--evsk-accent);
  background:
    repeating-linear-gradient(135deg, var(--evsk-accent) 0 5px, transparent 5px 12px) left 1px top 150px / 7px calc(100% - 210px) no-repeat,
    repeating-linear-gradient(45deg, var(--evsk-accent) 0 5px, transparent 5px 12px) right 1px top 150px / 7px calc(100% - 210px) no-repeat;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.evsk-frame::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 3px;
  background: repeating-linear-gradient(125deg, var(--evsk-amber) 0 8px, transparent 8px 17px);
  opacity: 0.65;
}

.evsk-frame::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--evsk-accent), var(--evsk-marking), var(--evsk-accent));
  opacity: 0.85;
}

/* 400% \u66B4\u8D70\u6001\uFF1A\u8FB9\u7F18\u9AD8\u80FD\u8109\u51B2\u4E0E\u9876\u680F\u8B66\u6212\u7EB9\uFF0C\u989C\u8272\u8DDF\u968F\u5F53\u524D\u673A\u4F53\u914D\u8272\uFF08accident-hot / marking-hot\uFF09\uFF0C
   \u4E0D\u518D\u5199\u6B7B\u7EA2\u8272\u2014\u2014\u5426\u5219\u5207\u5230\u96F6\u53F7\u673A\uFF08\u84DD\uFF09\u3001\u521D\u53F7\u673A\uFF08\u7D2B\uFF09\u3001\u516B\u53F7\u673A\uFF08\u7C89\uFF09\u65F6\u8FB9\u6846\u4ECD\u7136\u662F\u7EA2\u7684\uFF0C
   \u770B\u4E0A\u53BB\u5C31\u50CF\u300C\u6CA1\u9002\u914D\u76AE\u80A4\u300D */
html[data-evsk-berserk="on"] .evsk-frame {
  border-left-color: var(--evsk-accent-hot);
  border-right-color: var(--evsk-accent-hot);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--evsk-accent-hot) 42%, transparent),
    inset 0 0 38px color-mix(in srgb, var(--evsk-accent-hot) 16%, transparent);
}

html[data-evsk-berserk="on"] .evsk-frame::before {
  height: 4px;
  background: repeating-linear-gradient(125deg, var(--evsk-accent-hot) 0 10px, var(--evsk-bg) 10px 20px);
  opacity: 0.92;
}

/* \u66B4\u8D70\u8109\u51B2\uFF1A\u4EE5\u524D\u76F4\u63A5\u5728 .evsk-frame \u4E0A\u52A8\u753B box-shadow\uFF08\u5168\u5C4F inset blur 26\u219254px\uFF09\u3002
   \u6D4F\u89C8\u5668\u6CA1\u6CD5\u628A box-shadow \u52A8\u753B\u4EA4\u7ED9\u5408\u6210\u5668\uFF0C\u7B49\u4E8E\u4E3B\u7EBF\u7A0B\u6574\u5C4F\u91CD\u7ED8 60fps\uFF0C\u83DC\u5355/\u5207\u6A21\u5F0F\u65F6\u7ACB\u523B\u663E\u5F62\u3002
   \u73B0\u5728\u628A\u5F3A\u6001\u5149\u6655\u653E\u5230\u72EC\u7ACB\u5B50\u5C42\uFF0C\u53EA\u52A8\u753B opacity\uFF08\u5408\u6210\u5668\u5C5E\u6027\uFF09\uFF0C\u89C2\u611F\u4E00\u81F4\u3001\u4E3B\u7EBF\u7A0B\u51E0\u4E4E\u96F6\u5F00\u9500\u3002 */
.evsk-frame-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--evsk-accent-hot) 68%, transparent),
    inset 0 0 54px color-mix(in srgb, var(--evsk-accent-hot) 24%, transparent);
  will-change: opacity;
}

html[data-evsk-berserk="on"] .evsk-frame-glow {
  animation: evsk-berserk-glow 1.8s ease-in-out infinite;
}

@keyframes evsk-berserk-glow {
  0%, 100% { opacity: 0.34; }
  50% { opacity: 1; }
}

/* 400% \u66B4\u8D70\u94ED\u724C\uFF1A\u79FB\u51FA\u9876\u680F/\u9875\u7B7E\u533A\uFF08DSH \u539F\u751F\u83DC\u5355\u680F 38~78\u3001\u4F1A\u8BDD\u9876\u680F 38~78\u3001\u9875\u7B7E\u6761 78~108\uFF09\uFF0C
   \u56FA\u5B9A\u5728\u5BF9\u8BDD\u533A\u53F3\u4E0A\u89D2\uFF0C\u65E2\u9192\u76EE\u53C8\u4E0D\u538B\u4F4F\u6807\u9898\u4E0E Chat/Trajectory/Context \u9875\u7B7E */
.evsk-berserk-banner {
  position: fixed;
  top: 112px;
  right: 20px;
  left: auto;
  z-index: 2147482410;
  pointer-events: none;
  max-width: min(52vw, 430px);
  padding: 2px 12px;
  background: rgba(24, 6, 9, 0.9);
  border: 1px solid #ff2638;
  border-left: 4px solid #ff8c28;
  color: #ff625c;
  font: 700 10px/1.45 "EVA Mono", "Share Tech Mono", monospace;
  letter-spacing: 0.12em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow: 0 4px 18px rgba(255, 38, 56, 0.34);
  opacity: 0;
  transform: translateY(-14px);
  transition: transform 0.22s ease, opacity 0.22s ease;
}

.evsk-berserk-banner.is-active {
  transform: translateY(0);
  opacity: 1;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 2. NERV \u603B\u90E8\u5DE5\u7A0B\u84DD\u56FE\u80CC\u666F + \u4EBA\u7269\u7EBF\u7A3F + CRT \u626B\u63CF \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-blueprint {
  position: fixed;
  inset: 0;
  z-index: 2147481990;
  pointer-events: none;
  opacity: var(--evsk-blueprint-op, 0.55);
  background-image:
    radial-gradient(64% 48% at 10% 4%, var(--evsk-glow), transparent 68%);
  transition: opacity 0.25s ease;
}

.evsk-bp-ruler {
  position: absolute;
  right: 16px;
  top: 160px;
  bottom: 120px;
  width: 10px;
  opacity: 0.45;
  background: repeating-linear-gradient(
    to bottom,
    var(--evsk-marking) 0 1px,
    transparent 1px 12px
  );
}

.evsk-bp-meta-left,
.evsk-bp-meta-right {
  position: absolute;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font: 400 10px/1.25 "EVA Mono", "Share Tech Mono", monospace;
  letter-spacing: 0.14em;
  color: var(--evsk-text-ter, #91857a);
  opacity: 0.26;
}

/* \u84DD\u56FE\u5750\u6807\u5FAE\u6807\u539F top:58px/left:268px \u4F1A\u538B\u4F4F\u4F1A\u8BDD\u6807\u9898\u4E0E Chat \u9875\u7B7E\uFF0C\u4E0B\u79FB\u5230\u5BF9\u8BDD\u533A\u5DE6\u5916\u4FA7\u7559\u767D */
.evsk-bp-meta-left {
  top: 116px;
  left: 276px;
}

.evsk-bp-meta-right {
  bottom: 18px;
  right: 32px;
  text-align: right;
}

.evsk-lineart {
  position: fixed;
  inset: 0;
  z-index: 2147481995;
  pointer-events: none;
  background-repeat: no-repeat;
  opacity: var(--evsk-lineart-op, 0.24);
  -webkit-mask-image: linear-gradient(90deg, transparent 40%, rgba(0, 0, 0, 0.6) 68%, #000 92%);
  mask-image: linear-gradient(90deg, transparent 40%, rgba(0, 0, 0, 0.6) 68%, #000 92%);
  transition: opacity 0.2s ease;
}

html[data-evsk-skin="asuka"] .evsk-lineart {
  filter: brightness(1.18) contrast(1.08);
}

html[data-evsk-skin="shinji"] .evsk-lineart {
  filter: brightness(1.95) contrast(1.22);
  opacity: calc(var(--evsk-lineart-op, 0.24) * 1.6);
}

/* \u5F00\u673A\u52A8\u753B\uFF08shell.overlay \u91CC\u7684 cinema \u5BBF\u4E3B\uFF09\u6302\u8F7D\u671F\u95F4\uFF0C\u4EBA\u7269\u7EBF\u7A3F\u4E0E\u66B4\u8D70\u94ED\u724C\u4E00\u5F8B\u4E0D\u663E\u793A\uFF1A
   \u5B83\u4EEC\u662F\u6302\u5728 <body> \u4E0A\u7684\u9AD8 z-index \u88C5\u9970\u5C42\uFF0C\u4F1A\u76F4\u63A5\u53E0\u5728\u5F00\u673A\u52A8\u753B\u753B\u9762\u4E0A\u3002
   \u8FD9\u91CC\u7528 :has \u505A CSS \u515C\u5E95\uFF08JS \u4E5F\u4F1A\u6309 runtime.cinemaPlaying \u540C\u6B65 hidden\uFF09\uFF0C\u52A8\u753B\u7ED3\u675F\u5373\u6062\u590D\u3002 */
html:has(.evsk-cinema-host) .evsk-lineart,
html:has(.evsk-cinema-host) .evsk-berserk-banner {
  display: none !important;
}

.evsk-scan {
  position: fixed;
  inset: 0;
  z-index: 2147481998;
  pointer-events: none;
  opacity: var(--evsk-scanline-op, 0.36);
}

.evsk-scan::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0 2px,
    rgba(0, 0, 0, 0.14) 2px 3px
  );
}

.evsk-scan::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 180px;
  background: linear-gradient(
    to bottom,
    transparent 0%,
    color-mix(in srgb, var(--evsk-marking) 5%, transparent) 42%,
    color-mix(in srgb, var(--evsk-marking) 12%, transparent) 50%,
    color-mix(in srgb, var(--evsk-marking) 5%, transparent) 58%,
    transparent 100%
  );
  animation: evsk-sweep 9s linear infinite;
}

@keyframes evsk-sweep {
  0% { transform: translateY(-220px); opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .evsk-scan::after,
  html[data-evsk-berserk="on"] .evsk-frame-glow {
    animation: none !important;
  }
  html[data-evsk-berserk="on"] .evsk-frame-glow { opacity: 0.7; }
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 3. \u4FA7\u680F\u6307\u6325\u53F0 & \u54C1\u724C\u69FD\u4F4D\u6837\u5F0F \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
html[data-evsk-skin] [class*="sidebarCol"] {
  background:
    linear-gradient(165deg, color-mix(in srgb, var(--evsk-sidebar-glow) 85%, transparent) 0%, color-mix(in srgb, var(--evsk-sidebar-glow2) 55%, transparent) 180px, var(--evsk-sidebar) 360px) !important;
  border-right: 1px solid var(--evsk-sidebar-edge) !important;
}

/* DSH 0.3 \u7684\u4FA7\u680F\u628A newSession \u62C6\u6210\u4E86\u591A\u4E2A\u5B50\u8282\u70B9\uFF08newSessionRow / newSessionContent /
   newSessionLabel / newSessionLabelMask / newSessionShortcut\uFF09\uFF0C\u5B50\u4E32\u9009\u62E9\u5668\u4F1A\u628A\u6574\u7EC4
   \u5B50\u8282\u70B9\u90FD\u5957\u4E0A\u6E10\u53D8\u4E0E\u9634\u5F71\uFF0C\u60AC\u505C\u65F6\u51FA\u73B0\u53E0\u5C42\u7EBF\u6846\u3002\u8FD9\u91CC\u53EA\u9501\u5B9A\u6309\u94AE\u672C\u4F53\uFF08<button>\uFF09\u3002 */
html[data-evsk-skin] button[class*="newSession"] {
  background: linear-gradient(90deg, var(--evsk-accent), color-mix(in srgb, var(--evsk-accent) 78%, var(--evsk-marking))) !important;
  /* \u5BBF\u4E3B\u81EA\u5E26\u7684\u63CF\u8FB9\u6846\u5728\u8FD9\u91CC\u4F1A\u53D8\u6210\u673A\u4F53\u6807\u8BB0\u8272\uFF08\u521D\u53F7\u673A\u662F\u8367\u5149\u7EFF\uFF09\uFF0C\u65B9\u6846\u592A\u62A2\u773C\uFF0C\u7EDF\u4E00\u53BB\u6389 */
  border: 0 !important;
  color: #ffffff !important;
  box-shadow: 0 6px 20px color-mix(in srgb, var(--evsk-accent) 32%, transparent) !important;
}

html[data-evsk-skin] button[class*="newSession"]:hover {
  filter: brightness(1.1);
}

.evsk-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* DSH 0.3 \u4FA7\u680F\u54C1\u724C\u69FD\u4F4D\uFF1A\u5BBF\u4E3B\u628A .brandName \u9501\u5728 24px \u9AD8\uFF08\u5355\u884C 18px/24px\uFF09\uFF0C
   \u4E14\u5916\u5C42\u6309\u94AE .brand \u5E26 overflow:hidden\u3002\u8FD9\u91CC\u7528 !important \u89E3\u9664\u69FD\u4F4D\u9AD8\u5EA6/\u88C1\u5207\uFF0C
   \u8BA9\u4E24\u884C\u6807\u9898\u4E0E\u526F\u6807\u9898\u5B8C\u6574\u547C\u5438\uFF0C\u4E0D\u518D\u88AB\u622A\u6389\u534A\u884C\u3002 */
html[data-evsk-skin] [class*="brandName"]:has(.evsk-brand-name) {
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
  overflow: visible !important;
  align-items: center !important;
}
html[data-evsk-skin] [class*="brandIdentity"]:has(.evsk-brand-name) {
  height: auto !important;
  overflow: visible !important;
}
html[data-evsk-skin] [class*="logoRow"] {
  overflow: visible !important;
}
html[data-evsk-skin] [class*="logoRow"] [class*="brand"]:has(.evsk-brand-name) {
  overflow: visible !important;
}

.evsk-brand-name {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  line-height: 1.12;
  gap: 2px;
  min-width: 0;
  overflow: visible;
  padding: 1px 0;
}

.evsk-brand-title {
  font: 700 13px/1.12 "EVA Condensed", "Barlow Condensed", sans-serif;
  letter-spacing: 0.12em;
  color: var(--evsk-text);
  white-space: nowrap;
}

.evsk-brand-sub {
  font: 400 10px/1.15 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-marking);
  opacity: 0.92;
  white-space: nowrap;
}

/* \u65B0\u4F1A\u8BDD\u9996\u5C4F\u54C1\u724C\u677F\uFF1A\u65E0\u5916\u6846\u3001\u65E0\u5E95\u8272\uFF0C\u8BA9 NERV \u6821\u5FBD/IPA \u6587\u672C\u6210\u4E3A\u4E3B\u89D2 */
.evsk-hero-plate {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 4px 8px;
  border: none;
  background: transparent;
}

.evsk-hero-top {
  display: flex;
  align-items: center;
  gap: 12px;
}

.evsk-hero-leaf {
  width: 46px;
  height: 46px;
  object-fit: contain;
}

.evsk-hero-meta {
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 2px;
}

.evsk-hero-code {
  font: 700 13px/1 "EVA Mono", monospace;
  letter-spacing: 0.12em;
  color: var(--evsk-marking);
}

.evsk-hero-pilot {
  font: 600 13px/1 "EVA Condensed", sans-serif;
  letter-spacing: 0.1em;
  color: var(--evsk-text-sec);
}

.evsk-hero-num {
  font: 700 44px/1 "EVA Condensed", sans-serif;
  color: var(--evsk-marking-hot);
  margin-left: 6px;
}

.evsk-hero-ja {
  font: 900 40px/1.15 "Unit02 Mincho", "Noto Serif CJK JP", serif;
  transform: scaleX(0.86);
  letter-spacing: 0.06em;
  color: var(--evsk-text);
  text-align: center;
}

.evsk-hero-en {
  font: 400 12px/1 "EVA Mono", monospace;
  letter-spacing: 0.24em;
  color: var(--evsk-text-ter);
  text-align: center;
}

.evsk-sidebar-replay {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--evsk-border-l2);
  background: color-mix(in srgb, var(--evsk-accent) 14%, transparent);
  color: var(--evsk-marking);
  font: 700 11px/1 "EVA Condensed", sans-serif;
  letter-spacing: 0.12em;
  cursor: pointer;
}

.evsk-sidebar-replay:hover {
  border-color: var(--evsk-marking);
  color: var(--evsk-text);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 4. \u9876\u680F MAGI \xB7 \u7F13\u5B58\u547D\u4E2D \xB7 \u989D\u5EA6\u9065\u6D4B\u80F6\u56CA \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-magi-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 27px;
  padding: 0 9px;
  flex-shrink: 0;
  white-space: nowrap;
  background: color-mix(in srgb, var(--evsk-layer2, #201b25) 90%, transparent);
  border: 1px solid var(--evsk-border-l2, rgba(242, 114, 40, 0.23));
  border-left: 2.5px solid var(--evsk-green, #5ad88e);
  font: 700 11px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.08em;
  color: var(--evsk-text, #f0eae0);
  cursor: pointer;
  user-select: none;
  transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.evsk-magi-pill:hover,
.evsk-magi-pill.is-open {
  background: color-mix(in srgb, var(--evsk-layer3) 94%, transparent);
  border-color: var(--evsk-marking);
  box-shadow: 0 0 14px color-mix(in srgb, var(--evsk-marking) 20%, transparent);
}

.evsk-magi-pill.is-warn {
  border-left-color: var(--evsk-amber);
  color: var(--evsk-amber);
}

.evsk-magi-pill.is-critical {
  border-left-color: #ff2638;
  border-color: rgba(255, 38, 56, 0.58);
  color: #ff6464;
  box-shadow: 0 0 12px rgba(255, 38, 56, 0.28);
}

.evsk-magi-sep {
  width: 1px;
  height: 12px;
  background: var(--evsk-border-l2);
  flex-shrink: 0;
}

.evsk-magi-cache {
  font: 600 10.5px/1 "EVA Mono", monospace;
  color: var(--evsk-text-ter);
  letter-spacing: 0.04em;
}

.evsk-magi-cache b {
  font-weight: 700;
  margin-left: 2px;
}

.evsk-magi-cache.is-hit-high b {
  color: var(--evsk-green-hot);
}

.evsk-magi-cache.is-hit-mid b {
  color: var(--evsk-amber);
}

.evsk-magi-cache.is-hit-low b {
  color: #ff8a5c;
}

.evsk-magi-quota {
  font: 700 10.5px/1 "EVA Mono", monospace;
  color: var(--evsk-marking-hot);
  letter-spacing: 0.02em;
}

.evsk-magi-quota.is-q-warn {
  color: var(--evsk-amber);
}

.evsk-magi-quota.is-q-critical {
  color: #ff5858;
}

.evsk-magi-caret {
  font-size: 9px;
  color: var(--evsk-text-ter);
  transition: transform 0.15s ease;
}

.evsk-magi-pill.is-open .evsk-magi-caret {
  transform: rotate(180deg);
  color: var(--evsk-marking-hot);
}

.evsk-magi-diamonds {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.evsk-magi-diamonds i {
  display: block;
  width: 6px;
  height: 6px;
  transform: rotate(45deg);
  border: 1px solid var(--evsk-border-l3);
  background: transparent;
}

.evsk-magi-diamonds i.is-lit {
  background: var(--evsk-green);
  border-color: var(--evsk-green-hot);
  box-shadow: 0 0 6px var(--evsk-green);
}

.evsk-magi-pill.is-warn .evsk-magi-diamonds i.is-lit {
  background: var(--evsk-amber);
  border-color: var(--evsk-amber);
  box-shadow: 0 0 6px var(--evsk-amber);
}

.evsk-magi-pill.is-critical .evsk-magi-diamonds i.is-lit {
  background: #ff2638;
  border-color: #ff625c;
  box-shadow: 0 0 8px #ff2638;
}

.evsk-magi-tag {
  color: var(--evsk-text-ter);
  font-size: 10px;
}

.evsk-magi-val {
  font: 700 italic 12.5px/1 "EVA DSEG7", "EVA Mono", monospace;
  font-variant-numeric: tabular-nums;
}

.evsk-magi-val small {
  font: 700 10px/1 "EVA Condensed", sans-serif;
  font-style: normal;
  margin-left: 2px;
}

.evsk-magi-alert {
  padding: 1px 5px;
  background: rgba(255, 38, 56, 0.22);
  border: 1px solid currentColor;
  font: 900 10px/1.2 "Unit02 Mincho", serif;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 5. \u6D3B\u52A8\u9650\u754C / \u5185\u90E8\u7535\u6E90\u7535\u91CF\u4EEA\u8868 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-battery {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 26px;
  padding: 0 9px;
  flex-shrink: 0;
  white-space: nowrap;
  background: color-mix(in srgb, var(--evsk-layer2, #201b25) 86%, transparent);
  border: 1px solid var(--evsk-border-l2, rgba(242, 114, 40, 0.23));
  font: 700 10.5px/1 "EVA Condensed", sans-serif;
  letter-spacing: 0.08em;
}

.evsk-battery.is-external {
  color: var(--evsk-text-sec, #c2b6a8);
}

.evsk-battery.is-internal {
  border-color: var(--evsk-marking, #f27228);
  color: var(--evsk-marking-hot, #ff9852);
  box-shadow: 0 0 12px color-mix(in srgb, var(--evsk-marking, #f27228) 22%, transparent);
}

.evsk-battery.is-critical {
  border-color: #ff2638;
  color: #ff625c;
}

.evsk-battery-mode {
  font-weight: 700;
  flex-shrink: 0;
}

/* \u6807\u9898\u884C\u4E0D\u8DB3\u65F6\u7528 EXT \u77ED\u6587\u6848\u66FF\u6362 EXTERNAL\uFF0C\u4FDD\u7559 8 \u683C\u7535\u91CF */
.evsk-battery-mode-short {
  display: none;
}

.evsk-battery-cells {
  display: inline-flex;
  gap: 2px;
  flex-shrink: 0;
}

.evsk-battery-cells i {
  display: block;
  width: 4px;
  height: 11px;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.18);
}

.evsk-battery.is-external .evsk-battery-cells i.is-on {
  background: var(--evsk-green, #5ad88e);
}

.evsk-battery.is-internal .evsk-battery-cells i.is-on {
  background: var(--evsk-marking, #f27228);
  box-shadow: 0 0 4px var(--evsk-marking, #f27228);
}

.evsk-battery.is-critical .evsk-battery-cells i.is-on {
  background: #ff2638;
}

.evsk-battery-clock {
  font: 700 italic 12.5px/1 "EVA DSEG7", "EVA Mono", monospace;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.evsk-battery-clock small {
  font-size: 9.5px;
  opacity: 0.8;
}

.evsk-battery-umb {
  font: 400 9.5px/1 "EVA Mono", monospace;
  color: var(--evsk-green, #5ad88e);
  opacity: 0.9;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 6. \u601D\u8003\u540C\u6B65\u7387 / 400% \u66B4\u8D70\u5FBD\u7AE0 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-effort-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 26px;
  padding: 0 8px;
  flex-shrink: 0;
  white-space: nowrap;
  border: 1px solid var(--evsk-border-l3, rgba(242, 114, 40, 0.38));
  background: color-mix(in srgb, var(--evsk-layer2, #201b25) 86%, transparent);
  color: var(--evsk-text, #f0eae0);
  font: 700 11px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.evsk-effort-badge.is-full {
  border-color: var(--evsk-green, #5ad88e);
  color: var(--evsk-green-hot, #84f0b0);
}

.evsk-effort-badge.is-berserk {
  border-color: #ff2638;
  background: rgba(180, 20, 32, 0.28);
  color: #ff625c;
  box-shadow: 0 0 12px rgba(255, 38, 56, 0.32);
}

.evsk-effort-badge.is-error {
  border-color: var(--evsk-amber, #ebc23c);
  background: rgba(235, 194, 60, 0.12);
  color: var(--evsk-amber, #ebc23c);
  cursor: help;
}

.evsk-effort-num {
  /* DSEG7 \u6570\u7801\u5B57\u4F53\u5728 12px \u4E0B\u5B57\u91CD\u53D1\u865A\u3001\u4E0E\u539F\u751F composer \u9AD8\u5EA6\u9519\u4F4D\uFF1B
     \u6539\u7528\u7B49\u5BBD EVA Mono + \u6574\u6570\u50CF\u7D20\u884C\u9AD8\uFF0C\u6570\u5B57\u8FB9\u7F18\u66F4\u5E72\u51C0\u4E14\u5782\u76F4\u5C45\u4E2D */
  display: inline-flex;
  align-items: center;
  font: 700 11.5px/1.15 "EVA Mono", "Share Tech Mono", monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 7. \u5BF9\u8BDD\u53F0\u6807\u5FD7\u6027\u300C\u80F6\u56CA\u6218\u672F\u6D6E\u7A97\u300D \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-capsule {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 28px;
  padding: 0 10px;
  margin-right: 2px;
  border: 1px solid var(--evsk-border-l3, rgba(255, 255, 255, 0.24));
  background: color-mix(in srgb, var(--evsk-accent, #4a5568) 20%, var(--evsk-layer2, #181a22));
  color: var(--evsk-text, #f0eae0);
  font: 700 11.5px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  user-select: none;
}

.evsk-capsule:hover,
.evsk-capsule.is-open {
  background: color-mix(in srgb, var(--evsk-accent, #4a5568) 32%, var(--evsk-layer2, #181a22));
  border-color: var(--evsk-marking-hot, #e2e8f0);
  box-shadow: 0 0 12px color-mix(in srgb, var(--evsk-marking, #94a3b8) 26%, transparent);
}

.evsk-capsule[data-on="false"] {
  border-color: rgba(255, 255, 255, 0.22);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8a7f74);
}

.evsk-capsule.is-berserk {
  border-color: #ff2638;
  background: rgba(210, 24, 38, 0.28);
  color: #ff9c8a;
}

.evsk-capsule-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--evsk-marking, #f27228);
  box-shadow: 0 0 6px var(--evsk-marking, #f27228);
}

.evsk-capsule[data-on="false"] .evsk-capsule-dot:not(.has-update) {
  background: #6b7480;
  box-shadow: none;
}

.evsk-capsule-dot.has-update {
  background: #ff3b30;
  box-shadow: 0 0 8px #ff3b30;
}

.evsk-capsule-caret {
  font-size: 9px;
  opacity: 0.7;
}

/* \u6D6E\u7A97\u672C\u4F53\uFF08\u4E09\u6807\u7B7E\u6218\u672F\u63A7\u5236\u53F0\uFF09 */
.evsk-pod {
  position: fixed;
  z-index: 2147482800;
  width: 344px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 144px);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: color-mix(in srgb, var(--evsk-layer1, #16141a) 97%, #050508);
  border: 1px solid var(--evsk-border-l3, rgba(242, 114, 40, 0.45));
  border-top: 2px solid var(--evsk-accent, #c8282e);
  box-shadow: 0 24px 58px rgba(0, 0, 0, 0.84), inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  color: var(--evsk-text, #f0eae0);
  font: 500 12px/1.35 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  animation: evsk-pod-in 0.14s ease-out both;
}

.evsk-pod.is-wide {
  width: 376px;
}

.evsk-pod-tel-wrap {
  padding: 0 !important;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;
  max-height: calc(100vh - 186px);
  scrollbar-width: thin;
  scrollbar-color: var(--evsk-border-l3) transparent;
}

@keyframes evsk-pod-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

.evsk-pod-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  border-bottom: 1px solid var(--evsk-border-l2, rgba(255, 255, 255, 0.12));
  background: color-mix(in srgb, var(--evsk-bg, #101014) 75%, transparent);
}

.evsk-pod-tabs {
  display: flex;
  gap: 4px;
}

.evsk-pod-tab {
  border: 1px solid transparent;
  background: transparent;
  color: var(--evsk-text-ter, #91857a);
  padding: 4px 9px;
  font: 700 11.5px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.evsk-pod-tab.is-active {
  background: color-mix(in srgb, var(--evsk-accent, #c8282e) 26%, transparent);
  border-color: var(--evsk-border-l3, rgba(242, 114, 40, 0.45));
  color: var(--evsk-text, #f0eae0);
}

.evsk-pod-ver {
  font: 400 10px/1 "EVA Mono", monospace;
  color: var(--evsk-marking, #f27228);
}

.evsk-pod-body {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--evsk-border-l3) transparent;
}

.evsk-pod-units {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.evsk-pod-unit {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 6px 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-left: 3px solid var(--u-accent, #555);
  background: rgba(255, 255, 255, 0.02);
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease, border-color 0.12s ease;
}

.evsk-pod-unit:hover {
  background: color-mix(in srgb, var(--u-accent, #888) 14%, transparent);
}

.evsk-pod-unit.is-active {
  background: color-mix(in srgb, var(--u-accent, #888) 24%, transparent);
  border-color: var(--u-mark, #aaa);
}

.evsk-pod-avatar-wrap {
  position: relative;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border: 1px solid var(--u-mark, #aaa);
  background: #0d0e14;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.evsk-pod-avatar-wrap::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  box-shadow: inset 0 0 7px rgba(0, 0, 0, 0.48);
}

.evsk-pod-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
  display: block;
}

.evsk-pod-off-tag {
  font: 700 10px/1 "EVA Mono", monospace;
  letter-spacing: 0.1em;
  color: var(--evsk-text-ter, #8f8a84);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 2px 5px;
}

.evsk-pod-unit-mark {
  width: 22px;
  height: 22px;
  object-fit: contain;
  flex-shrink: 0;
}

.evsk-pod-unit-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.evsk-pod-unit-main b {
  font-size: 12.5px;
  letter-spacing: 0.06em;
}

.evsk-pod-unit-main small {
  font-size: 10.5px;
  color: var(--evsk-text-ter, #8f8a84);
}

.evsk-pod-unit-num {
  font: 700 18px/1 "EVA Condensed", sans-serif;
  color: var(--u-mark, #aaa);
}

.evsk-pod-actions {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
}

.evsk-pod-actions.evsk-pod-actions-4 {
  grid-template-columns: repeat(4, 1fr);
}

.evsk-pod-act.is-audio-on {
  border-color: var(--evsk-border-l3, rgba(242, 114, 40, 0.4));
  color: var(--evsk-marking-hot, #ff9852);
}

.evsk-pod-act {
  height: 28px;
  padding-inline: 2px;
  white-space: nowrap;
  border: 1px solid var(--evsk-border-l2, rgba(255, 255, 255, 0.14));
  background: rgba(255, 255, 255, 0.04);
  color: var(--evsk-text, #f0eae0);
  font: 700 11px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-pod-act:hover:not(:disabled) {
  border-color: var(--evsk-marking, #f27228);
}

.evsk-pod-act.is-danger {
  border-color: #ff2638;
  background: rgba(220, 28, 42, 0.34);
  color: #ff9c8a;
}

.evsk-pod-act:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.evsk-pod-update {
  box-sizing: border-box;
  width: 100%;
  text-align: center;
  padding: 6px 8px;
  border: 1px solid #ff5a4e;
  background: rgba(255, 59, 48, 0.14);
  color: #ff9a7a;
  font: 600 11px/1.2 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-pod-manual code {
  display: block;
  user-select: all;
  overflow-wrap: anywhere;
}

.evsk-pod-zip {
  color: inherit;
  text-align: center;
  text-decoration: underline;
}

/* Tab 2 \u6ED1\u5757\u4E0E\u5F00\u5173\u77E9\u9635 */
.evsk-pod-slider {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11.5px;
}

.evsk-pod-slider span {
  display: flex;
  justify-content: space-between;
  color: var(--evsk-text-sec, #bbb);
}

.evsk-pod-slider b {
  font: 700 11px/1 "EVA Mono", monospace;
  color: var(--evsk-marking-hot, #ff9852);
}

.evsk-pod-slider input[type="range"] {
  width: 100%;
  accent-color: var(--evsk-marking, #f27228);
}

.evsk-pod-mode-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: var(--evsk-text-sec, #bbb);
}

.evsk-pod-pills {
  display: flex;
  gap: 3px;
}

.evsk-pod-pill {
  padding: 3px 7px;
  border: 1px solid var(--evsk-border-l2, rgba(255, 255, 255, 0.14));
  background: transparent;
  color: var(--evsk-text-ter, #888);
  font: 700 11px/1 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-pod-pill.is-on {
  border-color: var(--evsk-marking, #f27228);
  background: color-mix(in srgb, var(--evsk-accent, #c8282e) 30%, transparent);
  color: #fff;
}

/* \u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165\u70B9\u4EAE\u6001\uFF1A\u65E0\u8BBA\u5F53\u524D\u5904\u4E8E\u54EA\u5957\u673A\u4F53\u8272\uFF0C\u90FD\u7528\u6807\u5FD7\u6027\u6696\u6A59\u8272\u660E\u786E\u63D0\u793A\u5DF2\u5F00\u542F */
.evsk-pod-pill-lcl.is-on {
  border-color: #f9b85c;
  background: rgba(217, 106, 36, 0.34);
  color: #fff3de;
}

.evsk-pod-checks {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
}

.evsk-pod-chk {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 7px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.02);
  color: var(--evsk-text-ter, #888);
  font: 600 11px/1 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-pod-chk i {
  width: 7px;
  height: 7px;
  border: 1px solid currentColor;
}

.evsk-pod-chk.is-on {
  border-color: var(--evsk-border-l3, rgba(242, 114, 40, 0.45));
  color: var(--evsk-text, #f0eae0);
}

.evsk-pod-chk.is-on i {
  background: var(--evsk-green, #5ad88e);
  border-color: var(--evsk-green-hot, #84f0b0);
}

.evsk-pod-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 4px;
  border-top: 1px solid var(--evsk-border-l1, rgba(255, 255, 255, 0.08));
}

.evsk-pod-reset {
  border: 0;
  background: transparent;
  color: var(--evsk-marking, #f27228);
  font-size: 11px;
  cursor: pointer;
  padding: 0;
}

.evsk-pod-hint {
  font: 400 10px/1 "EVA Mono", monospace;
  color: var(--evsk-text-ter, #777);
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 8. \u8BBE\u7F6E\u9875\u955C\u50CF\u533A\u5757\uFF08Settings -> General -> EVA\uFF09 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-settings {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px 16px;
  border: 1px solid var(--evsk-border-l2, rgba(255, 255, 255, 0.14));
  border-left: 3px solid var(--evsk-accent, #c8282e);
  background: color-mix(in srgb, var(--evsk-layer1, #16141a) 75%, transparent);
}

.evsk-settings-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.evsk-settings-title {
  font: 900 16px/1.2 "Unit02 Mincho", "Microsoft YaHei", serif;
  color: var(--evsk-text, inherit);
}

.evsk-settings-desc {
  margin-top: 3px;
  font-size: 12px;
  color: var(--evsk-text-ter, #8a8a8a);
}

.evsk-settings-actions {
  display: flex;
  gap: 8px;
}

.evsk-btn {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--evsk-marking, #f27228);
  background: var(--evsk-accent, #c8282e);
  color: #fff;
  font: 700 12px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-btn-ghost {
  background: transparent;
  color: var(--evsk-marking, #f27228);
}

.evsk-unit-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.evsk-unit-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-left: 3px solid var(--card-accent, #666);
  background: rgba(255, 255, 255, 0.03);
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.evsk-unit-card.is-active {
  border-color: var(--card-mark, #ff9852);
  background: color-mix(in srgb, var(--card-accent, #c8282e) 22%, transparent);
}

.evsk-unit-card-icon {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.evsk-unit-card-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.evsk-unit-card-info strong {
  font-size: 12.5px;
}

.evsk-unit-card-info small {
  font-size: 10.5px;
  opacity: 0.72;
}

.evsk-settings-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 6px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.evsk-settings-label {
  font-size: 13px;
  font-weight: 600;
}

.evsk-settings-sliders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
}

.evsk-slider-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.evsk-slider-row span {
  display: flex;
  justify-content: space-between;
}

.evsk-slider-row input {
  width: 100%;
  accent-color: var(--evsk-marking, #f27228);
}

.evsk-seg-group {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.evsk-seg-btn {
  padding: 4px 9px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  cursor: pointer;
}

.evsk-seg-btn.is-on {
  border-color: var(--evsk-marking, #f27228);
  background: color-mix(in srgb, var(--evsk-accent, #c8282e) 28%, transparent);
}

.evsk-seg-btn-lcl.is-on {
  border-color: #f9b85c;
  background: rgba(217, 106, 36, 0.32);
  color: #fff3de;
}

.evsk-switch {
  position: relative;
  width: 36px;
  height: 20px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
  flex-shrink: 0;
}

.evsk-switch.is-on {
  border-color: var(--evsk-marking, #f27228);
  background: color-mix(in srgb, var(--evsk-accent, #c8282e) 48%, transparent);
}

.evsk-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  background: #d8d2c8;
  transition: transform 0.14s ease;
}

.evsk-switch.is-on .evsk-switch-thumb {
  transform: translateX(16px);
  background: var(--evsk-marking-hot, #ff9852);
}

.is-dim {
  opacity: 0.45;
  pointer-events: none;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 9. NERV \u4F5C\u6218\u8D44\u6E90\u9065\u6D4B\u9A7E\u9A76\u8231 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.evsk-telemetry-pop {
  position: fixed;
  z-index: 2147482820;
  width: 388px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 108px);
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--evsk-border-l3) transparent;
  background: color-mix(in srgb, var(--evsk-layer1, #16141a) 97%, #040508);
  border: 1px solid var(--evsk-border-l3, rgba(242, 114, 40, 0.45));
  border-top: 2px solid var(--evsk-accent, #c8282e);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.84), inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  color: var(--evsk-text, #f0eae0);
  animation: evsk-tel-in 0.14s ease-out both;
}

@keyframes evsk-tel-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: none; }
}

.evsk-cockpit {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 9px 9px;
  font: 500 11.5px/1.3 "Microsoft YaHei UI", "EVA Condensed", sans-serif;
}

.evsk-cockpit.is-compact {
  padding: 7px 8px 8px;
  gap: 6px;
}

.evsk-cp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--evsk-border-l2, rgba(255, 255, 255, 0.12));
}

.evsk-cp-head-l,
.evsk-cp-head-r {
  display: flex;
  align-items: center;
  gap: 6px;
}

.evsk-cp-secret {
  padding: 1px 4px;
  border: 1px solid var(--evsk-accent-hot, #e83e44);
  background: color-mix(in srgb, var(--evsk-accent, #c8282e) 22%, transparent);
  color: var(--evsk-accent-hot, #ff6c6c);
  font: 900 10px/1.15 "Unit02 Mincho", serif;
  letter-spacing: 0.05em;
}

.evsk-cp-title {
  font: 700 12px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.08em;
  color: var(--evsk-text);
}

.evsk-cp-live-run {
  padding: 1px 5px;
  border: 1px solid var(--evsk-marking);
  color: var(--evsk-marking-hot);
  font: 700 9.5px/1.2 "EVA Mono", monospace;
  animation: evsk-pulse-soft 1.4s ease-in-out infinite;
}

@keyframes evsk-pulse-soft {
  0%, 100% { opacity: 0.65; }
  50% { opacity: 1; }
}

.evsk-cp-src {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border: 1px solid var(--evsk-border-l2);
  font: 700 9.5px/1 "EVA Mono", monospace;
  letter-spacing: 0.06em;
}

.evsk-cp-src i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
}

.evsk-cp-src.is-live {
  border-color: color-mix(in srgb, var(--evsk-green) 55%, transparent);
  background: color-mix(in srgb, var(--evsk-green) 14%, transparent);
  color: var(--evsk-green-hot);
}

.evsk-cp-src.is-live i {
  background: var(--evsk-green-hot);
  box-shadow: 0 0 6px var(--evsk-green);
}

.evsk-cp-src.is-local {
  border-color: color-mix(in srgb, var(--evsk-amber) 48%, transparent);
  background: color-mix(in srgb, var(--evsk-amber) 12%, transparent);
  color: var(--evsk-amber);
}

.evsk-cp-src.is-local i {
  background: var(--evsk-amber);
}

.evsk-cp-icon-btn {
  width: 20px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--evsk-border-l2);
  background: rgba(255, 255, 255, 0.04);
  color: var(--evsk-text-sec);
  font-size: 12px;
  cursor: pointer;
}

.evsk-cp-icon-btn:hover {
  border-color: var(--evsk-marking);
  color: var(--evsk-text);
}

.evsk-cp-icon-btn.is-spin {
  animation: evsk-spin 0.9s linear infinite;
}

@keyframes evsk-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.evsk-cp-card {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 8px;
  background: color-mix(in srgb, var(--evsk-bg, #101014) 55%, var(--evsk-layer2, #201b25));
  border: 1px solid var(--evsk-border-l1, rgba(255, 255, 255, 0.1));
  border-left: 2px solid var(--evsk-border-l3);
}

.evsk-cp-card.is-ctx-ok { border-left-color: var(--evsk-green); }
.evsk-cp-card.is-ctx-warn { border-left-color: var(--evsk-amber); }
.evsk-cp-card.is-ctx-critical { border-left-color: #ff2638; border-color: rgba(255, 38, 56, 0.45); }
.evsk-cp-card.is-hit-high { border-left-color: var(--evsk-green); }
.evsk-cp-card.is-hit-mid { border-left-color: var(--evsk-amber); }
.evsk-cp-card.is-hit-low { border-left-color: #ff8a5c; }
.evsk-cp-card.is-quota-ok { border-left-color: var(--evsk-marking); }
.evsk-cp-card.is-quota-warn { border-left-color: var(--evsk-amber); }
.evsk-cp-card.is-quota-critical { border-left-color: #ff2638; }

.evsk-cp-row-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.evsk-cp-sec-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font: 700 11px/1 "EVA Condensed", "Microsoft YaHei UI", sans-serif;
  letter-spacing: 0.08em;
  color: var(--evsk-text-sec);
  text-transform: uppercase;
}

.evsk-cp-diamonds {
  display: inline-flex;
  gap: 3px;
}

.evsk-cp-diamonds i {
  width: 5px;
  height: 5px;
  transform: rotate(45deg);
  border: 1px solid var(--evsk-border-l3);
}

.evsk-cp-diamonds i.is-lit {
  background: var(--evsk-green);
  border-color: var(--evsk-green-hot);
  box-shadow: 0 0 5px var(--evsk-green);
}

.evsk-cp-card.is-ctx-warn .evsk-cp-diamonds i.is-lit {
  background: var(--evsk-amber);
  border-color: var(--evsk-amber);
  box-shadow: 0 0 5px var(--evsk-amber);
}

.evsk-cp-card.is-ctx-critical .evsk-cp-diamonds i.is-lit {
  background: #ff2638;
  border-color: #ff625c;
  box-shadow: 0 0 6px #ff2638;
}

.evsk-cp-ctx-right,
.evsk-cp-hit-nums {
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
}

.evsk-cp-mode-chip {
  padding: 2px 5px;
  border: 1px solid var(--evsk-border-l2);
  background: rgba(255, 255, 255, 0.04);
  color: var(--evsk-marking-hot);
  font: 700 9.5px/1 "EVA Mono", monospace;
  letter-spacing: 0.06em;
  cursor: pointer;
}

.evsk-cp-mode-chip:hover {
  border-color: var(--evsk-marking);
}

.evsk-cp-dseg {
  font: 700 italic 16px/1 "EVA DSEG7", "EVA Mono", monospace;
  font-variant-numeric: tabular-nums;
  color: var(--evsk-text);
  letter-spacing: 0.02em;
}

.evsk-cp-dseg small {
  font: 700 10px/1 "EVA Condensed", sans-serif;
  font-style: normal;
  margin-left: 2px;
  opacity: 0.8;
}

.evsk-cp-dseg.is-hit-high { color: var(--evsk-green-hot); }
.evsk-cp-dseg.is-hit-mid { color: var(--evsk-amber); }
.evsk-cp-dseg.is-hit-low { color: #ff8a5c; }
.evsk-cp-card.is-ctx-warn .evsk-cp-dseg { color: var(--evsk-amber); }
.evsk-cp-card.is-ctx-critical .evsk-cp-dseg { color: #ff5858; text-shadow: 0 0 10px rgba(255, 38, 56, 0.45); }

.evsk-cp-hit-sub {
  font: 500 10.5px/1 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-ter);
}

.evsk-cp-hit-sub b {
  color: var(--evsk-text-sec);
  font-weight: 700;
}

.evsk-cp-subrow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.evsk-cp-mono {
  font: 400 10.5px/1.2 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-sec);
}

.evsk-cp-badge {
  padding: 1px 5px;
  border: 1px solid var(--evsk-border-l2);
  font: 700 9.5px/1.2 "EVA Mono", "Unit02 Mincho", monospace;
  letter-spacing: 0.05em;
}

.evsk-cp-badge.is-ok {
  color: var(--evsk-green-hot);
  border-color: color-mix(in srgb, var(--evsk-green) 45%, transparent);
  background: color-mix(in srgb, var(--evsk-green) 10%, transparent);
}

.evsk-cp-badge.is-warn {
  color: var(--evsk-amber);
  border-color: color-mix(in srgb, var(--evsk-amber) 55%, transparent);
  background: color-mix(in srgb, var(--evsk-amber) 14%, transparent);
}

.evsk-cp-badge.is-critical {
  color: #ff6c6c;
  border-color: #ff2638;
  background: rgba(255, 38, 56, 0.2);
}

.evsk-cp-badge.is-standby {
  color: var(--evsk-text-ter);
}

/* 10 \u683C\u5206\u6BB5\u80FD\u91CF\u69FD\uFF08\u4E0A\u4E0B\u6587 & \u6D3B\u52A8\u9650\u754C\u7535\u6C60\uFF09 */
.evsk-cp-cells10,
.evsk-cp-bat10 {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 3px;
}

.evsk-cp-cells10 i {
  height: 7px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.evsk-cp-cells10.is-lvl-ok i.is-on {
  background: var(--evsk-green-hot);
  box-shadow: 0 0 7px color-mix(in srgb, var(--evsk-green) 58%, transparent);
}

.evsk-cp-cells10.is-lvl-warn i.is-on {
  background: #f5b932;
  box-shadow: 0 0 7px rgba(245, 185, 50, 0.55);
}

.evsk-cp-cells10.is-lvl-critical i.is-on {
  background: #ff2e42;
  box-shadow: 0 0 8px rgba(255, 46, 66, 0.68);
}

.evsk-cp-bat10 i {
  height: 9px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.evsk-cp-bat10 i.is-on.is-ok {
  background: var(--evsk-marking);
  box-shadow: 0 0 6px color-mix(in srgb, var(--evsk-marking) 45%, transparent);
}

.evsk-cp-bat10 i.is-on.is-warn {
  background: var(--evsk-amber);
}

.evsk-cp-bat10 i.is-on.is-critical {
  background: #ff2638;
  box-shadow: 0 0 7px rgba(255, 38, 56, 0.6);
}

/* \u4E0A\u4E0B\u6587\u4E09\u6BB5\u6784\u6210\u6761 */
.evsk-cp-bd {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 1px;
}

.evsk-cp-bd-bar,
.evsk-cp-hit-bar {
  display: flex;
  height: 4px;
  width: 100%;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
  gap: 1px;
}

.evsk-cp-bd-bar .is-sys,
.evsk-cp-bd-legend i.is-sys { background: #6b9eff; }
.evsk-cp-bd-bar .is-tool,
.evsk-cp-bd-legend i.is-tool { background: var(--evsk-amber, #ebc23c); }
.evsk-cp-bd-bar .is-msg,
.evsk-cp-bd-legend i.is-msg { background: var(--evsk-marking, #f27228); }
.evsk-cp-card.is-ctx-critical .evsk-cp-bd-bar .is-msg,
.evsk-cp-card.is-ctx-critical .evsk-cp-bd-legend i.is-msg { background: #ff4558; }

.evsk-cp-bd-legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 400 10px/1 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-ter);
}

.evsk-cp-bd-legend span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.evsk-cp-bd-legend i {
  width: 6px;
  height: 6px;
  display: inline-block;
}

.evsk-cp-tip {
  padding: 5px 7px;
  background: color-mix(in srgb, var(--evsk-amber) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--evsk-amber) 48%, transparent);
  color: var(--evsk-amber);
  font-size: 10.5px;
  line-height: 1.35;
}

.evsk-cp-tip.is-critical {
  background: rgba(255, 38, 56, 0.16);
  border-color: rgba(255, 58, 72, 0.72);
  color: #ff7a7a;
}

.evsk-cp-tip code {
  padding: 0 3px;
  background: rgba(0, 0, 0, 0.35);
  font-family: "EVA Mono", monospace;
}

/* \u7F13\u5B58\u547D\u4E2D\u6761 + KPI \u683C */
.evsk-cp-hit-bar .is-read { background: var(--evsk-green); }
.evsk-cp-hit-bar .is-write { background: var(--evsk-amber); }
.evsk-cp-hit-bar .is-miss { background: rgba(255, 110, 96, 0.58); }

.evsk-cp-kpi3,
.evsk-cp-kpi4 {
  display: grid;
  gap: 5px;
}

.evsk-cp-kpi3 { grid-template-columns: repeat(3, 1fr); }
.evsk-cp-kpi4 { grid-template-columns: repeat(4, 1fr); }

.evsk-cp-kpi3 > div,
.evsk-cp-kpi4 > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 6px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.evsk-cp-kpi3 small,
.evsk-cp-kpi4 small {
  font-size: 9.5px;
  color: var(--evsk-text-ter);
  white-space: nowrap;
}

.evsk-cp-kpi3 b,
.evsk-cp-kpi4 b {
  font: 700 12px/1.1 "EVA Mono", monospace;
  color: var(--evsk-text);
}

.evsk-cp-kpi3 b.is-green,
.evsk-cp-kpi4 b.is-green,
.evsk-cp-save-line .is-green { color: var(--evsk-green-hot); }

.evsk-cp-kpi3 b.is-amber,
.evsk-cp-kpi4 b.is-amber { color: var(--evsk-amber); }

.evsk-cp-kpi4 b.is-mark { color: var(--evsk-marking-hot); }

.evsk-cp-save-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font: 500 10.5px/1.2 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-sec);
  padding-top: 2px;
}

/* \u5269\u4F59\u989D\u5EA6 + \u5DF2\u6D88\u8017\u4E09\u7EF4\u5EA6 */
.evsk-cp-countdown {
  font: 400 10px/1 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-ter);
}

.evsk-cp-quota-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.evsk-cp-quota-main {
  display: flex;
  align-items: center;
  gap: 10px;
}

.evsk-cp-quota-pct {
  font-size: 19px;
  color: var(--evsk-marking-hot);
}

.evsk-cp-card.is-quota-warn .evsk-cp-quota-pct { color: var(--evsk-amber); }
.evsk-cp-card.is-quota-critical .evsk-cp-quota-pct { color: #ff5858; }

.evsk-cp-quota-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.evsk-cp-quota-meta b {
  font: 700 12px/1.15 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text);
}

.evsk-cp-quota-meta small {
  font-size: 10px;
  color: var(--evsk-text-ter);
}

.evsk-cp-unconf {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 10.5px;
  color: var(--evsk-text-ter);
}

.evsk-cp-ext-links {
  display: flex;
  gap: 6px;
}

.evsk-cp-ext-links a {
  padding: 3px 8px;
  border: 1px solid var(--evsk-border-l2);
  background: rgba(255, 255, 255, 0.03);
  color: var(--evsk-text-sec);
  text-decoration: none;
  font-size: 10.5px;
}

.evsk-cp-ext-links a:hover {
  border-color: var(--evsk-marking);
  color: var(--evsk-text);
}

.evsk-cp-ext-links a.is-accent {
  border-color: var(--evsk-accent-hot);
  background: color-mix(in srgb, var(--evsk-accent) 22%, transparent);
  color: var(--evsk-text);
}

.evsk-cp-divider {
  height: 1px;
  background: var(--evsk-border-l1);
  margin: 2px 0;
}

.evsk-cp-scope-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.evsk-cp-seg-pair {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.evsk-cp-seg-div {
  width: 1px;
  height: 14px;
  background: var(--evsk-border-l2);
}

.evsk-cp-seg {
  display: inline-flex;
  gap: 3px;
}

.evsk-cp-seg button {
  padding: 2px 7px;
  border: 1px solid var(--evsk-border-l2);
  background: transparent;
  color: var(--evsk-text-ter);
  font: 600 10.5px/1.2 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-cp-seg button.is-on {
  border-color: var(--evsk-marking);
  background: color-mix(in srgb, var(--evsk-accent) 28%, transparent);
  color: #fff;
}

.evsk-cp-cost-tag {
  font: 700 12px/1 "EVA Mono", monospace;
  color: var(--evsk-marking-hot);
}

.evsk-cp-perf-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 6px;
  background: rgba(255, 255, 255, 0.02);
  font: 400 10px/1.2 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-ter);
}

.evsk-cp-foot-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 2px;
}

.evsk-cp-foot-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.evsk-cp-link-btn {
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--evsk-text-ter);
  font: 600 10.5px/1.2 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-cp-link-btn:hover,
.evsk-cp-link-btn.is-active {
  color: var(--evsk-marking-hot);
}

.evsk-cp-link-btn.is-danger {
  color: #ff625c;
}

/* \u5185\u8054\u9884\u7B97\u4E0E\u5355\u4EF7\u914D\u7F6E\u62BD\u5C49 */
.evsk-cp-drawer {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
  padding: 7px 8px;
  background: rgba(0, 0, 0, 0.28);
  border: 1px dashed var(--evsk-border-l2);
}

.evsk-cp-drawer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
  color: var(--evsk-text-sec);
}

.evsk-cp-input-grp {
  display: inline-flex;
  gap: 4px;
}

.evsk-cp-input-grp input,
.evsk-cp-price-grid input {
  width: 72px;
  height: 22px;
  padding: 0 5px;
  border: 1px solid var(--evsk-border-l2);
  background: var(--evsk-bg);
  color: var(--evsk-text);
  font: 600 11px/1 "EVA Mono", monospace;
}

.evsk-cp-input-grp button,
.evsk-cp-mini-tog,
.evsk-cp-presets button {
  height: 22px;
  padding: 0 7px;
  border: 1px solid var(--evsk-border-l2);
  background: rgba(255, 255, 255, 0.05);
  color: var(--evsk-text-sec);
  font: 600 10px/1 "Microsoft YaHei UI", sans-serif;
  cursor: pointer;
}

.evsk-cp-mini-tog.is-on {
  border-color: var(--evsk-green);
  color: var(--evsk-green-hot);
}

.evsk-cp-price-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}

.evsk-cp-price-grid label {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.evsk-cp-price-grid small {
  font-size: 9.5px;
  color: var(--evsk-text-ter);
}

.evsk-cp-price-grid input {
  width: 100%;
}

.evsk-cp-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

/* \u6A21\u5757 E\uFF1A\u8FD1\u671F\u56DE\u5408\u8FF7\u4F60\u67F1\u72B6\u56FE + \u6A21\u578B\u5206\u5E03 */
.evsk-cp-turn-peek {
  font: 600 10px/1 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-marking-hot);
}

.evsk-cp-spark {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-items: end;
  gap: 4px;
  height: 38px;
  padding: 4px 5px 2px;
  background: rgba(0, 0, 0, 0.24);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.evsk-cp-bar-col {
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  display: flex;
  align-items: flex-end;
  cursor: pointer;
  opacity: 0.78;
  transition: opacity 0.12s ease;
}

.evsk-cp-bar-col:hover,
.evsk-cp-bar-col.is-active {
  opacity: 1;
}

.evsk-cp-bar-stack {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 1px;
  min-height: 4px;
}

.evsk-cp-bar-col.is-active .evsk-cp-bar-stack {
  box-shadow: 0 0 8px color-mix(in srgb, var(--evsk-marking) 50%, transparent);
}

.evsk-cp-bar-stack i {
  display: block;
  width: 100%;
}

.evsk-cp-bar-stack i.is-read { background: var(--evsk-green); }
.evsk-cp-bar-stack i.is-miss { background: var(--evsk-amber); }
.evsk-cp-bar-stack i.is-out { background: var(--evsk-marking); }

.evsk-cp-empty {
  padding: 8px 6px;
  text-align: center;
  font-size: 10.5px;
  color: var(--evsk-text-ter);
  background: rgba(0, 0, 0, 0.16);
  border: 1px dashed rgba(255, 255, 255, 0.08);
}

.evsk-cp-models {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.evsk-cp-model-row {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.evsk-cp-model-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 10.5px;
}

.evsk-cp-model-name {
  font: 700 10.5px/1.1 "EVA Mono", monospace;
  color: var(--evsk-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.evsk-cp-model-stat {
  font: 400 10px/1.1 "EVA Mono", "Microsoft YaHei UI", monospace;
  color: var(--evsk-text-ter);
  flex-shrink: 0;
}

.evsk-cp-model-bar {
  height: 3px;
  background: rgba(255, 255, 255, 0.08);
}

.evsk-cp-model-bar span {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, var(--evsk-accent-hot), var(--evsk-marking-hot));
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 10. rc.4 \u6807\u9898\u884C\u5DF2\u63D0\u4F9B\u533F\u540D inline-size \u5BB9\u5668\uFF0C\u5206\u680F\u65F6\u6309\u884C\u5BBD\u6536\u7D27 HUD \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
@container (max-width: 620px) {
  /* \u9876\u680F\u7A7A\u95F4\u88AB\u538B\u7F29\u65F6\u628A EXTERNAL \u6362\u6210 EXT\u3001\u9690\u53BB UMBILICAL \u5C3E\u6807\uFF0C
     \u4FDD\u8BC1 8 \u683C\u7535\u91CF\u4E0E MAGI \u80F6\u56CA\u7684\u8FB9\u6846/\u5E95\u8272\u59CB\u7EC8\u5B8C\u6574\u663E\u793A\uFF08\u5B8C\u6574\u6587\u6848\u4ECD\u5728 title \u91CC\uFF09 */
  .evsk-battery-mode-full {
    display: none;
  }

  .evsk-battery-mode-short {
    display: inline;
  }

  .evsk-battery-umb {
    display: none;
  }

  .evsk-magi-pill,
  .evsk-battery {
    padding: 0 7px;
    gap: 5px;
  }
}

@container (max-width: 460px) {
  .evsk-magi-sep,
  .evsk-magi-cache,
  .evsk-magi-quota,
  .evsk-magi-caret {
    display: none;
  }

  .evsk-magi-pill,
  .evsk-battery {
    padding-inline: 4px;
    gap: 3px;
  }
}

/* \u53CC\u4FA7\u680F\u65F6\u4E2D\u5FC3\u5217\u6700\u5C0F 400px\uFF0C\u6807\u9898\u884C\u8FD8\u8981\u6263\u9664\u5DE6\u53F3\u5185\u8FB9\u8DDD\u3002 */
@container (max-width: 400px) {
  .evsk-magi-diamonds {
    display: none;
  }

  .evsk-battery-cells {
    gap: 1px;
  }

  .evsk-battery-cells i {
    width: 3px;
  }
}

@media (max-width: 1280px) {
  .evsk-berserk-banner {
    top: 108px;
    max-width: 60vw;
  }
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 11. \u952E\u76D8\u7126\u70B9\u53EF\u89C1\u6027\u8865\u507F \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   \u5BBF\u4E3B\u7126\u70B9\u73AF\u5DF2\u7F6E\u900F\u660E\uFF08--dsw-focus-ring-color: transparent\uFF09\uFF0C
   \u9F20\u6807\u70B9\u51FB\u4E0D\u518D\u7559\u4E0B\u4EFB\u4F55\u65B9\u6846\uFF1B\u53EA\u6709\u952E\u76D8 Tab/\u65B9\u5411\u952E\u624D\u663E\u793A\u8FD9\u6761\u4F4E\u9971\u548C\u865A\u7EBF\u3002 */
html[data-evsk-skin] :focus-visible {
  outline: 1px dashed var(--evsk-border-l4, rgba(255, 255, 255, 0.32)) !important;
  outline-offset: 2px;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 12. \u65B0\u4F1A\u8BDD\u9996\u5C4F\uFF1A\u53EA\u4FDD\u7559\u673A\u4F53\u94ED\u724C \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   \u5BBF\u4E3B\u539F\u751F\u6807\u9898\uFF08hero.headline + Preview \u5FBD\u7AE0\uFF09\u4F1A\u548C\u94ED\u724C\u6324\u538B/\u91CD\u53E0\uFF0C\u6574\u7EC4\u9690\u53BB\uFF1B
   \u80CC\u666F\u50CF\u7D20\u9CB8\u9C7C\u662F brand-official \u7684 canvas[data-home-whale]\uFF0C\u4E5F\u4E00\u5E76\u9690\u53BB\u3002 */
html[data-evsk-skin] [class*="titleGroup"] {
  display: none !important;
}

html[data-evsk-skin] canvas[data-home-whale] {
  display: none !important;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 13. DSH 0.3 \u65B0\u589E\u69FD\u4F4D\uFF1A\u9A7E\u9A76\u5458\u6307\u793A\u706F / \u4F1A\u8BDD\u9762\u677F\u9065\u6D4B\u5206\u533A \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   sidebar.session.row.leading \u53EA\u6709 16px \u5BBD\uFF0C\u53EA\u653E\u4E00\u679A\u83F1\u5F62\u5F85\u673A\u706F\uFF0C\u4E0D\u5360\u6587\u5B57\u4F4D\uFF1B
   conversation.session.panel.section \u662F\u4F1A\u8BDD\u8BE6\u60C5\u9762\u677F\u91CC\u7684\u53EA\u8BFB\u4E09\u683C\u8BFB\u6570\u3002 */
.evsk-row-led {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  line-height: 0;
}

.evsk-row-led > i {
  display: block;
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  background: var(--led-color, #f27228);
  box-shadow: 0 0 5px color-mix(in srgb, var(--led-color, #f27228) 55%, transparent);
  opacity: 0.88;
}

.evsk-panel-sec {
  margin: 10px 0 2px;
  padding: 9px 10px 7px;
  border: 1px solid var(--evsk-border-l2, rgba(242, 114, 40, 0.23));
  border-left: 2px solid var(--evsk-accent, #f27228);
  background: linear-gradient(135deg, rgba(8, 7, 10, 0.72), rgba(20, 16, 24, 0.5));
  color: var(--evsk-text, #f0eae0);
  font-family: "EVA Condensed", "Barlow Condensed", "Microsoft YaHei UI", sans-serif;
}

.evsk-panel-sec-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.evsk-panel-cell {
  min-width: 0;
  padding: 5px 7px 4px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
}

.evsk-panel-cell > span {
  display: block;
  font-size: 9px;
  line-height: 1.4;
  letter-spacing: 0.14em;
  color: var(--evsk-text-ter, #91857a);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.evsk-panel-cell > b {
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-family: "EVA Mono", "Share Tech Mono", Consolas, monospace;
  font-size: 14px;
  line-height: 1.25;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--evsk-text, #f0eae0);
}

.evsk-panel-cell > b > small {
  font-size: 9px;
  opacity: 0.6;
}

.evsk-panel-cell.is-ok > b,
.evsk-panel-cell.is-high > b { color: var(--evsk-green, #5ad88e); }
.evsk-panel-cell.is-warn > b,
.evsk-panel-cell.is-mid > b { color: var(--evsk-amber, #ebc23c); }
.evsk-panel-cell.is-critical > b,
.evsk-panel-cell.is-low > b { color: var(--evsk-red-hot, #ff5f56); }

.evsk-panel-sec-foot {
  margin-top: 5px;
  font-family: "EVA Mono", "Share Tech Mono", Consolas, monospace;
  font-size: 8px;
  letter-spacing: 0.18em;
  color: var(--evsk-text-ter, #91857a);
  opacity: 0.7;
  text-transform: uppercase;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 14. \u51CF\u5F31\u52A8\u6548\uFF1A\u5C0A\u91CD\u7CFB\u7EDF prefers-reduced-motion \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   \u5F00\u673A\u52A8\u753B\u53E6\u6709\u9759\u6001\u6807\u9898\u5361\u5206\u652F\uFF08cinema/index.js reducedMotion\uFF09\uFF0C\u8FD9\u91CC\u7EDF\u4E00\u5173\u6389\u76AE\u80A4\u81EA\u8EAB\u7684\u5FAA\u73AF\u52A8\u6548\u4E0E\u8FC7\u6E21\u3002 */
@media (prefers-reduced-motion: reduce) {
  html[data-evsk-skin] [class^="evsk-"],
  html[data-evsk-skin] [class*=" evsk-"] {
    animation: none !important;
    transition: none !important;
  }
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 15. DSH 0.3 \u517C\u5BB9\uFF1A\u60AC\u505C\u624D\u5192\u51FA\u7684\u88C5\u9970\u7EBF\u6761 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   0.3 \u7ED9\u804A\u5929\u5217\u4E24\u4FA7\u52A0\u4E86 10px \u7684\u5BBD\u5EA6\u62D6\u62FD\u70ED\u533A\uFF08widthHandle\uFF09\uFF0C\u9F20\u6807\u79FB\u5165\u65F6
   ::after \u4F1A\u6DE1\u5165\u4E00\u6761 2px\xD772px \u7684\u7AD6\u5411\u5149\u6761\uFF08\u989C\u8272\u53D6 --dsw-alias-scrollbar-bg-l1\uFF09\u3002
   \u76AE\u80A4\u4E0B\u8FD9\u6761\u7EBF\u770B\u8D77\u6765\u50CF\u51ED\u7A7A\u51FA\u73B0\u7684\u300C\u7EBF\u6761\u300D\u3002\u62D6\u62FD\u529F\u80FD\u4FDD\u7559\uFF0C\u4EC5\u8BA9\u60AC\u505C\u5149\u6761\u4E0D\u518D\u663E\u793A\u3002 */
html[data-evsk-skin] [class*="widthHandle"]::after {
  opacity: 0 !important;
}

/* \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 16. \u5BF9\u8BDD\u6846 \xB7 01 \u5DE6\u4FA7\u88C5\u7532 / MAGI / \u53F3\u4FA7\u94A2\u5370 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   \u4EC5\u88C1\u5207\u4E24\u5C42\u80CC\u666F\uFF0C\u5361\u7247\u672C\u8EAB\u4FDD\u6301\u53EF\u6EA2\u51FA\uFF0C\u7ED9\u9876\u8F68\u548C\u5BBF\u4E3B overlay \u7559\u51FA\u7A7A\u95F4\u3002 */
.evsk-cmp-frame { display: none; }

html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) {
  --cmp-cut: 16px;
  --cmp-edge: color-mix(in srgb, var(--evsk-accent-hot) 68%, var(--evsk-layer3));
  --cmp-panel: color-mix(in srgb, var(--evsk-layer1) 80%, var(--evsk-layer2));
  --cmp-stripes: repeating-linear-gradient(-60deg, currentColor 0 3px, transparent 3px 6px);
  container: evsk-input / inline-size;
  position: relative;
  isolation: isolate;
  overflow: visible;
  background: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  margin-top: 10px;
  padding-top: 22px;
  gap: 8px;
}

html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)):focus-within {
  --cmp-edge: var(--evsk-marking-hot);
}

html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame))::before,
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame))::after {
  content: "";
  position: absolute;
  pointer-events: none;
  inset: 0;
  z-index: -2;
  border: 0;
  border-radius: 0;
  background: var(--cmp-edge);
  clip-path: polygon(0 0, calc(100% - var(--cmp-cut)) 0, 100% var(--cmp-cut), 100% 100%, var(--cmp-cut) 100%, 0 calc(100% - var(--cmp-cut)));
}
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame))::after {
  inset: 1px;
  z-index: -1;
  background: linear-gradient(120deg, color-mix(in srgb, var(--evsk-accent) 10%, var(--cmp-panel)), var(--cmp-panel) 72%);
}

/* \u7F16\u8F91\u5668\u4E0E placeholder \u5728\u540C\u4E00\u6EDA\u52A8\u533A\uFF0C\u4E00\u8D77\u907F\u8BA9\u94A2\u5370\uFF1B\u9644\u4EF6\u3001\u5DE5\u5177\u884C\u4E0D\u4FB5\u5165\u5DE6\u8237\u3002
   \u4FDD\u6301 data-composer-overlay \u539F\u6709\u7684\u5361\u7247\u5750\u6807\u7CFB\u3002 */
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > * {
  --cmp-armor: clamp(56px, 11.8cqi, 80px);
}
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > :not([data-composer-overlay], .evsk-cmp-frame) {
  margin-left: var(--cmp-armor);
  min-width: 0;
}
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > :not([data-composer-overlay], .evsk-cmp-frame, [data-input-scroll] ~ *) {
  margin-right: 88px;
}
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > [data-input-scroll] {
  min-height: 50px;
}
html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > [data-input-scroll] + div:not(.evsk-cmp-frame) {
  border-top: 1px solid var(--evsk-border-l1);
  padding: 9px 12px 11px 14px;
  gap: 8px;
}

html[data-evsk-skin] [data-composer-card] > .evsk-cmp-frame {
  display: block;
  position: absolute;
  inset: 0;
  pointer-events: none;
  user-select: none;
  color: var(--evsk-marking-hot);
  font: 400 11px/1 "EVA Mono", monospace;
  letter-spacing: .12em;
}
.evsk-cmp-frame > button {
  appearance: none;
  position: absolute;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  border: 0;
  border-radius: 0;
  background: transparent;
  padding: 0;
  color: inherit;
  font: inherit;
  letter-spacing: .21em;
  cursor: pointer;
  pointer-events: auto;
}
.evsk-cmp-frame > button:focus-visible {
  outline: 2px solid var(--evsk-marking-hot);
  outline-offset: -2px;
}
.evsk-cmp-frame b {
  font: 700 clamp(42px, 8.6cqi, 57px)/1 "EVA Condensed", sans-serif;
  letter-spacing: -.025em;
}
.evsk-cmp-frame .evsk-cmp-armor {
  inset: 1px auto 1px 1px;
  width: calc(var(--cmp-armor) - 1px);
  clip-path: polygon(0 0, 100% 0, 100% 100%, var(--cmp-cut) 100%, 0 calc(100% - var(--cmp-cut)));
  color: #fff5e9;
  background: linear-gradient(155deg, var(--evsk-accent-hot) -10%, var(--evsk-accent) 49%, var(--evsk-accent-deep) 105%);
}
.evsk-cmp-armor:hover { filter: brightness(1.15); }
.evsk-cmp-armor::after {
  content: "";
  width: 54%;
  height: 6px;
  margin-top: 4px;
  background: var(--cmp-stripes);
  opacity: .7;
}
.evsk-cmp-rail {
  position: absolute;
  top: -10px;
  left: calc(var(--cmp-armor) + 16px);
  right: 27px;
  display: flex;
  align-items: center;
  white-space: nowrap;
}
.evsk-cmp-rail b {
  color: #211510;
  background: var(--evsk-marking-hot);
  font-size: 13px;
  line-height: 19px;
  padding: 0 14px 0 10px;
  letter-spacing: .11em;
  clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}
.evsk-cmp-rail span {
  padding: 2px 9px 2px 6px;
  background: var(--cmp-panel);
}
.evsk-cmp-rail::after {
  content: "";
  width: 51px;
  height: 7px;
  margin-left: auto;
  color: var(--evsk-marking);
  background: var(--cmp-stripes), var(--cmp-panel);
}
.evsk-cmp-frame .evsk-cmp-stamp {
  top: 12px;
  right: 15px;
  align-items: flex-end;
  font-size: 10px;
  letter-spacing: .3em;
}
.evsk-cmp-stamp span::before {
  content: "";
  display: inline-block;
  width: 13px;
  height: 6px;
  background: var(--cmp-stripes);
  margin-right: 5px;
}
.evsk-cmp-stamp b {
  font-size: 54px;
  line-height: .86;
  transform: scaleX(1.16);
  transform-origin: right;
  color: color-mix(in srgb, var(--evsk-accent-hot) 17%, transparent);
  -webkit-text-stroke: 1.2px var(--evsk-accent-hot);
}
.evsk-cmp-stamp:hover b { -webkit-text-stroke-color: var(--evsk-marking-hot); }

/* \u4FDD\u7559\u5BBF\u4E3B\u540C\u4E00\u6309\u952E\u7684\u53D1\u9001\u3001\u6392\u961F\u3001\u505C\u6B62\u548C\u52A0\u8F7D\u72B6\u6001\uFF0C\u4E0D\u4F2A\u9020\u56FA\u5B9A\u6587\u6848\u3002 */
@container evsk-input (min-width: 560px) {
  html[data-evsk-skin] [data-composer-card] button[class*="_primary"] {
    width: 52px;
    border-radius: 0;
    clip-path: polygon(9px 0, 100% 0, 100% 100%, 0 100%, 0 9px);
  }
}
@container evsk-input (min-width: 680px) {
  html[data-evsk-skin] [data-composer-card] button[class*="_primary"][aria-label]:not([data-sending]) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    min-width: 70px;
    max-width: 120px;
    padding-inline: 12px;
    gap: 6px;
  }
  html[data-evsk-skin] [data-composer-card] button[class*="_primary"][aria-label]:not([data-sending])::after {
    content: attr(aria-label);
    font: 600 13px/1 var(--dsw-font-family, sans-serif);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
html[data-evsk-skin] [data-composer-card] button[class*="_primary"]:not(:disabled) {
  background: linear-gradient(130deg, var(--evsk-marking-hot), var(--evsk-marking));
  color: #101014;
}
html[data-evsk-skin] [data-composer-card] button[class*="_primary"]:not(:disabled):hover {
  filter: brightness(1.08);
}
html[data-evsk-skin] [data-composer-card] button[class*="_add"]:not(:disabled) {
  box-sizing: border-box;
  border: 1px solid var(--evsk-border-l3);
  border-radius: 3px;
  background: transparent;
  color: var(--evsk-text-sec);
}
html[data-evsk-skin] [data-composer-card] button[class*="_add"]:not(:disabled):hover {
  border-color: var(--evsk-marking);
  color: var(--evsk-marking);
}

/* \u4EE5\u5B9E\u9645\u5361\u7247\u5BBD\u5EA6\u4E3A\u51C6\uFF0C\u5305\u62EC\u53CC\u4FA7\u680F\u3001\u5D4C\u5165\u4F1A\u8BDD\u548C\u5206\u5C4F\u3002 */
@container evsk-input (max-width: 560px) {
  html[data-evsk-skin] [data-composer-card] > :not([data-composer-overlay], .evsk-cmp-frame, [data-input-scroll] ~ *) {
    margin-right: 68px;
  }
  .evsk-cmp-frame .evsk-cmp-stamp { right: 10px; top: 15px; letter-spacing: .15em; }
  .evsk-cmp-stamp b { font-size: 43px; }
  .evsk-cmp-rail { left: calc(var(--cmp-armor) + 12px); right: 20px; font-size: 10px; }
  .evsk-cmp-rail::after { width: 32px; }
  html[data-evsk-skin] [data-composer-card] > [data-input-scroll] + div:not(.evsk-cmp-frame) {
    padding-inline: 8px;
    gap: 6px;
  }
  html[data-evsk-skin] [data-composer-card] .evsk-capsule,
  html[data-evsk-skin] [data-composer-card] .evsk-effort-badge {
    flex: none;
    white-space: nowrap;
    padding-inline: 5px;
    letter-spacing: .02em;
    gap: 4px;
  }
  html[data-evsk-skin] [data-input-scroll] + div > [class*="_tools"],
  html[data-evsk-skin] [data-input-scroll] + div [class*="_standardControls"] {
    flex-wrap: wrap;
    gap: 6px;
  }
}
@container evsk-input (max-width: 410px) {
  html[data-evsk-skin] [data-composer-card]:where(:has(> .evsk-cmp-frame)) > * {
    --cmp-armor: 44px;
  }
  .evsk-cmp-frame .evsk-cmp-armor { font-size: 9px; }
  .evsk-cmp-armor b { font-size: 33px; }
  .evsk-cmp-rail::after { display: none; }
  .evsk-cmp-frame .evsk-cmp-stamp { font-size: 9px; }
  .evsk-cmp-stamp b { font-size: 36px; }
  html[data-evsk-skin] [data-composer-card] > :not([data-composer-overlay], .evsk-cmp-frame, [data-input-scroll] ~ *) {
    margin-right: 56px;
  }
  html[data-evsk-skin] [data-input-scroll] + div > [class*="_trailing"] {
    max-width: 100%;
    gap: 6px;
  }
}
@container evsk-input (max-width: 260px) {
  .evsk-cmp-rail span { display: none; }
}

/* \u80F6\u56CA\u4E0E\u66B4\u8D70\u5FBD\u7AE0\uFF1A\u5BF9\u9F50\u8F7B\u7EBF\u6846 demo \u7684\u63CF\u8FB9\u5F0F\u63A7\u4EF6\uFF08\u53BB\u586B\u8272\u30013px \u5706\u89D2\u3001\u83F1\u5F62\u5149\u70B9\uFF09 */
html[data-evsk-skin] .evsk-capsule {
  border-radius: 3px;
  corner-shape: round;
  border-color: color-mix(in srgb, var(--evsk-accent, #4a5568) 48%, transparent);
  background: transparent;
  color: var(--evsk-text-sec, #c2b6a8);
}

html[data-evsk-skin] .evsk-capsule:hover,
html[data-evsk-skin] .evsk-capsule.is-open {
  background: color-mix(in srgb, var(--evsk-accent, #4a5568) 16%, transparent);
  border-color: var(--evsk-marking-hot, #e2e8f0);
}

html[data-evsk-skin] .evsk-capsule[data-on="false"] {
  border-color: rgba(255, 255, 255, 0.22);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #8a7f74);
}

html[data-evsk-skin] .evsk-capsule.is-berserk {
  border-color: var(--evsk-accent-hot, #e83e44);
  background: transparent;
  color: var(--evsk-accent-hot, #e83e44);
}

html[data-evsk-skin] .evsk-capsule-dot {
  border-radius: 0;
  transform: rotate(45deg);
}

html[data-evsk-skin] .evsk-effort-badge {
  border-radius: 3px;
  border-color: color-mix(in srgb, var(--evsk-marking, #f27228) 34%, transparent);
  background: transparent;
  box-shadow: none;
}

html[data-evsk-skin] .evsk-effort-badge.is-full {
  border-color: var(--evsk-green, #5ad88e);
  color: var(--evsk-green-hot, #84f0b0);
}

html[data-evsk-skin] .evsk-effort-badge.is-berserk {
  border-color: var(--evsk-accent-hot, #e83e44);
  background: transparent;
  color: var(--evsk-accent-hot, #e83e44);
  box-shadow: 0 0 14px color-mix(in srgb, var(--evsk-accent-hot, #e83e44) 26%, transparent);
}

html[data-evsk-skin] .evsk-effort-badge.is-error {
  border-color: var(--evsk-amber, #ebc23c);
  background: color-mix(in srgb, var(--evsk-amber, #ebc23c) 12%, transparent);
  color: var(--evsk-amber, #ebc23c);
}
`;var ve="dsh-eva-skins",Oe={"settings.title":"EVA \u9A7E\u9A76\u5458\u9A7E\u9A76\u8231","settings.desc":"\u56DB\u4F4D\u9A7E\u9A76\u5458\u6DF1\u8272\u6218\u672F\u5DE5\u4F5C\u53F0\uFF0802 \u660E\u65E5\u9999 / 00 \u7EEB\u6CE2\u4E3D / 01 \u7887\u771F\u55E3 / 08 \u771F\u5E0C\u6CE2\uFF09\uFF0C\u652F\u6301\u5BF9\u8BDD\u53F0\u80F6\u56CA\u5B9E\u65F6\u5FAE\u8C03\u4E0E\u539F\u521B\u5F00\u673A\u52A8\u753B\u3002","settings.replay":"\u91CD\u64AD\u5F00\u673A\u52A8\u753B","settings.replayFast":"\u6781\u901F\u9884\u89C8 (4s)","settings.unit":"\u5F53\u524D\u673A\u4F53","settings.unit.desc":"\u5207\u6362\u56DB\u5957\u9A7E\u9A76\u5458\u4E3B\u9898\u6216\u4E00\u952E\u6062\u590D DSH \u9ED8\u8BA4\u5916\u89C2","settings.bootMode":"\u5F00\u673A\u52A8\u753B\u6A21\u5F0F","settings.bootMode.desc":"\u9632\u75B2\u52B3\u53EF\u5207\u6362\u6781\u901F 4 \u79D2\u7248\u3001\u6BCF\u65E5\u9996\u6B21\u6216\u4EC5\u624B\u52A8\u91CD\u64AD","settings.lclOrange":"LCL \u6A59\u8272\u6CE8\u5165","settings.lclOrange.desc":"02 \u660E\u65E5\u9999\u9ED8\u8BA4\u4E3A\u6A59\u8272\uFF0C\u53EF\u4E3A\u5176\u4F59\u89D2\u8272\u5206\u522B\u5F00\u542F\u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165","settings.autoConfirm":"\u786E\u8BA4\u5361 1.2 \u79D2\u81EA\u52A8\u901A\u8FC7","settings.autoConfirm.desc":"\u9A7E\u9A76\u5458\u5934\u50CF\u786E\u8BA4\u5361\u81EA\u52A8\u5012\u8BA1\u65F6\u653E\u884C\uFF0C\u70B9\u51FB\u53EF\u7ACB\u5373\u8FDB\u5165","settings.voice":"\u65E5\u8BED\u7CFB\u7EDF\u64AD\u62A5","settings.voice.desc":"\u5F00\u673A\u52A8\u753B\u4E2D\u7684 NERV \u65E5\u8BED\u7CFB\u7EDF\u5E7F\u64AD","settings.sfx":"WebAudio \u5DE5\u4E1A\u97F3\u6548","settings.sfx.desc":"\u7EE7\u7535\u5668\u95ED\u5408\u3001LCL \u6DB2\u538B\u6C14\u6CE1\u3001MAGI \u6295\u7968\u4E0E\u540C\u6B65\u9501\u6B62\u5408\u6210\u97F3\u6548","settings.hudBattery":"\u6D3B\u52A8\u9650\u754C / \u7535\u91CF\u4EEA\u8868","settings.hudBattery.desc":"\u5F85\u673A\u663E\u793A\u5916\u90E8\u8110\u5E26\u4F9B\u7535\uFF0CAI \u8FD0\u884C\u65F6\u5207\u6362\u5185\u90E8\u7535\u6E90\u5206\u6BB5\u7535\u6C60\u4E0E\u5B9E\u65F6\u8BA1\u65F6","settings.hudMagi":"MAGI \u9065\u6D4B\u80F6\u56CA","settings.hudMagi.desc":"\u4F1A\u8BDD\u9876\u680F\u9A7B\u7559\u4E0A\u4E0B\u6587\u3001\u7F13\u5B58\u547D\u4E2D\u4E0E\u989D\u5EA6\u5FAE\u6807\uFF0C\u70B9\u51FB\u5C55\u5F00 NERV \u4F5C\u6218\u8D44\u6E90\u9A7E\u9A76\u8231","settings.telemetryShowCache":"\u9876\u680F\u663E\u793A\u7F13\u5B58\u547D\u4E2D\u7387","settings.telemetryShowCache.desc":"\u5728\u9876\u680F\u9065\u6D4B\u80F6\u56CA\u4E2D\u5E38\u9A7B HIT% \u8BFB\u6570","settings.telemetryShowQuota":"\u9876\u680F\u663E\u793A\u5269\u4F59\u989D\u5EA6","settings.telemetryShowQuota.desc":"\u5728\u9876\u680F\u9065\u6D4B\u80F6\u56CA\u4E2D\u663E\u793A\u5B9E\u65F6\u8D26\u6237\u4F59\u989D\u6216\u672C\u5730\u9884\u7B97\u4F59\u91CF","settings.hudBerserk":"\u66B4\u8D70\u6A21\u5F0F\u8054\u52A8 (400%)","settings.hudBerserk.desc":"\u6A21\u578B\u63A8\u7406\u9009\u81F3\u6700\u9AD8\u6863\u4F4D\u6216\u624B\u52A8\u5F00\u542F\u65F6\u8FDB\u5165 400% BERSERK \u9AD8\u80FD\u89C6\u89C9\u6001","settings.hudBlueprint":"NERV \u5DE5\u7A0B\u84DD\u56FE\u80CC\u666F\u5C42","settings.hudBlueprint.desc":"\u5728\u4FDD\u7559\u4EBA\u7269\u7EBF\u7A3F\u7684\u524D\u63D0\u4E0B\u53E0\u52A0\u516D\u8FB9\u5F62\u8702\u7A9D\u7F51\u683C\u3001\u6807\u5C3A\u4E0E\u756A\u53F7\u5370\u7AE0","settings.lineartOpacity":"\u4EBA\u7269\u7EBF\u7A3F\u900F\u660E\u5EA6","settings.blueprintOpacity":"NERV \u84DD\u56FE\u6D53\u5EA6","settings.scanlineOpacity":"CRT \u626B\u63CF\u7EBF\u5F3A\u5EA6","footer.replay":"\u91CD\u64AD EVA \u5F00\u673A\u52A8\u753B","update.available":"\u673A\u4F53\u4E0E\u6A21\u5F0F \xB7 \u6709\u65B0\u7248\u672C","update.release":"\u5728 GitHub \u67E5\u770B\u5B89\u88C5\u5305 \u2197","update.copy":"\u590D\u5236\u5347\u7EA7\u547D\u4EE4\uFF08\u4EC5\u9650 npm \u5B89\u88C5\uFF09","update.zip":"ZIP / \u672C\u5730\u76EE\u5F55\u5B89\u88C5\uFF1F\u67E5\u770B\u662F\u5426\u6709\u540C\u7248 ZIP \u2197","update.copied":"\u5DF2\u590D\u5236 npm \u5347\u7EA7\u547D\u4EE4","update.manual":"\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\uFF1A","magi.standby":"\u63A5\u7D9A\u5F85\u6A5F","magi.ok":"MAGI 3/3 \u53EF\u6C7A","magi.warn":"\u7CBE\u795E\u6C5A\u67D3 CAUTION","magi.critical":"\u30B7\u30F3\u30AF\u30ED\u7387\u4F4E\u4E0B","magi.tooltip":"\u4E0A\u4E0B\u6587\u540C\u6B65\u7387 {sync}%\uFF08\u5DF2\u7528 {used} / {window} tokens\uFF09","magi.unknown":"MAGI \u5F85\u673A \xB7 \u7B49\u5F85\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u6570\u636E","battery.external":"EXTERNAL \xB7 UMBILICAL","battery.internal":"\u5185\u90E8\u96FB\u6E90 \xB7 \u6D3B\u52D5\u9650\u754C"},kt={"settings.title":"EVA Pilot Cockpit","settings.desc":"Four EVA pilot dark tactical skins (02 Asuka / 00 Rei / 01 Shinji / 08 Mari) with composer capsule controls and original 3D+2D boot cinematic.","settings.replay":"Replay Boot","settings.replayFast":"Fast (4s)","settings.unit":"Active Unit","settings.unit.desc":"Switch between the 4 pilot skins or restore default DSH appearance","settings.bootMode":"Boot Cinematic Mode","settings.bootMode.desc":"Choose Full theatrical, Fast 4s cut, Daily once, or Manual only","settings.lclOrange":"Classic Orange LCL Injection","settings.lclOrange.desc":"UNIT-02 Asuka uses orange LCL by default; toggle classic orange LCL per pilot","settings.autoConfirm":"1.2s Auto-Confirm Card","settings.autoConfirm.desc":"Automatically confirm pilot card after 1.2 seconds (click for instant pass)","settings.voice":"Japanese Announcer Voice","settings.voice.desc":"NERV Japanese system voiceover during boot cinematic","settings.sfx":"WebAudio Industrial SFX","settings.sfx.desc":"Procedural relays, LCL fluid/bubbles, MAGI votes and sync lock chimes","settings.hudBattery":"Internal Battery Gauge","settings.hudBattery.desc":"External umbilical power at idle; segmented internal battery & turn clock while running","settings.hudMagi":"MAGI Tactical Telemetry Capsule","settings.hudMagi.desc":"Compact header telemetry pill for context, cache hit, and quota with expandable NERV cockpit","settings.telemetryShowCache":"Show Cache Hit in Header","settings.telemetryShowCache.desc":"Display compact HIT% readout inside header telemetry capsule","settings.telemetryShowQuota":"Show Remaining Quota in Header","settings.telemetryShowQuota.desc":"Display live account balance or local budget remainder in header capsule","settings.hudBerserk":"400% Berserk Linkage","settings.hudBerserk.desc":"Activates 400% BERSERK frame when top reasoning effort or manual toggle is on","settings.hudBlueprint":"NERV Blueprint Backdrop","settings.hudBlueprint.desc":"Hex grid, scale ruler and unit seal layered around the pilot lineart","settings.lineartOpacity":"Pilot Lineart Opacity","settings.blueprintOpacity":"Blueprint Grid Density","settings.scanlineOpacity":"CRT Scanline Intensity","footer.replay":"Replay EVA Boot Cinematic","update.available":"First tab \xB7 Update available","update.release":"View downloads on GitHub \u2197","update.copy":"Copy command (npm installs only)","update.zip":"ZIP or local install? Check for a matching ZIP \u2197","update.copied":"npm update command copied","update.manual":"Clipboard unavailable. Copy manually:","magi.standby":"STANDBY","magi.ok":"MAGI 3/3 OK","magi.warn":"MENTAL CONTAMINATION","magi.critical":"SYNC CRITICAL","magi.tooltip":"Context sync {sync}% ({used} / {window} tokens)","magi.unknown":"MAGI Standby \xB7 waiting for context telemetry","battery.external":"EXTERNAL \xB7 UMBILICAL","battery.internal":"INTERNAL BATTERY"};function ke(e){let t={...e},s=new Set;return{get:()=>t,set(n){let a=typeof n=="function"?n(t):{...t,...n},c=!1;for(let m of Object.keys(a))if(a[m]!==t[m]){c=!0;break}if(c){t=a;for(let m of s)try{m(t)}catch(u){console.warn("[dsh-eva-skins] store listener error",u)}}},subscribe(n){return s.add(n),()=>s.delete(n)}}}var se="/eva-skins-assets",Qe=Object.freeze(["off","asuka","rei","shinji","mari"]),we=Object.freeze(["asuka","rei","shinji","mari"]),Xe="asuka",yn=Object.freeze({lclTop:"#F9B85C",lclMid:"#D96A24",lclDeep:"#5A1614",lclJuice:"#F4A442",lclUnitTint:"#D96A24"}),Ss=Object.freeze({rei:"lclOrangeRei",shinji:"lclOrangeShinji",mari:"lclOrangeMari"}),re=Object.freeze({asuka:{key:"asuka",id:"02",themeId:"eva-skins-asuka",kanji:"\u5F10\u53F7\u6A5F",seal:"\u5F10",unitLabel:"UNIT-02",nameEn:"EVANGELION-02",designation:"PRODUCTION MODEL",pilotZh:"\u660E\u65E5\u9999",pilotFullZh:"\u60E3\u6D41\xB7\u660E\u65E5\u9999\xB7\u5170\u683C\u96F7",pilotEn:"ASUKA LANGLEY",pilotRole:"SECOND CHILDREN",shortSub:"\u4E8C\u53F7\u673A \xB7 \u6DF1\u7EEF\u70BD\u6A59",cage:"CAGE-02 // CENTRAL DOGMA",code:"EVA-02.PRO",syncStop:94.6,confirmCode:"02.03",titleJa:"\u5F10\u53F7\u6A5F \u8D77\u52D5",titleEn:"EVANGELION PRODUCTION MODEL-02",wakeSub:"EVANGELION-02 // SECOND CHILDREN INTERFACE",heroJa:"\u5F10\u53F7\u6A5F\u3001\u767A\u9032\u6E96\u5099\u5B8C\u4E86",heroEn:"CENTRAL DOGMA \xB7 CAGE-02 \xB7 STANDBY",assets:{avatar:"pilot/asuka-avatar.webp",lineart:"pilot/asuka-lineart.webp",nervMark:"marks/nerv-02.svg"},lineartLayout:{position:"right -110px center",size:"auto 104%",defaultOpacity:.3,blendMode:"screen"},avatarCrop:{position:"50% 20%",scale:1.04},badgeColor:"#FF9852",palette:{bg:"#121015",layer1:"#18151C",layer2:"#201B25",layer3:"#28222F",overlay:"#241E2A",sidebar:"#191015",sidebarGlow:"#7B251B",sidebarGlow2:"#42161B",sidebarEdge:"#6A2F35",codeBlock:"#100E13",codeBanner:"#1A161E",accent:"#C8282E",accentHot:"#E83E44",accentDeep:"#4A151B",marking:"#F27228",markingHot:"#FF9852",amber:"#EBC23C",green:"#5AD88E",greenHot:"#84F0B0",greenDeep:"#133522",redHot:"#FF5F56",text:"#F0EAE0",textSecondary:"#C2B6A8",textTertiary:"#91857A",textDimmed:"#665D55",borderL1:"rgba(242,114,40,0.13)",borderL2:"rgba(242,114,40,0.23)",borderL3:"rgba(242,114,40,0.38)",borderL4:"rgba(242,114,40,0.56)",tint:"#F27228",lclTop:"#F9B85C",lclMid:"#D96A24",lclDeep:"#5A1614",lclJuice:"#F4A442",lclUnitTint:"#B62026",wavePrimary:"#FF7B38",waveSecondary:"#E8383E",hexLine:"#F27228",hexNode:"#FFD37A",glowHex:"rgba(242,114,40,0.28)"}},rei:{key:"rei",id:"00",themeId:"eva-skins-rei",kanji:"\u96F6\u53F7\u6A5F",seal:"\u96F6",unitLabel:"UNIT-00",nameEn:"EVANGELION-00",designation:"PROTOTYPE",pilotZh:"\u7EEB\u6CE2\u4E3D",pilotFullZh:"\u7EEB\u6CE2\u4E3D",pilotEn:"REI AYANAMI",pilotRole:"FIRST CHILDREN",shortSub:"\u96F6\u53F7\u673A \xB7 \u6DF1\u6D77\u6218\u672F\u84DD",cage:"CAGE-00 // TERMINAL DOGMA",code:"EVA-00.PROTO",syncStop:93.8,confirmCode:"00.03",titleJa:"\u96F6\u53F7\u6A5F \u8D77\u52D5",titleEn:"EVANGELION PROTOTYPE-00",wakeSub:"EVANGELION-00 // FIRST CHILDREN INTERFACE",heroJa:"\u96F6\u53F7\u6A5F\u3001\u63A5\u7D9A\u5F85\u6A5F\u4E2D",heroEn:"TERMINAL DOGMA \xB7 CAGE-00 \xB7 STANDBY",assets:{avatar:"pilot/rei-avatar.webp",lineart:"pilot/rei-lineart.webp",nervMark:"marks/nerv-00.svg"},lineartLayout:{position:"right -95px center",size:"auto 106%",defaultOpacity:.28,blendMode:"screen"},avatarCrop:{position:"50% 20%",scale:1.04},badgeColor:"#6CE2FF",palette:{bg:"#0D1A2B",layer1:"#122339",layer2:"#182E4A",layer3:"#203B5E",overlay:"#1A3250",sidebar:"#0B1829",sidebarGlow:"#1C568F",sidebarGlow2:"#12345B",sidebarEdge:"#2D6499",codeBlock:"#0A1523",codeBanner:"#13263D",accent:"#328CE0",accentHot:"#58AEFF",accentDeep:"#153C66",marking:"#6CE2FF",markingHot:"#A8F2FF",amber:"#F2CA5C",green:"#5CE8BA",greenHot:"#8CF7D4",greenDeep:"#113A31",redHot:"#FF6B72",text:"#ECF6FF",textSecondary:"#B0CDE6",textTertiary:"#7DA2C2",textDimmed:"#537391",borderL1:"rgba(108,226,255,0.14)",borderL2:"rgba(108,226,255,0.25)",borderL3:"rgba(108,226,255,0.40)",borderL4:"rgba(108,226,255,0.58)",tint:"#6CE2FF",lclTop:"#8CE4FF",lclMid:"#2A7EB8",lclDeep:"#0B2C4A",lclJuice:"#F2A84B",lclUnitTint:"#288CE0",wavePrimary:"#6CE2FF",waveSecondary:"#3A8CE6",hexLine:"#5CC8F5",hexNode:"#C2F5FF",glowHex:"rgba(108,226,255,0.28)"}},shinji:{key:"shinji",id:"01",themeId:"eva-skins-shinji",kanji:"\u521D\u53F7\u6A5F",seal:"\u521D",unitLabel:"UNIT-01",nameEn:"EVANGELION-01",designation:"TEST TYPE",pilotZh:"\u7887\u771F\u55E3",pilotFullZh:"\u7887\u771F\u55E3",pilotEn:"SHINJI IKARI",pilotRole:"THIRD CHILDREN",shortSub:"\u521D\u53F7\u673A \xB7 \u6DF1\u7D2B\u751F\u7269\u7EFF",cage:"CAGE-01 // CENTRAL DOGMA",code:"EVA-01.TEST",syncStop:95.4,confirmCode:"01.03",titleJa:"\u521D\u53F7\u6A5F \u8D77\u52D5",titleEn:"EVANGELION TEST TYPE-01",wakeSub:"EVANGELION-01 // THIRD CHILDREN INTERFACE",heroJa:"\u521D\u53F7\u6A5F\u3001\u30EA\u30D5\u30C8\u30AA\u30D5\u6E96\u5099",heroEn:"CENTRAL DOGMA \xB7 CAGE-01 \xB7 STANDBY",assets:{avatar:"pilot/shinji-avatar.webp",lineart:"pilot/shinji-lineart.webp",nervMark:"marks/nerv-01.svg"},lineartLayout:{position:"right -35px center",size:"auto 104%",defaultOpacity:.44,blendMode:"screen"},avatarCrop:{position:"50% 22%",scale:1.06},badgeColor:"#9CE634",palette:{bg:"#120F1F",layer1:"#19152B",layer2:"#221C38",layer3:"#2B2447",overlay:"#251F3E",sidebar:"#151026",sidebarGlow:"#4C2C78",sidebarGlow2:"#2B1946",sidebarEdge:"#563D80",codeBlock:"#0F0C1A",codeBanner:"#1B162E",accent:"#8359C9",accentHot:"#A179E8",accentDeep:"#362259",marking:"#9CE634",markingHot:"#BEFF60",amber:"#F2C64E",green:"#9CE634",greenHot:"#C2FF6B",greenDeep:"#213812",redHot:"#FF6262",text:"#F2EDFB",textSecondary:"#C1B5D9",textTertiary:"#9487B0",textDimmed:"#685D82",borderL1:"rgba(156,230,52,0.13)",borderL2:"rgba(156,230,52,0.24)",borderL3:"rgba(156,230,52,0.38)",borderL4:"rgba(156,230,52,0.56)",tint:"#9CE634",lclTop:"#BAFA5C",lclMid:"#7A52C4",lclDeep:"#251442",lclJuice:"#F0A243",lclUnitTint:"#7A52C4",wavePrimary:"#9CE634",waveSecondary:"#9E70F0",hexLine:"#8F67D9",hexNode:"#BFFF5C",glowHex:"rgba(156,230,52,0.24)"}},mari:{key:"mari",id:"08",themeId:"eva-skins-mari",kanji:"\u516B\u53F7\u6A5F",seal:"\u634C",unitLabel:"UNIT-08",nameEn:"EVANGELION-08",designation:"PROVISIONAL",pilotZh:"\u771F\u5E0C\u6CE2",pilotFullZh:"\u771F\u5E0C\u6CE2\xB7\u739B\u4E3D\xB7\u4F0A\u5170\u5D14\u4E9A\u65AF",pilotEn:"MARI MAKINAMI",pilotRole:"FIFTH CHILDREN",shortSub:"\u516B\u53F7\u673A \xB7 \u6DF1\u8393\u9713\u8679\u7C89",cage:"CAGE-08 // WILLE DECK",code:"EVA-08.BETA",syncStop:94.2,confirmCode:"08.03",titleJa:"\u516B\u53F7\u6A5F \u8D77\u52D5",titleEn:"EVANGELION PROVISIONAL UNIT-08",wakeSub:"EVANGELION-08 // FIFTH CHILDREN INTERFACE",heroJa:"\u516B\u53F7\u6A5F\u3001\u5168\u56DE\u8DEF\u63A5\u7D9A\u5B8C\u4E86",heroEn:"WILLE OPS DECK \xB7 CAGE-08 \xB7 STANDBY",assets:{avatar:"pilot/mari-avatar.webp",lineart:"pilot/mari-lineart.webp",nervMark:"marks/nerv-08.svg"},lineartLayout:{position:"right -130px center",size:"auto 106%",defaultOpacity:.26,blendMode:"screen"},avatarCrop:{position:"56% 24%",scale:1.32},badgeColor:"#FF7AB5",palette:{bg:"#180F1C",layer1:"#211527",layer2:"#2C1C34",layer3:"#382442",overlay:"#301E39",sidebar:"#1E1022",sidebarGlow:"#6E2350",sidebarGlow2:"#3B1531",sidebarEdge:"#77355C",codeBlock:"#140C17",codeBanner:"#24172A",accent:"#E85494",accentHot:"#FF7AB5",accentDeep:"#521836",marking:"#5EE698",markingHot:"#92F7BD",amber:"#F5CC5C",green:"#5EE698",greenHot:"#92F7BD",greenDeep:"#143A26",redHot:"#FF5E74",text:"#FDF1F8",textSecondary:"#D6B4CB",textTertiary:"#A8849E",textDimmed:"#785A72",borderL1:"rgba(232,84,148,0.15)",borderL2:"rgba(232,84,148,0.26)",borderL3:"rgba(232,84,148,0.42)",borderL4:"rgba(232,84,148,0.58)",tint:"#E85494",lclTop:"#FF92C6",lclMid:"#C93D7E",lclDeep:"#4A1230",lclJuice:"#F5AC4E",lclUnitTint:"#E04A8E",wavePrimary:"#FF78B4",waveSecondary:"#5EE698",hexLine:"#E85494",hexNode:"#88F5B6",glowHex:"rgba(232,84,148,0.28)"}}});function Be(e){return Qe.includes(e)}function Q(e){if(e&&re[e])return re[e];for(let t of we)if(re[t].id===e)return re[t];return re[Xe]}function ft(e,t){if(e==="asuka")return!0;let s=Ss[e];return s?!!t?.[s]:!1}var wn=Object.freeze([{start:.35,end:2.26,ja:"\u30CD\u30EB\u30D5\u3001\u30B7\u30B9\u30C6\u30E0\u8D77\u52D5\u3002",zh:"NERV \u7CFB\u7EDF\u542F\u52A8"},{start:3.35,end:5.6,ja:"LCL\u3001\u6CE8\u5165\u958B\u59CB\u3002",zh:"LCL \u5FAA\u73AF\u6CE8\u5165"},{start:8.1,end:9.59,ja:"\u30B7\u30F3\u30AF\u30ED\u3001\u958B\u59CB\u3002",zh:"\u5F00\u59CB\u9A7E\u9A76\u5458\u540C\u6B65"},{start:11.5,end:12.77,ja:"\u540C\u671F\u3001\u78BA\u8A8D\u3002",zh:"\u9A7E\u9A76\u5458\u540C\u6B65\u786E\u8BA4"},{start:14.6,end:15.64,ja:"\u30A2\u30AF\u30BB\u30B9\u8A31\u53EF\u3002",zh:"\u8BBF\u95EE\u5DF2\u6388\u6743"},{start:18,end:19.59,ja:"\u30B7\u30B9\u30C6\u30E0\u3001\u30AA\u30F3\u30E9\u30A4\u30F3\u3002",zh:"\u7CFB\u7EDF\u5728\u7EBF"}]);var Ms="dsh-eva-skins",gt="dsh-eva-skins:prefs-v3",bt="unit02-skin-set",ht="unit02-skin",xt="dsh-eva-skins:boot-day",yt="unit02-boot-at",Es=Object.freeze(["full","fast","daily","off"]),fe=Object.freeze({skin:Xe,bootMode:"full",autoConfirm:!1,lclOrangeRei:!1,lclOrangeShinji:!1,lclOrangeMari:!1,voice:!0,sfx:!0,lineartOpacity:24,blueprintOpacity:55,scanlineOpacity:36,hudBattery:!0,hudMagi:!0,hudBerserk:!0,manualBerserk:!1,hudBlueprint:!0,telemetryContextMode:"used",telemetryShowCache:!0,telemetryShowQuota:!0,quotaCurrency:"CNY",quotaCycle:"monthly",quotaBudget:50});function Ze(e,t,s,n){let a=Number(e);return Number.isFinite(a)?Math.min(s,Math.max(t,Math.round(a))):n}function He(e,t=fe){let s={...t};if(!e||typeof e!="object")return s;Be(e.skin)&&(s.skin=e.skin),Es.includes(e.bootMode)&&(s.bootMode=e.bootMode),(e.telemetryContextMode==="used"||e.telemetryContextMode==="sync")&&(s.telemetryContextMode=e.telemetryContextMode),(e.quotaCurrency==="CNY"||e.quotaCurrency==="USD")&&(s.quotaCurrency=e.quotaCurrency),(e.quotaCycle==="monthly"||e.quotaCycle==="daily")&&(s.quotaCycle=e.quotaCycle);for(let n of["autoConfirm","lclOrangeRei","lclOrangeShinji","lclOrangeMari","voice","sfx","hudBattery","hudMagi","hudBerserk","manualBerserk","hudBlueprint","telemetryShowCache","telemetryShowQuota"])typeof e[n]=="boolean"&&(s[n]=e[n]);if(e.lineartOpacity!==void 0&&(s.lineartOpacity=Ze(e.lineartOpacity,0,50,s.lineartOpacity)),e.blueprintOpacity!==void 0&&(s.blueprintOpacity=Ze(e.blueprintOpacity,0,100,s.blueprintOpacity)),e.scanlineOpacity!==void 0&&(s.scanlineOpacity=Ze(e.scanlineOpacity,0,100,s.scanlineOpacity)),e.quotaBudget!==void 0){let n=Number(e.quotaBudget);Number.isFinite(n)&&(s.quotaBudget=Math.min(1e5,Math.max(0,Math.round(n*100)/100)))}return s}function Ns(){let e=localStorage.getItem(bt);return e&&Be(e)?e:localStorage.getItem(ht)==="off"?"off":null}function Ts(){try{let e=Ns(),t=localStorage.getItem(gt);if(t){let s=JSON.parse(t);if(s&&typeof s=="object"){let n=He(s);return e&&e!==n.skin?{values:{...n,skin:e},legacySkin:e}:{values:n,legacySkin:null}}}if(e)return{values:{...fe,skin:e},legacySkin:e}}catch{}return{values:{...fe},legacySkin:null}}function Ue(e){try{localStorage.setItem(gt,JSON.stringify(e)),localStorage.setItem(bt,e.skin),localStorage.setItem(ht,e.skin==="off"?"off":"on")}catch{}}function wt(e,t=1200*1e3){if(e==="off")return!1;try{if(sessionStorage.getItem("evsk-boot-lock")==="1")return!1;if(e==="daily"){let n=new Date().toISOString().slice(0,10);return localStorage.getItem(xt)!==n}let s=Number(sessionStorage.getItem(yt)||0);return!(s&&Date.now()-s<t)}catch{return!0}}function Ct(){try{sessionStorage.setItem("evsk-boot-lock","1"),sessionStorage.setItem(yt,String(Date.now())),localStorage.setItem(xt,new Date().toISOString().slice(0,10))}catch{}}function St(e){let{values:t,legacySkin:s}=Ts(),n=s,a=ke({...t,loaded:!1,writable:!1}),c=null;try{c=e?.configForms?.get?.(Ms)??null}catch(d){console.warn("[dsh-eva-skins] configForms unavailable, using localStorage fallback",d)}let m=new Set(["lineartOpacity","blueprintOpacity","scanlineOpacity","quotaBudget"]),u=new Set(["bootMode"]),o=160,i=new Map,l=new Map,k=0,f=0,w=Promise.resolve(),E=()=>{if(!c)return;let d=c.getSnapshot?.();if(!d||d.status==="loading")return;let T=He(d.value,a.get());if(n!==null){let p=n;n=null,T.skin!==p&&(T={...T,skin:p},i.set("skin",p),g(0))}for(let[p,A]of l)T[p]=A.value;for(let[p,A]of i)T[p]=A;Ue(T),a.set({...T,loaded:!0,writable:d.writable===!0})},M=()=>{if(f&&(clearTimeout(f),f=0),!c||i.size===0)return w;let d=[...i.entries()].map(([T,p])=>{let A=++k;return l.set(T,{value:p,seq:A}),[T,p,A]});return i.clear(),w=w.then(async()=>{for(let[T,p,A]of d)try{await c.set(T,p)===!1&&console.warn("[dsh-eva-skins] configForms rejected",T)}catch(x){console.warn("[dsh-eva-skins] configForms write failed",x)}finally{l.get(T)?.seq===A&&l.delete(T)}l.size===0&&i.size===0&&E()}),w},g=d=>{f||(f=setTimeout(()=>{f=0,M()},d))},b=(d,T)=>c?(i.set(d,T),g(180),w):Promise.resolve(!0),P=async(d,T)=>{if(!(d in fe))return!1;let p=He({...a.get(),[d]:T});return a.set(p),Ue(p),c?m.has(d)?b(d,p[d]):(i.set(d,p[d]),g(u.has(d)?o:0),w):!0},N=async d=>{if(!d||typeof d!="object")return!1;let T=Object.keys(d).filter(A=>A in fe);if(T.length===0)return!1;let p=He({...a.get(),...d});if(a.set(p),Ue(p),!c)return!0;for(let A of T)i.set(A,p[A]);return g(0),w},h=110,y=new Map,O=new Map,v=(d,T)=>{if(!(d in fe))return Promise.resolve(!1);let p=y.get(d);p&&clearTimeout(p);let A=Date.now(),x=Math.max(0,h-(A-(O.get(d)??0)));if(x===0)return O.set(d,A),P(d,T);let D=setTimeout(()=>{y.delete(d),O.set(d,Date.now()),P(d,T)},x);return y.set(d,D),Promise.resolve(!0)};return c?(e.effect(()=>c.subscribe(E),"dsh-eva-skins: prefs mirror"),E(),e.effect(()=>()=>void M(),"dsh-eva-skins: prefs flush")):(a.set({loaded:!0,writable:!0}),n!==null&&Ue(t)),{store:a,get:()=>a.get(),subscribe:a.subscribe,set:P,setMany:N,setThrottled:v,flush:M,async resetVisuals(){await N({lineartOpacity:fe.lineartOpacity,blueprintOpacity:fe.blueprintOpacity,scanlineOpacity:fe.scanlineOpacity,manualBerserk:!1}),await M()}}}var qe=ae(require("react"),1);var Et="dsh-eva-skins:usage-ledger-v1",et="dsh-eva-skins:custom-pricing-v1",As=7.25,st=Object.freeze([{id:"deepseek-reasoner",match:/deepseek.*(reasoner|r1)/i,label:"DeepSeek Reasoner",inputPerM:4,cacheReadPerM:1,cacheWritePerM:4,outputPerM:16},{id:"deepseek-flash",match:/deepseek.*(flash|lite|mini)/i,label:"DeepSeek Flash",inputPerM:1,cacheReadPerM:.1,cacheWritePerM:1,outputPerM:4},{id:"deepseek-chat",match:/deepseek/i,label:"DeepSeek Chat/V3",inputPerM:2,cacheReadPerM:.2,cacheWritePerM:2,outputPerM:8},{id:"claude-opus",match:/claude.*opus/i,label:"Claude Opus",inputPerM:108.75,cacheReadPerM:10.88,cacheWritePerM:135.94,outputPerM:543.75},{id:"claude-sonnet",match:/claude.*sonnet/i,label:"Claude Sonnet",inputPerM:21.75,cacheReadPerM:2.18,cacheWritePerM:27.19,outputPerM:108.75},{id:"claude-haiku",match:/claude.*haiku/i,label:"Claude Haiku",inputPerM:5.8,cacheReadPerM:.58,cacheWritePerM:7.25,outputPerM:29},{id:"gpt-5",match:/gpt-?5|o3|o4/i,label:"GPT-5 / O-Series",inputPerM:18.1,cacheReadPerM:1.81,cacheWritePerM:18.1,outputPerM:72.5},{id:"gpt-4o",match:/gpt-?4/i,label:"GPT-4o",inputPerM:18.1,cacheReadPerM:9.05,cacheWritePerM:18.1,outputPerM:72.5},{id:"gemini",match:/gemini/i,label:"Gemini",inputPerM:9.06,cacheReadPerM:2.26,cacheWritePerM:9.06,outputPerM:72.5}]),Ps=Object.freeze({id:"default",label:"\u9ED8\u8BA4\u53C2\u8003\u4EF7",inputPerM:2,cacheReadPerM:.2,cacheWritePerM:2,outputPerM:8});function B(e){let t=Number(e);return Number.isFinite(t)&&t>0?t:0}function K(e){let t=B(e);if(t<1e3)return String(Math.round(t));if(t<1e6){let n=t/1e3;return`${n>=100?Math.round(n):(Math.round(n*10)/10).toFixed(1)}K`}let s=t/1e6;return`${s>=100?Math.round(s):(Math.round(s*100)/100).toFixed(2)}M`}function ne(e,t="CNY"){let s=t==="USD"?"$":"\xA5",n=Number.isFinite(e)?e:0,a=Math.abs(n),c=a>0&&a<.01?4:a<1?3:2;return`${n<0?"-":""}${s}${a.toFixed(c)}`}function Ie(e,t="CNY"){let s=Number.isFinite(e)?e:0;return t==="USD"?s/As:s}function Nt(e){let t=B(e);if(t<=0)return"--";let s=t/1e3;if(s<60)return`${s.toFixed(1)}s`;let n=Math.floor(s/60),a=Math.round(s%60);return`${n}m${String(a).padStart(2,"0")}s`}function Ne(e=new Date){let t=e instanceof Date?e:new Date(e),s=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0");return{dayKey:`${s}-${n}-${a}`,monthKey:`${s}-${n}`}}function Os(e="monthly",t=new Date){let s=t instanceof Date?t:new Date(t);if(e==="daily"){let c=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,0,0,0,0),m=Math.max(1,Math.ceil((c.getTime()-s.getTime())/6e4)),u=Math.floor(m/60),o=m%60;return u>0?`\u8DDD\u65E5\u91CD\u7F6E ${u}h${String(o).padStart(2,"0")}m`:`\u8DDD\u65E5\u91CD\u7F6E ${o}m`}let n=new Date(s.getFullYear(),s.getMonth()+1,1,0,0,0,0);return`\u8DDD\u6708\u91CD\u7F6E ${Math.max(1,Math.ceil((n.getTime()-s.getTime())/864e5))} \u5929`}function Bs(e=Ve()){if(!e)return null;try{let t=e.getItem(et);if(!t)return null;let s=JSON.parse(t);return!s||typeof s!="object"?null:{inputPerM:B(s.inputPerM),cacheReadPerM:B(s.cacheReadPerM),cacheWritePerM:B(s.cacheWritePerM),outputPerM:B(s.outputPerM),enabled:!!s.enabled}}catch{return null}}function Ls(e,t=Ve()){if(t)try{e?t.setItem(et,JSON.stringify(e)):t.removeItem(et)}catch{}}function Is(e,t=null){if(t?.enabled)return{id:"custom",label:"\u81EA\u5B9A\u4E49\u5355\u4EF7",inputPerM:B(t.inputPerM),cacheReadPerM:B(t.cacheReadPerM),cacheWritePerM:B(t.cacheWritePerM),outputPerM:B(t.outputPerM)};let s=String(e||"").trim();if(s){for(let n of st)if(n.match.test(s))return n}return Ps}function Tt(e,t="",s=null){let n=Is(t,s),a=B(e?.uncachedInputTokens??e?.input),c=B(e?.cacheReadTokens??e?.cacheRead),m=B(e?.cacheWriteTokens??e?.cacheWrite),u=B(e?.outputTokens??e?.output),o=(a*n.inputPerM+c*n.cacheReadPerM+m*n.cacheWritePerM+u*n.outputPerM)/1e6,i=Math.max(0,n.inputPerM-n.cacheReadPerM),l=c*i/1e6;return{costCny:o,savedCny:l,rate:n}}function xe(e,t){let s=e?.projectedTokens??e?.pressureTokens,n=e?.contextWindow,a=typeof s=="number"&&typeof n=="number"&&n>0,c=a?Math.max(0,Math.min(100,s/n*100)):void 0,m=c===void 0?void 0:Math.max(0,Math.min(100,100-c)),u=c===void 0?"standby":c>=90?"critical":c>=70?"warn":"ok",o=u==="ok"?3:u==="warn"?2:u==="critical"?1:0,i=B(t?.systemTokens),l=B(t?.toolsTokens),k=B(t?.messageTokens),f=i+l+k,E=f>0&&c!==void 0?{systemPct:c*i/f,toolsPct:c*l/f,messagePct:c*k/f,systemTokens:i,toolsTokens:l,messageTokens:k}:null;return{used:a?s:0,windowTokens:a?n:0,known:a,usedPct:c,syncPct:m,level:u,litCores:o,segments:E,suggestCompact:c!==void 0&&c>=75}}function Ce(e,t=null,s="",n=null){let a=B(e?.uncachedInputTokens),c=B(e?.cacheReadTokens),m=B(e?.cacheWriteTokens),u=B(e?.outputTokens),o=a+c+m,i=o+u,l=o>0?c/o*100:null,k=null;if(t){let g=B(t.uncachedInputTokens),b=B(t.cacheReadTokens),P=B(t.cacheWriteTokens),N=g+b+P;N>0&&t.cacheReadTokens!==void 0&&(k=b/N*100)}let f=l===null?"standby":l>=70?"high":l>=35?"mid":"low",{costCny:w,savedCny:E,rate:M}=Tt({uncachedInputTokens:a,cacheReadTokens:c,cacheWriteTokens:m,outputTokens:u},s,n);return{uncached:a,cacheRead:c,cacheWrite:m,output:u,billedInput:o,totalTokens:i,sessionHitPct:l,lastTurnHitPct:k,level:f,readSharePct:o>0?c/o*100:0,writeSharePct:o>0?m/o*100:0,uncachedSharePct:o>0?a/o*100:0,savedTokens:c,costCny:w,savedCny:E,rate:M}}function At(e,t=12){if(!e?.nodes?.values)return{turns:[],models:[],lastTurn:null,activeModel:""};let s=[];for(let i of e.nodes.values()){if(i?.kind!=="turn-tail")continue;let l=i.data?.tokenUsage;if(!l||typeof l.totalTokens!="number")continue;let k=B(l.uncachedInputTokens),f=B(l.cacheReadTokens),w=B(l.cacheWriteTokens),E=B(l.outputTokens),M=k+f+w,g=l.cacheReadTokens!==void 0&&M>0?f/M*100:null,b=Array.isArray(l.routes)?l.routes:[],P=b[b.length-1],N=P?.model||"",h=P?.provider||"",y=h&&N?`${h}/${N}`:N||"unknown";s.push({turn:Number(i.data.turn)||0,time:Number(i.data.time)||0,uncachedInputTokens:k,cacheReadTokens:l.cacheReadTokens!==void 0?f:void 0,cacheWriteTokens:l.cacheWriteTokens!==void 0?w:void 0,outputTokens:E,reasoningTokens:l.reasoningTokens!==void 0?B(l.reasoningTokens):void 0,totalTokens:B(l.totalTokens),hitPct:g,provider:h,model:N,modelKey:y})}s.sort((i,l)=>i.turn-l.turn||i.time-l.time);let n=new Map;for(let i of s){let l=n.get(i.modelKey)||{key:i.modelKey,provider:i.provider,model:i.model||i.modelKey,turns:0,uncached:0,cacheRead:0,cacheWrite:0,output:0,totalTokens:0};l.turns+=1,l.uncached+=i.uncachedInputTokens,l.cacheRead+=B(i.cacheReadTokens),l.cacheWrite+=B(i.cacheWriteTokens),l.output+=i.outputTokens,l.totalTokens+=i.totalTokens,n.set(i.modelKey,l)}let a=[...n.values()].reduce((i,l)=>i+l.totalTokens,0),c=[...n.values()].map(i=>{let l=i.uncached+i.cacheRead+i.cacheWrite;return{...i,sharePct:a>0?i.totalTokens/a*100:0,hitPct:l>0?i.cacheRead/l*100:null}}).sort((i,l)=>l.totalTokens-i.totalTokens),m=s.slice(-Math.max(1,t)),u=s.length>0?s[s.length-1]:null,o=u?.model||"";return{turns:m,totalTurns:s.length,models:c,lastTurn:u,activeModel:o}}function Le(){return{version:1,sessions:{},days:{},months:{}}}function Fs(){return{uncached:0,cacheRead:0,cacheWrite:0,output:0,costCny:0,models:{}}}function Ve(){try{return typeof window>"u"?null:window.localStorage||null}catch{return null}}function Ds(e=Ve()){if(!e)return Le();try{let t=e.getItem(Et);if(!t)return Le();let s=JSON.parse(t);return!s||typeof s!="object"||s.version!==1?Le():{version:1,sessions:s.sessions&&typeof s.sessions=="object"?s.sessions:{},days:s.days&&typeof s.days=="object"?s.days:{},months:s.months&&typeof s.months=="object"?s.months:{}}}catch{return Le()}}function Pt(e,t=Ve()){if(t)try{let s={version:1,sessions:$s(e.sessions,160,n=>n?.updatedAt||0),days:Mt(e.days,62),months:Mt(e.months,18)};t.setItem(Et,JSON.stringify(s))}catch{}}function $s(e,t,s){let n=Object.entries(e||{});return n.length<=t?e||{}:(n.sort((a,c)=>s(c[1])-s(a[1])),Object.fromEntries(n.slice(0,t)))}function Mt(e,t){let s=Object.keys(e||{}).sort();if(s.length<=t)return e||{};let n=s.slice(-t),a={};for(let c of n)a[c]=e[c];return a}function Us(e,t,s,n="",a=new Date,c=null){if(!t||!s)return{ledger:e,changed:!1};let m={uncached:B(s.uncachedInputTokens),cacheRead:B(s.cacheReadTokens),cacheWrite:B(s.cacheWriteTokens),output:B(s.outputTokens)};if(m.uncached+m.cacheRead+m.cacheWrite+m.output===0)return{ledger:e,changed:!1};let u=e.sessions[t],o={uncached:u?Math.max(0,m.uncached-B(u.uncached)):m.uncached,cacheRead:u?Math.max(0,m.cacheRead-B(u.cacheRead)):m.cacheRead,cacheWrite:u?Math.max(0,m.cacheWrite-B(u.cacheWrite)):m.cacheWrite,output:u?Math.max(0,m.output-B(u.output)):m.output};if(o.uncached+o.cacheRead+o.cacheWrite+o.output===0)return{ledger:e,changed:!1};let{costCny:l}=Tt(o,n,c),{dayKey:k,monthKey:f}=Ne(a),w=String(n||"default").trim()||"default",E=g=>{let b=g?{...g,models:{...g.models||{}}}:Fs();b.uncached+=o.uncached,b.cacheRead+=o.cacheRead,b.cacheWrite+=o.cacheWrite,b.output+=o.output,b.costCny=Number((B(b.costCny)+l).toFixed(6));let P=b.models[w]||{uncached:0,cacheRead:0,cacheWrite:0,output:0,costCny:0,turns:0};return b.models[w]={uncached:P.uncached+o.uncached,cacheRead:P.cacheRead+o.cacheRead,cacheWrite:P.cacheWrite+o.cacheWrite,output:P.output+o.output,costCny:Number((B(P.costCny)+l).toFixed(6)),turns:(P.turns||0)+1},b};return{ledger:{version:1,sessions:{...e.sessions,[t]:{uncached:Math.max(m.uncached,B(u?.uncached)),cacheRead:Math.max(m.cacheRead,B(u?.cacheRead)),cacheWrite:Math.max(m.cacheWrite,B(u?.cacheWrite)),output:Math.max(m.output,B(u?.output)),costCny:Number((B(u?.costCny)+l).toFixed(6)),model:w,updatedAt:a instanceof Date?a.getTime():Number(a)||Date.now()}},days:{...e.days,[k]:E(e.days[k])},months:{...e.months,[f]:E(e.months[f])}},changed:!0}}function Te(e,t){let{dayKey:s,monthKey:n}=Ne();return(t==="daily"?e.days[s]:e.months[n])?.costCny??0}function Se({accountBalance:e,budgetLimit:t,currency:s="CNY",cycle:n="monthly",consumedCny:a=0,now:c=new Date}){let m=Os(n,c),u=B(t);if(e?.status==="ready"){let w=Array.isArray(e.wallets)?e.wallets:[],E=Array.isArray(e.bonusWallets)?e.bonusWallets:[],M=w.find(p=>p.currency===s)||w[0]||null,g=M?.currency||s,b=M?Number(M.balance):0,P=E.find(p=>p.currency===g)||E[0]||null,N=P?Number(P.balance):0,h=(Number.isFinite(b)?b:0)+(Number.isFinite(N)?N:0),y=Ie(a,g),O=u>0?u:h+y,v=O>0?Math.max(0,Math.min(100,h/O*100)):h>0?100:0,d=h<=0||v<=5?"critical":v<=20?"warn":"ok",T=h<=0?0:Math.max(1,Math.min(10,Math.round(v/10)));return{source:"live",sourceTag:"LIVE QUOTA",currency:g,remainingAmount:h,mainWalletAmount:Number.isFinite(b)?b:0,bonusWalletAmount:Number.isFinite(N)?N:0,consumedAmount:y,capAmount:u>0?u:null,remainPct:v,litCells:T,level:d,countdown:m,configured:!0}}let o=Ie(a,s);if(u<=0)return{source:"local",sourceTag:"LOCAL BUDGET",currency:s,remainingAmount:null,mainWalletAmount:null,bonusWalletAmount:0,consumedAmount:o,capAmount:0,remainPct:null,litCells:0,level:"unconfigured",countdown:m,configured:!1};let i=Math.max(0,u-o),l=Math.max(0,Math.min(100,i/u*100)),k=l<=5?"critical":l<=20?"warn":"ok",f=i<=0?0:Math.max(1,Math.min(10,Math.round(l/10)));return{source:"local",sourceTag:"LOCAL BUDGET",currency:s,remainingAmount:i,mainWalletAmount:i,bonusWalletAmount:0,consumedAmount:o,capAmount:u,remainPct:l,litCells:f,level:k,countdown:m,configured:!0}}var Ot={effortBerserk:!1,effortRate:null,effortLabel:""},Bt={sessionRunning:!1,pressure:void 0,breakdown:void 0,tokenUsage:void 0,sessionStats:void 0,turnTelemetry:{turns:[],totalTurns:0,models:[],lastTurn:null,activeModel:""}},Hs={sessionId:"",...Bt,...Ot},Z=ke({byId:new Map,mainSessionId:""}),Re=new Map;function ge(e){return Z.get().byId.get(e)??Hs}function je(e,t="telemetry"){if(!e)return;let s=Re.get(e)??{telemetry:0,effort:0};return s[t]++,Re.set(e,s),()=>{if(--s[t]>0)return;if(s.telemetry||s.effort){Ae(e,t==="effort"?Ot:Bt);return}Re.delete(e);let n=new Map(Z.get().byId);n.delete(e),Z.set({byId:n})}}function Ae(e,t){if(!e)return;let s=ge(e);if(s.sessionId&&Object.keys(t).every(a=>Object.is(s[a],t[a])))return;let n=new Map(Z.get().byId);n.set(e,{...s,...t,sessionId:e}),Z.set({byId:n})}var R=ke({ledger:Ds(),customPricing:Bs(),account:{available:!1,signedIn:!1,status:"unavailable",wallets:[],bonusWallets:[],usageUrl:"",topUpUrl:"",updatedAt:0,refreshing:!1}}),tt=null;function nt(e){tt=typeof e=="function"?e:null}function We(){return typeof tt=="function"?tt():Promise.resolve()}function Lt({sessionId:e,pressure:t,breakdown:s,tokenUsage:n,sessionStats:a,turnTelemetry:c}){if(!e)return;let m=R.get(),u=c??ge(e).turnTelemetry;if(n){let o=u.activeModel||"",i=Us(m.ledger,e,n,o,new Date,m.customPricing);i.changed&&(Pt(i.ledger),R.set({ledger:i.ledger}))}Ae(e,{pressure:t,breakdown:s,tokenUsage:n,sessionStats:a,turnTelemetry:u})}function It(e){Ls(e),R.set({customPricing:e})}function Ft(){let e=Le();for(let[t,s]of Object.entries(R.get().ledger.sessions))e.sessions[t]={...s,costCny:0};Pt(e),R.set({ledger:e})}function at(e=Z.get().mainSessionId){return{...R.get(),...ge(e)}}function Dt(e,t){let s=at(t),{dayKey:n,monthKey:a}=Ne();return JSON.stringify({exportedAt:new Date().toISOString(),plugin:"dsh-eva-skins",sessionId:s.sessionId,context:xe(s.pressure,s.breakdown),sessionUsage:s.tokenUsage||null,sessionStats:s.sessionStats||null,todayKey:n,todayUsage:s.ledger.days[n]||null,monthKey:a,monthUsage:s.ledger.months[a]||null,accountStatus:s.account.status,quotaConfig:{currency:e?.quotaCurrency||"CNY",cycle:e?.quotaCycle||"monthly",budget:e?.quotaBudget??50}},null,2)}function V(e,t=s=>s){return qe.default.useSyncExternalStore(e.subscribe,()=>t(e.get()),()=>t(e.get()))}function oe(e,t){let s=qe.default.useRef(null),n=()=>{let a=t(e.get()),c=s.current;return c&&c.length===a.length&&c.every((m,u)=>Object.is(m,a[u]))?c:(s.current=a,a)};return qe.default.useSyncExternalStore(e.subscribe,n,n)}var X=ke({cinemaPlaying:!1,cinemaRequestSeq:0,cinemaRequestMode:null,mainSessionId:"",effortBerserk:!1,effortRate:null,effortLabel:"",sessionRunning:!1});function $t(){let e=new Set,t,s=({mainSessionId:c})=>{let{sessionRunning:m,effortBerserk:u,effortRate:o,effortLabel:i}=ge(c);X.set({mainSessionId:c,sessionRunning:m,effortBerserk:u,effortRate:o,effortLabel:i})},n=()=>{let c=[...e].at(-1)?.sessionId??"";Z.set({mainSessionId:c}),e.size||(t?.(),t=null)},a=c=>[...e].reverse().find(m=>m.sessionId===Z.get().mainSessionId&&m[c])?.[c];return{register(c,m,u){let o=m?.closest("[data-conversation-variant]")?.dataset.conversationVariant;if(!c||!m||(u.openPicker?o!=="main":o==="embedded"))return;let i={sessionId:c,...u};return e.add(i),t??=Z.subscribe(s),n(),()=>{e.delete(i),n()}},openPicker:c=>a("openPicker")?.(c),openTelemetry:()=>(a("openTelemetry")??a("openPicker"))?.("telemetry")}}function ie(e=null){X.set(t=>({...t,cinemaRequestSeq:t.cinemaRequestSeq+1,cinemaRequestMode:e}))}var Vt=se||"/eva-skins-assets",q=(e,t)=>`color-mix(in srgb, ${e} ${t}%, transparent)`,Vs=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;function Ut(e){let t=typeof e=="string"?e.trim():"";if(!Vs.test(t))return null;let s=t.slice(1);s.length===3&&(s=s.split("").map(a=>a+a).join(""));let n=Number.parseInt(s,16);return[n>>16&255,n>>8&255,n&255]}function js(e){let t=s=>Math.max(0,Math.min(255,Math.round(s))).toString(16).padStart(2,"0");return`#${t(e[0])}${t(e[1])}${t(e[2])}`}function U(e,t,s){let n=Ut(e),a=Ut(t);if(!n||!a)return e;let c=Math.max(0,Math.min(1,s));return js([n[0]+(a[0]-n[0])*c,n[1]+(a[1]-n[1])*c,n[2]+(a[2]-n[2])*c])}function Ht(e,t){if(!Array.isArray(e)||e.length===0)return"#000000";if(t<=e[0].at)return e[0].color;for(let s=1;s<e.length;s+=1){let n=e[s-1],a=e[s];if(t<=a.at){let c=a.at-n.at;return c<=0?a.color:U(n.color,a.color,(t-n.at)/c)}}return e[e.length-1].color}function Ws(e){let t=[{at:.02,color:e.text},{at:.13,color:U(e.text,e.textSecondary,.55)},{at:.22,color:e.textSecondary},{at:.4,color:e.textTertiary},{at:.57,color:e.textDimmed},{at:.74,color:e.layer3},{at:.84,color:e.layer2},{at:.92,color:e.layer1},{at:.985,color:e.codeBlock}],s=[[50,.02],[100,.13],[150,.18],[200,.23],[250,.29],[300,.34],[400,.45],[500,.55],[550,.6],[600,.66],[700,.78],[800,.87],[850,.915],[900,.985]],n=[{at:0,color:U(U(e.text,"#ffffff",.45),e.accent,.05)},{at:.1,color:U(e.text,e.accent,.06)},{at:.19,color:U(e.textSecondary,e.accent,.07)},{at:.34,color:U(e.textTertiary,e.accent,.09)},{at:.52,color:U(e.textDimmed,e.accent,.1)},{at:.72,color:U(e.layer3,e.accent,.12)},{at:.86,color:U(e.layer2,e.accent,.14)},{at:.945,color:U(e.layer1,e.accent,.12)},{at:.99,color:e.bg},{at:1,color:U(e.bg,"#000000",.52)}],a=[[0,0],[50,.1],[60,.145],[75,.185],[100,.24],[150,.3],[200,.37],[300,.47],[400,.56],[500,.64],[600,.72],[700,.8],[750,.845],[800,.885],[850,.915],[875,.935],[900,.955],[950,.99],[1e3,1]],c={};for(let[o,i]of s)c[`--dsw-static-neutral-${o}`]=Ht(t,i);for(let[o,i]of a)c[`--dsw-static-neutral-bluish-${o}`]=Ht(n,i);let m=[["50",U(e.accentDeep,e.bg,.62)],["50p",U(e.accentDeep,e.bg,.62)],["75",U(e.accentDeep,e.bg,.48)],["100",U(e.accentDeep,e.bg,.32)],["300",U(e.accent,e.accentHot,.58)],["400",e.accentHot],["450",U(e.accent,e.accentHot,.36)],["500",e.accent],["600",U(e.accent,e.bg,.2)],["800",U(e.accent,e.bg,.52)],["900",e.accentDeep],["950",U(e.accentDeep,e.bg,.55)]];for(let[o,i]of m)c[`--dsw-static-blue-${o}`]=i;let u=[["50",U(e.bg,e.marking,.16)],["100",U(e.bg,e.marking,.26)],["200",U(e.bg,e.marking,.42)],["300",U(e.marking,"#ffffff",.42)],["400",e.markingHot],["450",U(e.marking,e.markingHot,.45)],["500",e.marking],["600",U(e.marking,e.bg,.18)],["800",U(e.marking,e.bg,.55)],["900",U(e.marking,e.bg,.72)]];for(let[o,i]of u)c[`--dsw-static-deepseek-${o}`]=i;return c}function qs(e=Vt){return`
@font-face{font-family:"Unit02 Mincho";src:url("${e}/fonts/unit02-mincho-black.woff2") format("woff2");font-weight:900;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Condensed";src:url("${e}/fonts/barlow-condensed-600.woff2") format("woff2");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Condensed";src:url("${e}/fonts/barlow-condensed-700.woff2") format("woff2");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"EVA Mono";src:url("${e}/fonts/share-tech-mono-400.woff2") format("woff2");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"EVA DSEG7";src:url("${e}/fonts/DSEG7Classic-BoldItalic.ttf") format("truetype");font-weight:700;font-style:italic;font-display:swap}
`}function Ys(e){let t=e.palette;return{"--dsw-alias-bg-base":t.bg,"--dsw-alias-bg-document-preview":t.bg,"--dsw-alias-bg-document-selection":q(t.accent,34),"--dsw-alias-bg-layer-1":t.layer1,"--dsw-alias-bg-layer-2":t.layer2,"--dsw-alias-bg-layer-3":t.layer3,"--dsw-alias-bg-overlay":t.overlay,"--dsw-alias-bg-module-platform":t.layer2,"--dsw-alias-bg-multi-select":t.layer3,"--dsw-alias-bg-mask-drop":q(t.bg,82),"--dsw-alias-bg-skeleton":q(t.marking,10),"--dsw-alias-border-inverted":t.borderL1,"--dsw-alias-border-inverted2":t.borderL2,"--dsw-alias-border-l1":t.borderL1,"--dsw-alias-border-l2":t.borderL2,"--dsw-alias-border-l2-darkmode-thin":t.borderL1,"--dsw-alias-border-l3":t.borderL3,"--dsw-alias-border-l4":t.borderL4,"--dsw-alias-brand-primary":t.accent,"--dsw-alias-brand-primary-invert":t.text,"--dsw-alias-brand-text":"#FFFFFF","--dsw-alias-button-primary-fill":t.accent,"--dsw-alias-button-primary-hover":t.accentHot,"--dsw-alias-button-primary-dimmed":t.accentDeep,"--dsw-alias-button-contrast-fill":t.text,"--dsw-alias-button-elevated-fill":t.layer3,"--dsw-alias-button-floating-fill":t.layer2,"--dsw-alias-button-floating-hover":t.layer3,"--dsw-alias-button-ghost-active-fill":q(t.accent,22),"--dsw-alias-button-ghost-active-hover":q(t.accent,32),"--dsw-alias-button-ghost-active-border":t.borderL3,"--dsw-alias-button-info-fill":t.marking,"--dsw-alias-button-info-hover":t.markingHot,"--dsw-alias-button-tool-bar-fill":q(t.layer3,66),"--dsw-alias-button-tool-bar-hover":q(t.layer3,92),"--dsw-alias-interactive-bg-hover":q(t.tint,9),"--dsw-alias-interactive-bg-active":q(t.tint,18),"--dsw-alias-interactive-bg-hover-accent":q(t.tint,26),"--dsw-alias-interactive-bg-hover-solid":t.layer3,"--dsw-alias-label-primary":t.text,"--dsw-alias-label-primary-bluish":t.text,"--dsw-alias-label-primary-dimmed":t.textSecondary,"--dsw-alias-label-primary-foreground":t.bg,"--dsw-alias-label-primary-inverted":t.bg,"--dsw-alias-label-secondary":t.textSecondary,"--dsw-alias-label-tertiary":t.textTertiary,"--dsw-alias-label-caption":t.textTertiary,"--dsw-alias-label-dimmed":t.textDimmed,"--dsw-alias-label-document-preview":t.textSecondary,"--dsw-alias-menu-icon":t.textSecondary,"--dsw-alias-link":t.markingHot,"--dsw-alias-markdown-code-block":t.codeBlock,"--dsw-alias-markdown-code-block-banner":t.codeBanner,"--dsw-alias-markdown-inline-code":q(t.marking,13),"--dsw-alias-markdown-citation":t.layer3,"--dsw-alias-markdown-tag":t.layer3,"--dsw-alias-markdown-placeholder":t.layer2,"--dsw-alias-markdown-code-segment-selected":t.layer3,"--dsw-alias-markdown-code-segment-unselected":t.layer1,"--dsw-alias-state-business-primary":t.marking,"--dsw-alias-state-business-tertiary":t.accentDeep,"--dsw-alias-state-done-primary":t.amber,"--dsw-alias-state-error-primary":t.redHot,"--dsw-alias-state-error-secondary":t.redHot,"--dsw-alias-state-idle-primary":t.textDimmed,"--dsw-alias-state-success-primary":t.green,"--dsw-alias-state-success-secondary":t.greenHot,"--dsw-alias-state-success-tertiary":t.greenDeep,"--dsw-alias-state-warn-label":t.amber,"--dsw-alias-state-warn-primary":t.amber,"--dsw-alias-state-warn-secondary":t.amber,"--dsw-specific-sidebar-fill":t.sidebar,"--dsw-specific-sidebar-wash-top":q(t.accent,8),"--dsw-specific-sidebar-wash-bottom":q(t.marking,7),"--dsw-specific-sidebar-nav-item-active":q(t.accent,24),"--dsw-specific-sidebar-nav-item-active-accent":t.marking,"--dsw-specific-bubble":t.layer2,"--dsw-specific-bubble-highlight":t.layer3,"--dsw-specific-input-major":t.layer1,"--dsw-specific-login-input":t.codeBlock,"--dsw-specific-selector":t.layer2,"--dsw-specific-menu":q(t.layer1,96),"--dsw-menu-surface-fill":q(t.layer1,96),"--dsw-alias-menu-group-header-fill":q(t.bg,94),"--dsw-specific-tip":t.layer3,"--dsw-alias-toast-bg":t.layer3,"--dsw-alias-toast-label":t.text,"--dsw-alias-tooltip-bg":t.layer3,"--dsw-alias-switch-thumb":t.marking,"--dsw-focus-ring-color":"transparent","--dsw-alias-scrollbar-bg-l1":q(t.accent,18),"--dsw-alias-scrollbar-bg-l2":q(t.accent,34),"--dsw-alias-scrollbar-hover-l1":q(t.accent,38),"--dsw-alias-scrollbar-hover-l2":q(t.accent,58),"--dsw-radius-xs":"1px","--dsw-radius-sm":"2px","--dsw-radius-md":"3px","--dsw-radius-lg":"4px","--dsw-radius-xl":"6px","--dsw-corner-shape":"bevel",...Ws(t),...rt(t)}}function rt(e){return{"--evsk-bg":e.bg,"--evsk-layer1":e.layer1,"--evsk-layer2":e.layer2,"--evsk-layer3":e.layer3,"--evsk-sidebar":e.sidebar,"--evsk-sidebar-glow":e.sidebarGlow,"--evsk-sidebar-glow2":e.sidebarGlow2,"--evsk-sidebar-edge":e.sidebarEdge,"--evsk-accent":e.accent,"--evsk-accent-hot":e.accentHot,"--evsk-accent-deep":e.accentDeep,"--evsk-marking":e.marking,"--evsk-marking-hot":e.markingHot,"--evsk-amber":e.amber,"--evsk-green":e.green,"--evsk-green-hot":e.greenHot,"--evsk-green-deep":e.greenDeep,"--evsk-red-hot":e.redHot,"--evsk-text":e.text,"--evsk-text-sec":e.textSecondary,"--evsk-text-ter":e.textTertiary,"--evsk-border-l1":e.borderL1,"--evsk-border-l2":e.borderL2,"--evsk-border-l3":e.borderL3,"--evsk-border-l4":e.borderL4,"--evsk-glow":e.glowHex}}var _s=Object.freeze(Object.keys(rt(Q("asuka").palette)));function jt(e,t,s){let n=null,a=!1,c=0,m=0,u=null;try{u=e?.configForms?.get?.("ui-theme")??null}catch{u=null}e.effect(()=>{let p=document.createElement("style");return p.dataset.plugin="dsh-eva-skins",p.dataset.evskFonts="1",p.textContent=qs(Vt),document.head.appendChild(p),()=>p.remove()},"dsh-eva-skins: fonts");let o=null,i=null,l=()=>(o||(o=document.createElement("style"),o.dataset.plugin="dsh-eva-skins",o.dataset.evskVars="1"),o.isConnected||document.head.appendChild(o),o),k=()=>{let p=document.documentElement;if(p)for(let A of _s)p.style.removeProperty(A);o&&(o.textContent="",o.remove()),i=null},f=p=>{if(!p){k();return}let A=rt(p.palette),x=`:root{${Object.entries(A).map(([$,z])=>`${$}:${z};`).join("")}}`,D=l(),j=document.documentElement;if(!(i===p&&D.isConnected&&D.textContent===x&&j&&j.style.getPropertyValue("--evsk-accent")===A["--evsk-accent"])){if(D.textContent!==x&&(D.textContent=x),j)for(let[$,z]of Object.entries(A))j.style.setProperty($,z);i=p}},w=p=>{if(!p)return!0;if(i!==p||!o?.isConnected)return!1;let A=document.documentElement;return!!(A&&A.style.getPropertyValue("--evsk-accent"))},E=()=>{let p=u?.getSnapshot?.()?.value?.preference;return p==="light"||p==="dark"||p==="system"?p:"system"},M=(p,A,x)=>{x===null?p.hasAttribute(A)&&p.removeAttribute(A):p.getAttribute(A)!==x&&p.setAttribute(A,x)},g=(p,A,x)=>{p.style.getPropertyValue(A)!==x&&p.style.setProperty(A,x)},b=()=>{let p=t.get(),A=s.get(),x=document.documentElement;if(x){if(a||p.skin==="off"){M(x,"data-evsk-skin",null),M(x,"data-evsk-berserk",null),M(x,"data-unit02",null),M(x,"data-unit02-set",null),x.style.removeProperty("--evsk-lineart-op"),x.style.removeProperty("--evsk-blueprint-op"),x.style.removeProperty("--evsk-scanline-op");return}M(x,"data-evsk-skin",p.skin),M(x,"data-unit02","on"),M(x,"data-unit02-set",p.skin),M(x,"data-evsk-berserk",p.hudBerserk&&(p.manualBerserk||A.effortBerserk)?"on":null),g(x,"--evsk-lineart-op",String(p.lineartOpacity/100)),g(x,"--evsk-blueprint-op",p.hudBlueprint?String(p.blueprintOpacity/100):"0"),g(x,"--evsk-scanline-op",String(p.scanlineOpacity/100))}},P=p=>{try{p.dispose?.()}catch{}},N=(p,A=!1)=>{if(!A&&n?.unit===p){b(),w(p)||f(p);return}clearTimeout(c);let x=null;if(e?.theme?.register)try{x=e.theme.register({id:p.themeId,colorScheme:"dark",tokens:Ys(p)})}catch(j){m++<40?c=setTimeout(()=>{t.get().skin===p.key&&N(p)},250):console.warn("[dsh-eva-skins] theme.register failed",j);return}m=0;let D=n;if(n={unit:p,dispose:x},b(),f(p),e?.theme?.setTheme)try{e.theme.getTheme?.()?.preference!==p.themeId&&e.theme.setTheme(p.themeId)}catch(j){console.warn("[dsh-eva-skins] theme.setTheme failed",j)}D&&P(D);try{window.dispatchEvent(new CustomEvent("unit02:change",{detail:{enabled:!0,skin:p.key,unitId:p.id}}))}catch{}},h=()=>{if(clearTimeout(c),b(),k(),!n)return;let p=n;if(n=null,e?.theme?.setTheme)try{e.theme.setTheme(E())}catch{}P(p);try{window.dispatchEvent(new CustomEvent("unit02:change",{detail:{enabled:!1,skin:"off",unitId:null}}))}catch{}},y=0,O=null,v=()=>{if(y=0,a)return;let p=t.get();p.skin==="off"?h():N(Q(p.skin))},d=()=>{let p=t.get();b(),p.skin!==O&&(O=p.skin,typeof requestAnimationFrame=="function"?(y&&cancelAnimationFrame(y),y=requestAnimationFrame(v)):setTimeout(v,0))};e.effect(()=>{let p=t.subscribe(d),A=s.subscribe(b);return d(),()=>{a=!0,p(),A(),y&&cancelAnimationFrame(y),y=0,h()}},"dsh-eva-skins: theme reconcile");let T=p=>{if(e?.theme?.setTheme)try{let A=e.theme.getTheme?.();(!Array.isArray(A?.themes)||A.themes.some(D=>D.id===p.themeId))&&A?.preference!==p.themeId&&e.theme.setTheme(p.themeId)}catch{}};return e.effect(()=>{if(typeof e.on!="function")return;let p=()=>{let A=t.get();if(a||A.skin==="off")return;let x=n?.unit??Q(A.skin);b(),f(x),queueMicrotask(()=>{!a&&t.get().skin===x.key&&T(x)})};return e.on("theme/change",p)},"dsh-eva-skins: theme change guard"),e.effect(()=>{let p=setInterval(()=>{let A=t.get();if(A.skin==="off")return;let x=Q(A.skin);w(x)||f(x);let D=null;try{D=e.theme?.getTheme?.()}catch{D=null}if(!(!Array.isArray(D?.themes)||D.themes.some($=>$.id===x.themeId))){N(x,!0);return}T(x)},1500);return()=>clearInterval(p)},"dsh-eva-skins: theme self-heal"),{units:we.map(p=>re[p]),getSkin:()=>t.get().skin,setSkin:p=>t.set("skin",p)}}var zs=se||"/eva-skins-assets";function Gs(e){return`
    <div class="evsk-bp-ruler" aria-hidden="true"></div>
    <div class="evsk-bp-meta-left">
      <span>${e.cage}</span>
      <span>${e.code} // ${e.pilotRole}</span>
      <span>A10 NERVE LINK \xB7 NOMINAL</span>
    </div>
    <div class="evsk-bp-meta-right">
      <span>${e.kanji}</span>
      <span>${e.pilotEn}</span>
      <span>DEEPSEEK HARNESS</span>
    </div>
  `}function Wt(e,t,s){e.effect(()=>{let n=document.createElement("div");n.className="evsk-seam u2-seam",n.setAttribute("aria-hidden","true");let a=document.createElement("div");a.className="evsk-frame u2-frame",a.setAttribute("aria-hidden","true");let c=document.createElement("div");c.className="evsk-frame-glow u2-frame-glow",c.setAttribute("aria-hidden","true"),a.append(c);let m=document.createElement("div");m.className="evsk-berserk-banner",m.setAttribute("aria-hidden","true"),m.innerHTML="<span>\u26A0 PATTERN ORANGE // SYNC 400% \xB7 BERSERK \u66B4\u8D70\u30E2\u30FC\u30C9</span>";let u=document.createElement("div");u.className="evsk-blueprint",u.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className="evsk-lineart",o.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="evsk-scan",i.setAttribute("aria-hidden","true"),document.body.append(u,o,i,a,n,m);let l="",k="",f=0,w=0,E=[n,a,u,o,i,m],M=()=>{f=0;let N=t.get();if(N.skin==="off")return;let h=Q(N.skin);u.innerHTML=Gs(h),o.style.backgroundImage=`url("${zs}/${h.assets.lineart}")`,o.style.backgroundPosition=h.lineartLayout.position,o.style.backgroundSize=h.lineartLayout.size,o.style.mixBlendMode=h.lineartLayout.blendMode||"screen"},g=()=>{let N=t.get(),h=s.get(),y=N.skin==="off",O=!!h.cinemaPlaying,v=!y&&!!(N.hudBerserk&&(N.manualBerserk||h.effortBerserk)),d=`${N.skin}|${y}|${v}|${N.manualBerserk}|${O}`;if(d!==k){k=d;for(let T of E){let p=y||O&&(T===o||T===m);T.hidden!==p&&(T.hidden=p)}if(y||O){y&&(l="off"),clearTimeout(w),m.classList.remove("is-active");return}clearTimeout(w),v?N.manualBerserk?m.classList.add("is-active"):(m.classList.add("is-active"),w=setTimeout(()=>m.classList.remove("is-active"),3600)):m.classList.remove("is-active"),N.skin!==l&&(l=N.skin,f&&cancelAnimationFrame(f),f=requestAnimationFrame(M))}},b=t.subscribe(g),P=s.subscribe(g);return g(),()=>{clearTimeout(w),f&&cancelAnimationFrame(f),b(),P(),n.remove(),a.remove(),m.remove(),u.remove(),o.remove(),i.remove()}},"dsh-eva-skins: workbench backdrop")}var Y=ae(require("react"),1);var qt=se||"/eva-skins-assets";function Yt(e){return function({size:s=26}){let n=V(e.store,m=>m.skin);if(n==="off")return null;let a=Q(n),c=Math.max(20,Number(s)||26);return Y.default.createElement("span",{className:"evsk-brand-mark",title:`${a.nameEn} \xB7 ${a.pilotZh}`},Y.default.createElement("img",{src:`${qt}/${a.assets.nervMark}`,alt:a.nameEn,width:c,height:c,style:{width:c,height:c,objectFit:"contain",display:"block"}}))}}function _t(e){return function(){let s=V(e.store,a=>a.skin);if(s==="off")return null;let n=Q(s);return Y.default.createElement("span",{className:"evsk-brand-name"},Y.default.createElement("span",{className:"evsk-brand-title"},n.nameEn),Y.default.createElement("span",{className:"evsk-brand-sub"},n.kanji," \xB7 ",n.pilotZh))}}function zt(e){return function(){let s=V(e.store,a=>a.skin);if(s==="off")return null;let n=Q(s);return Y.default.createElement("div",{className:"evsk-hero-plate","aria-hidden":"true"},Y.default.createElement("div",{className:"evsk-hero-top"},Y.default.createElement("img",{src:`${qt}/${n.assets.nervMark}`,alt:"",className:"evsk-hero-leaf"}),Y.default.createElement("div",{className:"evsk-hero-meta"},Y.default.createElement("span",{className:"evsk-hero-code"},n.cage),Y.default.createElement("span",{className:"evsk-hero-pilot"},n.pilotEn," // ",n.pilotRole)),Y.default.createElement("span",{className:"evsk-hero-num"},n.id)),Y.default.createElement("div",{className:"evsk-hero-ja"},n.heroJa),Y.default.createElement("div",{className:"evsk-hero-en"},n.heroEn))}}function Gt(e){return function({t:s,wide:n}){if(V(e.store,m=>m.skin)==="off")return null;let c=s?s("footer.replay"):"\u91CD\u64AD EVA \u5F00\u673A\u52A8\u753B";return Y.default.createElement("button",{type:"button",className:`evsk-sidebar-replay${n?" is-wide":""}`,title:c,"aria-label":c,onClick:()=>ie()},Y.default.createElement("svg",{width:"15",height:"15",viewBox:"0 0 16 16","aria-hidden":"true"},Y.default.createElement("path",{d:"M3.5 3.2L12.5 8L3.5 12.8V3.2Z",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinejoin:"miter"}),Y.default.createElement("path",{d:"M13.5 3.2V12.8",stroke:"currentColor",strokeWidth:"1.4"})),n?Y.default.createElement("span",null,"REBOOT"):null)}}var H=ae(require("react"),1),Xt=require("react-dom");function Kt(e){if(!Number.isFinite(e)||e<0)return{main:"00:00",cs:"00",totalSec:0};let t=Math.floor(e/10),s=Math.floor(t/6e3),n=Math.floor(t/100)%60,a=t%100,c=m=>String(m).padStart(2,"0");return{main:`${c(s)}:${c(n)}`,cs:c(a),totalSec:e/1e3}}function Jt(e,t=300,s=10){if(!Number.isFinite(e)||e<=0)return{lit:s,level:"full",ratio:1};let n=Math.max(0,1-e/t),a=Math.max(1,Math.ceil(n*s)),c=n<=.15?"critical":n<=.4?"warn":"ok";return{lit:a,level:c,ratio:n}}function Qt(e){let t=e?.navigation?.items?.()?.at?.(-1)?.anchorKey;if(!t)return;let s=e?.nodes?.get?.(t)?.location;if((s?.kind==="turn"||s?.kind==="step")&&s.turn?.status==="open"){let n=s.turn.start?.time;return Number.isFinite(n)?n:void 0}}var r=ae(require("react"),1);function Fe(e){let t=V(R),s=V(Z,()=>ge(e)),n=r.default.useDeferredValue(s);return{...t,...n.sessionId===e?n:s}}function Ye({sessionId:e,useSession:t,useProjection:s,useChat:n}){let a=t?t(k=>k?.running===!0):!1;r.default.useEffect(()=>je(e),[e]),r.default.useEffect(()=>{Ae(e,{sessionRunning:a})},[e,a]);let c=s?s("contextPressure"):void 0,m=s?s("contextBreakdown"):void 0,u=s?s("tokenUsage"):void 0,o=s?s("sessionStats"):void 0,i=n?n(k=>{let f=k?.nodes;if(!f||typeof f.values!="function")return"";let w="";for(let E of f.values()){if(E?.kind!=="turn-tail")continue;let M=E.data?.tokenUsage;if(!M||typeof M.totalTokens!="number")continue;let g=Array.isArray(M.routes)?M.routes:[],b=g[g.length-1];w+=[E.data?.turn??"",E.data?.time??"",M.totalTokens,M.uncachedInputTokens??"",M.cacheReadTokens??"",M.cacheWriteTokens??"",M.outputTokens??"",M.reasoningTokens??"",b?.model||"",b?.provider||""].join("")+""}return w}):"",l=r.default.useMemo(()=>{if(!i)return{turns:[],models:[],lastTurn:null,activeModel:""};let k=w=>w===""?void 0:Number(w),f=[];for(let w of i.split("")){if(!w)continue;let[E,M,g,b,P,N,h,y,O,v]=w.split("");f.push({kind:"turn-tail",data:{turn:Number(E)||0,time:Number(M)||0,tokenUsage:{totalTokens:Number(g)||0,uncachedInputTokens:k(b),cacheReadTokens:k(P),cacheWriteTokens:k(N),outputTokens:k(h),reasoningTokens:k(y),routes:O||v?[{model:O||"",provider:v||""}]:[]}}})}return At({nodes:{values:()=>f}},12)},[i]);r.default.useEffect(()=>{!t&&!s&&!n||Lt({sessionId:e,pressure:c,breakdown:m,tokenUsage:u,sessionStats:o,turnTelemetry:l})},[t,s,n,e,c,m,u,o,l])}function Ks(e,t,s,n,a){let{dayKey:c,monthKey:m}=Ne();if(e==="session")return{uncached:t.uncached,cacheRead:t.cacheRead,cacheWrite:t.cacheWrite,output:t.output,totalTokens:t.totalTokens,costCny:t.costCny,models:n};let u=e==="today"?s.days?.[c]:s.months?.[m];if(!u)return{uncached:0,cacheRead:0,cacheWrite:0,output:0,totalTokens:0,costCny:0,models:[]};let o=u.uncached+u.cacheRead+u.cacheWrite+u.output,i=Object.entries(u.models||{}).map(([l,k])=>{let f=(k.uncached||0)+(k.cacheRead||0)+(k.cacheWrite||0)+(k.output||0),w=(k.uncached||0)+(k.cacheRead||0)+(k.cacheWrite||0);return{key:l,model:l.includes("/")?l.split("/").slice(1).join("/"):l,turns:k.turns||0,totalTokens:f,sharePct:o>0?f/o*100:0,hitPct:w>0?(k.cacheRead||0)/w*100:null}});return i.sort((l,k)=>k.totalTokens-l.totalTokens),{uncached:u.uncached||0,cacheRead:u.cacheRead||0,cacheWrite:u.cacheWrite||0,output:u.output||0,totalTokens:o,costCny:u.costCny||0,models:i}}function _e({prefs:e,sessionId:t,compact:s=!1}){let[n,a,c,m]=oe(e.store,C=>[C.quotaBudget,C.quotaCurrency,C.quotaCycle,C.telemetryContextMode]),u={quotaBudget:n,quotaCurrency:a,quotaCycle:c,telemetryContextMode:m},o=Fe(t),i=o.sessionRunning,[l,k]=r.default.useState("session"),[f,w]=r.default.useState(!1),[E,M]=r.default.useState(!1),[g,b]=r.default.useState(""),[P,N]=r.default.useState(-1),[h,y]=r.default.useState(String(u.quotaBudget??50)),[O,v]=r.default.useState(()=>({enabled:!!o.customPricing?.enabled,inputPerM:String(o.customPricing?.inputPerM??2),cacheReadPerM:String(o.customPricing?.cacheReadPerM??.2),cacheWritePerM:String(o.customPricing?.cacheWritePerM??2),outputPerM:String(o.customPricing?.outputPerM??8)}));r.default.useEffect(()=>{y(String(u.quotaBudget??50))},[u.quotaBudget]);let d=r.default.useMemo(()=>xe(o.pressure,o.breakdown),[o.pressure,o.breakdown]),T=o.turnTelemetry?.activeModel||"",p=r.default.useMemo(()=>Ce(o.tokenUsage,o.turnTelemetry?.lastTurn,T,o.customPricing),[o.tokenUsage,o.turnTelemetry?.lastTurn,T,o.customPricing]),A=Te(o.ledger,c),x=r.default.useMemo(()=>Se({accountBalance:o.account,budgetLimit:u.quotaBudget,currency:u.quotaCurrency||"CNY",cycle:u.quotaCycle||"monthly",consumedCny:A}),[o.account,u.quotaBudget,u.quotaCurrency,u.quotaCycle,A]),D=r.default.useMemo(()=>Ks(l,p,o.ledger,o.turnTelemetry?.models||[],o.customPricing),[l,p,o.ledger,o.turnTelemetry?.models,o.customPricing]),j=x.currency||u.quotaCurrency||"CNY",$=u.telemetryContextMode==="sync",z=d.known?($?d.syncPct:d.usedPct).toFixed(1):"--.-",ee=o.turnTelemetry?.turns||[],Me=ee.reduce((C,W)=>Math.max(C,W.totalTokens||0),1),de=P>=0&&ee[P]?ee[P]:ee[ee.length-1]||null,_=o.sessionStats,be=_&&_.decodeMs>0&&_.decodeTokens>0?(_.decodeTokens/(_.decodeMs/1e3)).toFixed(1):null,Ee=_&&_.ttftSteps>0?Nt(_.ttftMs/_.ttftSteps):null,I=()=>{let C=Number(h);Number.isFinite(C)&&C>=0&&e.set("quotaBudget",Math.min(1e5,Math.round(C*100)/100))},F=C=>{v(C),It({enabled:!!C.enabled,inputPerM:Math.max(0,Number(C.inputPerM)||0),cacheReadPerM:Math.max(0,Number(C.cacheReadPerM)||0),cacheWritePerM:Math.max(0,Number(C.cacheWritePerM)||0),outputPerM:Math.max(0,Number(C.outputPerM)||0)})},G=()=>{let C=Dt(u,t);try{let W=new Blob([C],{type:"application/json;charset=utf-8"}),ue=URL.createObjectURL(W),he=document.createElement("a");he.href=ue,he.download=`nerv-telemetry-${Ne().dayKey}.json`,document.body.appendChild(he),he.click(),he.remove(),setTimeout(()=>URL.revokeObjectURL(ue),1500),b("\u5DF2\u5BFC\u51FA")}catch{navigator.clipboard?.writeText?.(C).catch(()=>{}),b("\u5DF2\u590D\u5236")}setTimeout(()=>b(""),1800)},pe=()=>{if(!E){M(!0),setTimeout(()=>M(!1),3200);return}Ft(),M(!1)},Pe=d.known?Math.min(10,Math.max(d.used>0?1:0,Math.round(d.usedPct/10))):0;return r.default.createElement("div",{className:`evsk-cockpit${s?" is-compact":""}`},r.default.createElement("div",{className:"evsk-cp-head"},r.default.createElement("div",{className:"evsk-cp-head-l"},r.default.createElement("span",{className:"evsk-cp-secret"},"\u6A5F\u5BC6"),r.default.createElement("span",{className:"evsk-cp-title"},"NERV \u4F5C\u6218\u8D44\u6E90\u9065\u6D4B"),i?r.default.createElement("span",{className:"evsk-cp-live-run"},"\u5185\u90E8\u96FB\u6E90\u7A3C\u50CD"):null),r.default.createElement("div",{className:"evsk-cp-head-r"},r.default.createElement("span",{className:`evsk-cp-src is-${x.source}`},r.default.createElement("i",null),x.sourceTag),o.account?.signedIn?r.default.createElement("button",{type:"button",className:`evsk-cp-icon-btn${o.account.refreshing?" is-spin":""}`,title:"\u7ACB\u5373\u5237\u65B0 DeepSeek \u8D26\u6237\u5B9E\u65F6\u4F59\u989D",onClick:()=>We()},"\u21BB"):null)),r.default.createElement("section",{className:`evsk-cp-card is-ctx-${d.level}`},r.default.createElement("div",{className:"evsk-cp-row-head"},r.default.createElement("div",{className:"evsk-cp-sec-label"},r.default.createElement("span",{className:"evsk-cp-diamonds","aria-hidden":"true"},[1,2,3].map(C=>r.default.createElement("i",{key:C,className:d.litCores>=C?"is-lit":void 0}))),r.default.createElement("span",null,"\u4E0A\u4E0B\u6587\u5360\u7528 \xB7 MAGI")),r.default.createElement("div",{className:"evsk-cp-ctx-right"},r.default.createElement("button",{type:"button",className:"evsk-cp-mode-chip",title:"\u70B9\u51FB\u5207\u6362\u300C\u5360\u7528\u7387 CTX%\u300D\u4E0E\u300C\u4F59\u91CF\u540C\u6B65\u7387 SYNC%\u300D\u663E\u793A",onClick:()=>e.set("telemetryContextMode",$?"used":"sync")},$?"SYNC":"CTX"),r.default.createElement("span",{className:"evsk-cp-dseg"},z,r.default.createElement("small",null,"%")))),r.default.createElement("div",{className:"evsk-cp-subrow"},r.default.createElement("span",{className:"evsk-cp-mono",title:d.known?`\u7CBE\u786E\u503C\uFF1A${d.used.toLocaleString()} / ${d.windowTokens.toLocaleString()} tokens`:"\u7B49\u5F85\u672C\u4F1A\u8BDD\u9996\u6B21\u6A21\u578B\u54CD\u5E94\u4E0A\u62A5\u4E0A\u4E0B\u6587\u7A97\u53E3"},d.known?`\u5DF2\u7528 ${K(d.used)} / \u4E0A\u9650 ${K(d.windowTokens)} tok`:"\u63A5\u7D9A\u5F85\u6A5F \xB7 \u7B49\u5F85\u4F1A\u8BDD\u4E0A\u4E0B\u6587\u4E0A\u62A5"),r.default.createElement("span",{className:`evsk-cp-badge is-${d.level}`},d.level==="critical"?"\u30B7\u30F3\u30AF\u30ED\u7387\u4F4E\u4E0B":d.level==="warn"?"\u7CBE\u795E\u6C5A\u67D3 CAUTION":d.level==="ok"?"3/3 \u53EF\u6C7A":"STANDBY")),r.default.createElement("div",{className:`evsk-cp-cells10 is-lvl-${d.level}`,"aria-hidden":"true"},Array.from({length:10},(C,W)=>{let ue=W<Pe;return r.default.createElement("i",{key:W,className:ue?"is-on":void 0})})),d.segments?r.default.createElement("div",{className:"evsk-cp-bd"},r.default.createElement("div",{className:"evsk-cp-bd-bar"},r.default.createElement("span",{className:"is-sys",style:{width:`${Math.max(1,d.segments.systemPct)}%`}}),r.default.createElement("span",{className:"is-tool",style:{width:`${Math.max(1,d.segments.toolsPct)}%`}}),r.default.createElement("span",{className:"is-msg",style:{width:`${Math.max(1,d.segments.messagePct)}%`}})),r.default.createElement("div",{className:"evsk-cp-bd-legend"},r.default.createElement("span",null,r.default.createElement("i",{className:"is-sys"}),"\u7CFB\u7EDF ~",K(d.segments.systemTokens)),r.default.createElement("span",null,r.default.createElement("i",{className:"is-tool"}),"\u5DE5\u5177 ~",K(d.segments.toolsTokens)),r.default.createElement("span",null,r.default.createElement("i",{className:"is-msg"}),"\u5BF9\u8BDD ~",K(d.segments.messageTokens)))):null,d.suggestCompact?r.default.createElement("div",{className:`evsk-cp-tip is-${d.level}`},d.level==="critical"?r.default.createElement(r.default.Fragment,null,"\u26A0 \u4E0A\u4E0B\u6587\u5360\u7528\u5DF2\u8D85 90%\uFF08\u540C\u6B65\u7387\u4E34\u754C\uFF09\uFF0C\u8BF7\u7ACB\u5373\u6267\u884C ",r.default.createElement("code",null,"/compact")," \u538B\u7F29\u4EE5\u907F\u514D\u622A\u65AD"):r.default.createElement(r.default.Fragment,null,"\u26A0 \u4E0A\u4E0B\u6587\u5360\u7528\u5DF2\u8D85 75%\uFF0C\u5EFA\u8BAE\u4F7F\u7528 ",r.default.createElement("code",null,"/compact")," \u538B\u7F29\u4EE5\u7EF4\u6301\u54CD\u5E94\u901F\u5EA6\u4E0E\u7F13\u5B58\u547D\u4E2D\u7387")):null),r.default.createElement("section",{className:`evsk-cp-card is-hit-${p.level}`},r.default.createElement("div",{className:"evsk-cp-row-head"},r.default.createElement("span",{className:"evsk-cp-sec-label"},"\u7F13\u5B58\u547D\u4E2D\u7387 \xB7 LCL \u5FAA\u73AF"),r.default.createElement("div",{className:"evsk-cp-hit-nums"},r.default.createElement("span",{className:"evsk-cp-hit-sub"},"\u672C\u8F6E ",r.default.createElement("b",null,p.lastTurnHitPct===null?"--":`${p.lastTurnHitPct.toFixed(0)}%`)),r.default.createElement("span",{className:`evsk-cp-dseg is-hit-${p.level}`},p.sessionHitPct===null?"--.-":p.sessionHitPct.toFixed(1),r.default.createElement("small",null,"%")))),r.default.createElement("div",{className:"evsk-cp-hit-bar","aria-hidden":"true"},r.default.createElement("span",{className:"is-read",style:{width:`${p.readSharePct}%`}}),r.default.createElement("span",{className:"is-write",style:{width:`${p.writeSharePct}%`}}),r.default.createElement("span",{className:"is-miss",style:{width:`${p.uncachedSharePct}%`}})),r.default.createElement("div",{className:"evsk-cp-kpi3"},r.default.createElement("div",{title:`Cache Read\uFF1A${p.cacheRead.toLocaleString()} tokens`},r.default.createElement("small",null,"\u547D\u4E2D\u590D\u7528 Read"),r.default.createElement("b",{className:"is-green"},K(p.cacheRead))),r.default.createElement("div",{title:`Cache Write\uFF1A${p.cacheWrite.toLocaleString()} tokens`},r.default.createElement("small",null,"\u65B0\u5199\u5165 Write"),r.default.createElement("b",{className:"is-amber"},K(p.cacheWrite))),r.default.createElement("div",{title:`Uncached Input\uFF1A${p.uncached.toLocaleString()} tokens`},r.default.createElement("small",null,"\u672A\u547D\u4E2D Uncached"),r.default.createElement("b",null,K(p.uncached)))),p.savedTokens>0?r.default.createElement("div",{className:"evsk-cp-save-line"},r.default.createElement("span",null,"\u7F13\u5B58\u7B49\u6548\u8282\u7701 ",r.default.createElement("b",null,K(p.savedTokens))," Input tok"),r.default.createElement("span",{className:"is-green"},"\u7EA6\u7701 ",ne(Ie(p.savedCny,j),j))):null),r.default.createElement("section",{className:`evsk-cp-card is-quota-${x.level}`},r.default.createElement("div",{className:"evsk-cp-row-head"},r.default.createElement("span",{className:"evsk-cp-sec-label"},x.source==="live"?"\u8D26\u6237\u5269\u4F59\u989D\u5EA6 \xB7 \u6D3B\u52A8\u9650\u754C":"\u9884\u7B97\u5269\u4F59\u989D\u5EA6 \xB7 \u6D3B\u52A8\u9650\u754C"),r.default.createElement("span",{className:"evsk-cp-countdown"},x.countdown)),x.configured?r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"evsk-cp-quota-hero"},r.default.createElement("div",{className:"evsk-cp-quota-main"},r.default.createElement("span",{className:"evsk-cp-dseg evsk-cp-quota-pct"},x.remainPct===null?"--":x.remainPct.toFixed(1),r.default.createElement("small",null,"%")),r.default.createElement("div",{className:"evsk-cp-quota-meta"},r.default.createElement("b",null,"\u5269\u4F59 ",ne(x.remainingAmount,j),x.capAmount?` / ${ne(x.capAmount,j)}`:""),r.default.createElement("small",null,x.source==="live"&&x.bonusWalletAmount>0?`\u4E3B\u94B1\u5305 ${ne(x.mainWalletAmount,j)} \xB7 \u8D60\u91D1 ${ne(x.bonusWalletAmount,j)}`:x.source==="live"?"DeepSeek \u5B98\u65B9\u5B9E\u65F6\u8D26\u6237\u4F59\u989D":`${u.quotaCycle==="daily"?"\u4ECA\u65E5":"\u672C\u6708"}\u5DF2\u8017 ${ne(x.consumedAmount,j)}`))),x.level==="critical"?r.default.createElement("span",{className:"evsk-cp-badge is-critical"},"LIMIT CRITICAL"):x.level==="warn"?r.default.createElement("span",{className:"evsk-cp-badge is-warn"},"LOW QUOTA"):null),r.default.createElement("div",{className:"evsk-cp-bat10","aria-hidden":"true"},Array.from({length:10},(C,W)=>r.default.createElement("i",{key:W,className:W<x.litCells?`is-on is-${x.level}`:void 0})))):r.default.createElement("div",{className:"evsk-cp-unconf"},r.default.createElement("span",null,"\u672A\u68C0\u6D4B\u5230\u5B98\u65B9\u8D26\u6237\u4F59\u989D\uFF0C\u4E14\u672A\u8BBE\u7F6E\u672C\u5730\u9884\u7B97\u4E0A\u9650\uFF08\u5DF2\u8BDA\u5B9E\u9690\u85CF\u4F59\u91CF\u767E\u5206\u6BD4\uFF09"),r.default.createElement("button",{type:"button",className:"evsk-cp-link-btn",onClick:()=>w(!0)},"\u7ACB\u5373\u8BBE\u5B9A\u9884\u7B97 \u2192")),x.source==="live"&&(o.account.usageUrl||o.account.topUpUrl)?r.default.createElement("div",{className:"evsk-cp-ext-links"},o.account.usageUrl?r.default.createElement("a",{href:o.account.usageUrl,target:"_blank",rel:"noreferrer"},"\u5B98\u65B9\u7528\u91CF\u8D26\u5355 \u2197"):null,o.account.topUpUrl?r.default.createElement("a",{href:o.account.topUpUrl,target:"_blank",rel:"noreferrer",className:"is-accent"},"\u5145\u503C\u989D\u5EA6 \u2197"):null):null,r.default.createElement("div",{className:"evsk-cp-divider"}),r.default.createElement("div",{className:"evsk-cp-scope-bar"},r.default.createElement("div",{className:"evsk-cp-seg"},[["session","\u672C\u4F1A\u8BDD"],["today","\u4ECA\u65E5"],["month","\u672C\u6708"]].map(([C,W])=>r.default.createElement("button",{key:C,type:"button",className:l===C?"is-on":void 0,onClick:()=>k(C)},W))),r.default.createElement("span",{className:"evsk-cp-cost-tag",title:"\u6309\u5F53\u524D\u5355\u4EF7\u8868\u4F30\u7B97\u8D39\u7528"},"\u2248 ",ne(Ie(D.costCny,j),j))),r.default.createElement("div",{className:"evsk-cp-kpi4"},r.default.createElement("div",{title:`Uncached Input: ${D.uncached.toLocaleString()}`},r.default.createElement("small",null,"Input"),r.default.createElement("b",null,K(D.uncached))),r.default.createElement("div",{title:`Cache Read: ${D.cacheRead.toLocaleString()}`},r.default.createElement("small",null,"Read"),r.default.createElement("b",{className:"is-green"},K(D.cacheRead))),r.default.createElement("div",{title:`Cache Write: ${D.cacheWrite.toLocaleString()}`},r.default.createElement("small",null,"Write"),r.default.createElement("b",{className:"is-amber"},K(D.cacheWrite))),r.default.createElement("div",{title:`Output: ${D.output.toLocaleString()}`},r.default.createElement("small",null,"Output"),r.default.createElement("b",{className:"is-mark"},K(D.output)))),l==="session"&&_&&_.steps>0?r.default.createElement("div",{className:"evsk-cp-perf-strip"},r.default.createElement("span",null,_.turns," \u8F6E / ",_.steps," \u6B65"),Ee?r.default.createElement("span",null,"\u9996\u5B57 ",Ee):null,be?r.default.createElement("span",null,"\u541E\u5410 ",be," tok/s"):null):null,r.default.createElement("div",{className:"evsk-cp-foot-tools"},r.default.createElement("button",{type:"button",className:`evsk-cp-link-btn${f?" is-active":""}`,onClick:()=>w(C=>!C)},"\u2699 \u9884\u7B97\u4E0E\u5355\u4EF7"),r.default.createElement("div",{className:"evsk-cp-foot-right"},r.default.createElement("button",{type:"button",className:"evsk-cp-link-btn",onClick:G},g||"\u5BFC\u51FA JSON"),r.default.createElement("button",{type:"button",className:`evsk-cp-link-btn${E?" is-danger":""}`,onClick:pe},E?"\u786E\u8BA4\u6E05\u96F6?":"\u6E05\u96F6\u7D2F\u8BA1"))),f?r.default.createElement("div",{className:"evsk-cp-drawer"},r.default.createElement("div",{className:"evsk-cp-drawer-row"},r.default.createElement("span",null,"\u5E01\u79CD\u4E0E\u5468\u671F"),r.default.createElement("div",{className:"evsk-cp-seg-pair"},r.default.createElement("div",{className:"evsk-cp-seg"},["CNY","USD"].map(C=>r.default.createElement("button",{key:C,type:"button",className:u.quotaCurrency===C?"is-on":void 0,onClick:()=>e.set("quotaCurrency",C)},C==="CNY"?"\xA5 CNY":"$ USD"))),r.default.createElement("span",{className:"evsk-cp-seg-div","aria-hidden":"true"}),r.default.createElement("div",{className:"evsk-cp-seg"},[["monthly","\u6708\u5EA6"],["daily","\u6BCF\u65E5"]].map(([C,W])=>r.default.createElement("button",{key:C,type:"button",className:u.quotaCycle===C?"is-on":void 0,onClick:()=>e.set("quotaCycle",C)},W))))),r.default.createElement("div",{className:"evsk-cp-drawer-row"},r.default.createElement("span",null,"\u9884\u7B97\u4E0A\u9650 (",u.quotaCurrency==="USD"?"$":"\xA5",")"),r.default.createElement("div",{className:"evsk-cp-input-grp"},r.default.createElement("input",{type:"number",min:"0",max:"100000",step:"5",value:h,onChange:C=>y(C.target.value),onBlur:I,onKeyDown:C=>{C.key==="Enter"&&I()}}),r.default.createElement("button",{type:"button",onClick:I},"\u5E94\u7528"))),r.default.createElement("div",{className:"evsk-cp-drawer-row"},r.default.createElement("span",null,"\u81EA\u5B9A\u4E49\u5355\u4EF7\u8986\u76D6 (\xA5/1M)"),r.default.createElement("button",{type:"button",className:`evsk-cp-mini-tog${O.enabled?" is-on":""}`,onClick:()=>F({...O,enabled:!O.enabled})},O.enabled?"\u5DF2\u542F\u7528":"\u6309\u6A21\u578B\u9ED8\u8BA4")),O.enabled?r.default.createElement(r.default.Fragment,null,r.default.createElement("div",{className:"evsk-cp-price-grid"},[["inputPerM","\u8F93\u5165"],["cacheReadPerM","\u547D\u4E2D\u8BFB"],["cacheWritePerM","\u7F13\u5B58\u5199"],["outputPerM","\u8F93\u51FA"]].map(([C,W])=>r.default.createElement("label",{key:C},r.default.createElement("small",null,W),r.default.createElement("input",{type:"number",min:"0",step:"0.1",value:O[C],onChange:ue=>F({...O,[C]:ue.target.value})})))),r.default.createElement("div",{className:"evsk-cp-presets"},st.slice(0,4).map(C=>r.default.createElement("button",{key:C.id,type:"button",onClick:()=>F({enabled:!0,inputPerM:String(C.inputPerM),cacheReadPerM:String(C.cacheReadPerM),cacheWritePerM:String(C.cacheWritePerM),outputPerM:String(C.outputPerM)})},C.label.replace("DeepSeek ","DS-"))))):null):null),r.default.createElement("section",{className:"evsk-cp-card"},r.default.createElement("div",{className:"evsk-cp-row-head"},r.default.createElement("span",{className:"evsk-cp-sec-label"},"\u4F7F\u7528\u60C5\u51B5\u660E\u7EC6 \xB7 \u4F5C\u6218\u5C65\u5386"),r.default.createElement("span",{className:"evsk-cp-turn-peek"},de?`T#${de.turn} \xB7 ${K(de.totalTokens)}${de.hitPct!==null?` \xB7 \u547D\u4E2D ${de.hitPct.toFixed(0)}%`:""}`:"\u6682\u65E0\u56DE\u5408\u8BB0\u5F55")),ee.length>0?r.default.createElement("div",{className:"evsk-cp-spark",role:"img","aria-label":"\u8FD1\u671F\u56DE\u5408 Token \u6D88\u8017\u4E0E\u7F13\u5B58\u547D\u4E2D\u8D8B\u52BF"},ee.map((C,W)=>{let ue=Math.max(12,Math.round(C.totalTokens/Me*100)),he=C.totalTokens>0?(C.cacheReadTokens||0)/C.totalTokens*100:0,ut=C.totalTokens>0?C.outputTokens/C.totalTokens*100:0,vs=Math.max(0,100-he-ut),ks=W===(P>=0?P:ee.length-1);return r.default.createElement("button",{key:`${C.turn}-${W}`,type:"button",className:`evsk-cp-bar-col${ks?" is-active":""}`,onMouseEnter:()=>N(W),onFocus:()=>N(W),onMouseLeave:()=>N(-1),title:`\u7B2C ${C.turn} \u8F6E \xB7 ${C.model||"\u672A\u77E5\u6A21\u578B"} \xB7 \u603B\u8BA1 ${C.totalTokens.toLocaleString()} tok${C.hitPct!==null?` \xB7 \u7F13\u5B58\u547D\u4E2D ${C.hitPct.toFixed(1)}%`:""}`},r.default.createElement("span",{className:"evsk-cp-bar-stack",style:{height:`${ue}%`}},r.default.createElement("i",{className:"is-out",style:{height:`${ut}%`}}),r.default.createElement("i",{className:"is-miss",style:{height:`${vs}%`}}),r.default.createElement("i",{className:"is-read",style:{height:`${he}%`}})))})):r.default.createElement("div",{className:"evsk-cp-empty"},"\u5B8C\u6210\u4E00\u8F6E\u5BF9\u8BDD\u540E\u81EA\u52A8\u7ED8\u5236\u8FD1 12 \u8F6E\u6D88\u8017\u6CE2\u52A8\u4E0E\u7F13\u5B58\u8D8B\u52BF"),D.models.length>0?r.default.createElement("div",{className:"evsk-cp-models"},D.models.slice(0,4).map(C=>r.default.createElement("div",{key:C.key,className:"evsk-cp-model-row"},r.default.createElement("div",{className:"evsk-cp-model-top"},r.default.createElement("span",{className:"evsk-cp-model-name",title:C.key},C.model),r.default.createElement("span",{className:"evsk-cp-model-stat"},C.turns,"\u8F6E \xB7 ",K(C.totalTokens),C.hitPct!==null?` \xB7 \u547D\u4E2D${C.hitPct.toFixed(0)}%`:"")),r.default.createElement("div",{className:"evsk-cp-model-bar"},r.default.createElement("span",{style:{width:`${Math.max(4,Math.min(100,C.sharePct))}%`}}))))):null))}function Zt(e,t={}){return function({t:n,sessionId:a,useSession:c,useProjection:m,useChat:u,useDocumentViewport:o}){let[i,l,k,f,w,E,M,g]=oe(e.store,F=>[F.skin,F.hudMagi,F.quotaCycle,F.quotaCurrency,F.quotaBudget,F.telemetryContextMode,F.telemetryShowCache,F.telemetryShowQuota]),b=Fe(a),P=typeof o=="function"?o():null,N=P?.width??window.innerWidth,h=P?.height??window.innerHeight;Ye({sessionId:a,useSession:c,useProjection:m,useChat:u});let[y,O]=H.default.useState(!1),[v,d]=H.default.useState({right:16,top:52,maxH:480}),T=H.default.useRef(null),p=H.default.useRef(null);H.default.useLayoutEffect(()=>{if(!(i==="off"||!l))return t.register?.(a,T.current,{openTelemetry:()=>O(!0)})},[a,i,l]);let A=H.default.useCallback(()=>{let F=T.current?.getBoundingClientRect();if(!F)return;let pe=Math.max(12,Math.min(N-388-12,N-F.right)),Pe=Math.max(40,Math.min(h-160,F.bottom+8)),C=Math.max(200,h-Pe-12);d({right:pe,top:Pe,maxH:C})},[N,h]);if(H.default.useEffect(()=>{if(!y)return;A();let F=pe=>{p.current?.contains(pe.target)||T.current?.contains(pe.target)||O(!1)},G=pe=>{pe.key==="Escape"&&O(!1)};return window.addEventListener("mousedown",F,!0),window.addEventListener("keydown",G,!0),()=>{window.removeEventListener("mousedown",F,!0),window.removeEventListener("keydown",G,!0)}},[y,A]),i==="off"||!l)return null;let x=xe(b.pressure,b.breakdown),D=Ce(b.tokenUsage,b.turnTelemetry?.lastTurn,b.turnTelemetry?.activeModel||"",b.customPricing),j=Te(b.ledger,k),$=Se({accountBalance:b.account,budgetLimit:w,currency:f||"CNY",cycle:k||"monthly",consumedCny:j}),z=E==="sync",ee=x.known?(z?x.syncPct:x.usedPct).toFixed(1):"--.-",Me=x.level==="critical"?n?n("magi.critical"):"\u30B7\u30F3\u30AF\u30ED\u7387\u4F4E\u4E0B":x.level==="warn"?n?n("magi.warn"):"\u7CBE\u795E\u6C5A\u67D3 CAUTION":x.level==="ok"?n?n("magi.ok"):"MAGI 3/3 \u53EF\u6C7A":n?n("magi.standby"):"\u63A5\u7D9A\u5F85\u6A5F",de=x.known?`${Me} \xB7 ${x.used.toLocaleString()} / ${x.windowTokens.toLocaleString()} tokens\uFF08\u70B9\u51FB\u5C55\u5F00 NERV \u4F5C\u6218\u8D44\u6E90\u9065\u6D4B\u9762\u677F\uFF09`:"\u70B9\u51FB\u5C55\u5F00 NERV \u4F5C\u6218\u8D44\u6E90\u9065\u6D4B\u9762\u677F\uFF08\u4E0A\u4E0B\u6587 / \u7F13\u5B58\u547D\u4E2D / \u989D\u5EA6\u660E\u7EC6\uFF09",_=[{id:"M",name:"MELCHIOR-1",on:x.litCores>=1},{id:"B",name:"BALTHASAR-2",on:x.litCores>=2},{id:"C",name:"CASPER-3",on:x.litCores>=3}],be=M&&D.sessionHitPct!==null,Ee=g&&$.configured,I=$.source==="live"?ne($.remainingAmount,$.currency):`\u4F59${Math.round($.remainPct)}%`;return H.default.createElement(H.default.Fragment,null,H.default.createElement("button",{ref:T,type:"button",className:`evsk-magi-pill is-${x.level}${y?" is-open":""}`,"aria-haspopup":"dialog","aria-expanded":y,title:de,onClick:()=>O(F=>!F)},H.default.createElement("span",{className:"evsk-magi-diamonds","aria-hidden":"true"},_.map(F=>H.default.createElement("i",{key:F.id,className:F.on?"is-lit":void 0,title:F.name}))),H.default.createElement("span",{className:"evsk-magi-tag"},z?"SYNC":"MAGI"),H.default.createElement("span",{className:"evsk-magi-val"},ee,H.default.createElement("small",null,"%")),x.level==="warn"||x.level==="critical"?H.default.createElement("span",{className:"evsk-magi-alert"},x.level==="critical"?"\u4F4E\u4E0B":"\u6C5A\u67D3"):null,be?H.default.createElement(H.default.Fragment,null,H.default.createElement("span",{className:"evsk-magi-sep","aria-hidden":"true"}),H.default.createElement("span",{className:`evsk-magi-cache is-hit-${D.level}`},"HIT ",H.default.createElement("b",null,Math.round(D.sessionHitPct),"%"))):null,Ee?H.default.createElement(H.default.Fragment,null,H.default.createElement("span",{className:"evsk-magi-sep","aria-hidden":"true"}),H.default.createElement("span",{className:`evsk-magi-quota is-q-${$.level}`},I)):null,H.default.createElement("span",{className:"evsk-magi-caret","aria-hidden":"true"},"\u25BE")),y?(0,Xt.createPortal)(H.default.createElement("div",{ref:p,className:"evsk-telemetry-pop",style:{right:`${v.right}px`,top:`${v.top}px`,maxHeight:`${v.maxH}px`},role:"dialog","aria-label":"NERV \u4F5C\u6218\u8D44\u6E90\u9065\u6D4B\u9762\u677F"},H.default.createElement(_e,{key:a,sessionId:a,prefs:e})),document.body):null)}}var te=ae(require("react"),1);function Rt(e){return function({t:s,sessionId:n,useSession:a,useChat:c}){let m=V(e.store,h=>h.skin),u=V(e.store,h=>h.hudBattery),o=a?a(h=>h?.running===!0):!1,i=c?c(Qt):void 0,[l,k]=te.default.useState(()=>Date.now()),f=te.default.useRef(null),w=m!=="off"&&u;if(te.default.useEffect(()=>{if(!o){f.current=null;return}if((!f.current||f.current.sessionId!==n)&&(f.current={sessionId:n,time:Date.now()}),!w)return;k(Date.now());let h=setInterval(()=>k(Date.now()),60);return()=>clearInterval(h)},[n,o,w]),!w)return null;let E=f.current,M=i??(E?.sessionId===n?E?.time:void 0),g=o&&M?Math.max(0,l-M):0,b=Kt(g),P=o?Jt(b.totalSec,300,8):{lit:8,level:"external"},N=o?`${s?s("battery.internal"):"\u5185\u90E8\u96FB\u6E90 \xB7 \u6D3B\u52D5\u9650\u754C"} (${b.main}:${b.cs})`:s?s("battery.external"):"EXTERNAL \xB7 UMBILICAL";return te.default.createElement("div",{className:`evsk-battery is-${o?`internal is-${P.level}`:"external"}`,role:"status",title:N,"aria-label":N},te.default.createElement("span",{className:"evsk-battery-mode"},te.default.createElement("span",{className:"evsk-battery-mode-full"},o?"\u5185\u90E8\u96FB\u6E90":"EXTERNAL"),te.default.createElement("span",{className:"evsk-battery-mode-short","aria-hidden":"true"},o?"\u5185\u90E8":"EXT")),te.default.createElement("span",{className:"evsk-battery-cells","aria-hidden":"true"},Array.from({length:8},(h,y)=>te.default.createElement("i",{key:y,className:y<P.lit?"is-on":void 0}))),o?te.default.createElement("span",{className:"evsk-battery-clock"},b.main,te.default.createElement("small",null,":",b.cs)):te.default.createElement("span",{className:"evsk-battery-umb"},"UMBILICAL"))}}var ce=ae(require("react"),1);var Js=/^(max|maximum|xhigh|ultra)$/i,Qs={getSnapshot:()=>null,subscribe:()=>()=>{}};function Xs(e,t){for(let s of e?.groups??[]){if(s.id!==t.provider)continue;let n=s.models?.find(a=>a.id===t.model);if(n)return n}}function Zs(e){let t=e?.current;if(!t)return null;let s=Xs(e,t)?.reasoning;if(!s||!Array.isArray(s.efforts)||s.efforts.length===0)return null;let n=[];s.defaultEffort===void 0&&n.push({effort:void 0,name:"AUTO",auto:!0,rate:null,berserk:!1});for(let l of s.efforts)n.push({effort:l.id,name:l.name??l.id,auto:!1,rate:0,berserk:!1});let a=n.filter(l=>!l.auto),c=a[a.length-1],m=a.length>=2&&Js.test(String(c.effort)),u=m?a.slice(0,-1):a;u.forEach((l,k)=>{l.rate=Math.round((k+1)/Math.max(1,u.length)*1e3)/10}),m&&(c.rate=400,c.berserk=!0);let o=t.reasoningEffort??s.defaultEffort,i=Math.max(0,n.findIndex(l=>l.effort===o));return{provider:t.provider,model:t.model,stops:n,index:i,active:n[i],busy:e.status==="selecting"}}function es(e){return s=>ce.default.createElement(t,{key:s.sessionId,...s});function t({sessionId:s,available:n,directory:a,load:c,select:m}){let u=V(e.store,h=>h.skin),o=V(e.store,h=>h.hudBerserk),i=V(e.store,h=>h.manualBerserk),[l,k]=ce.default.useState(""),f=a??Qs,w=ce.default.useSyncExternalStore(f.subscribe,f.getSnapshot,f.getSnapshot);ce.default.useEffect(()=>{n&&typeof c=="function"&&c()},[n,c]);let E=n?Zs(w):null,M=!!E?.active?.berserk;if(ce.default.useEffect(()=>je(s,"effort"),[s]),ce.default.useEffect(()=>{Ae(s,{effortBerserk:o?M:!1,effortRate:E?.active?.rate??null,effortLabel:E?.active?.name??""})},[s,o,M,E?.active?.rate,E?.active?.name]),ce.default.useEffect(()=>{k("")},[E?.active?.effort,i,w?.status]),u==="off"||!o||!E)return null;let g=E.active,b=!!(g.berserk||i),P=h=>{try{let y=m({provider:E.provider,model:E.model,reasoningEffort:h.effort});y&&typeof y.then=="function"&&y.then(O=>{O&&O.ok===!1&&k(O.error?.message||"\u9009\u62E9\u5931\u8D25")}).catch(O=>k(String(O&&O.message||O)))}catch(y){k(String(y&&y.message||y))}},N=()=>{if(E.busy||typeof m!="function")return;if(i){e.set("manualBerserk",!1);return}let h=E.stops[(E.index+1)%E.stops.length];!h||h.effort===g.effort||P(h)};return ce.default.createElement("button",{type:"button",className:`evsk-effort-badge${b?" is-berserk":g.rate>=100?" is-full":""}${l?" is-error":""}`,disabled:E.busy,onClick:N,title:l?`\u5207\u6362\u5931\u8D25\uFF1A${l}`:i?"\u624B\u52A8 400% \u66B4\u8D70\u4E2D\uFF08\u70B9\u51FB\u53D6\u6D88\uFF0C\u56DE\u5230\u601D\u8003\u540C\u6B65\u7387\u6863\u4F4D\uFF09":`\u601D\u8003\u540C\u6B65\u7387 \xB7 ${g.name}\uFF08\u70B9\u51FB\u5FAA\u73AF\u5207\u6362\u63A8\u7406\u6863\u4F4D\uFF1B\u6700\u9AD8\u6863\u89E6\u53D1 400% \u66B4\u8D70\uFF09`},ce.default.createElement("span",{className:"evsk-effort-tag"},l?"ERR":b?"\u66B4\u8D70":"SYNC"),ce.default.createElement("span",{className:"evsk-effort-num"},l?"--":b?"400%":g.auto?"AUTO":`${g.rate.toFixed(0)}%`))}}var S=ae(require("react"),1),pt=require("react-dom");var le=ae(require("react"),1),Rs=Object.freeze({lineartOpacity:".evsk-lineart",blueprintOpacity:".evsk-blueprint",scanlineOpacity:".evsk-scan"}),ot=Object.freeze({lineartOpacity:"--evsk-lineart-op",blueprintOpacity:"--evsk-blueprint-op",scanlineOpacity:"--evsk-scanline-op"});function en(e){let t=Rs[e];return!t||typeof document>"u"?null:document.querySelector(t)}function ze({prefs:e,fieldKey:t,storeValue:s,min:n,max:a,label:c,suffix:m="%",disabled:u,className:o,active:i=!0}){let[l,k]=le.default.useState(s),f=le.default.useRef(null),w=le.default.useRef(s),E=le.default.useRef(0);le.default.useEffect(()=>{if(f.current){f.current.active=i,i||f.current.el?.style.removeProperty(ot[t]);return}s!==w.current&&(w.current=s,k(s))},[s,i,t]),le.default.useEffect(()=>()=>f.current?.cleanup(),[t]);let M=()=>{E.current||(E.current=requestAnimationFrame(()=>{E.current=0;let N=f.current;N?.active&&N.el?.style.setProperty(ot[t],String(w.current/100))}))},g=N=>{let h=Math.min(a,Math.max(n,Number(N.target.value)||0));w.current=h,k(h),f.current?M():(e.set(t,h),e.flush())},b=()=>{f.current&&(e.set(t,w.current),f.current?.cleanup(),e.flush())},P=()=>{if(f.current)return;let N=en(t),h=N?.style.transition,y=()=>{window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b),E.current&&cancelAnimationFrame(E.current),E.current=0,N&&(N.style.removeProperty(ot[t]),N.style.removeProperty("opacity"),N.style.transition=h),f.current=null};f.current={el:N,active:i,cleanup:y},N&&(N.style.transition="none"),window.addEventListener("pointerup",b,{once:!0}),window.addEventListener("pointercancel",b,{once:!0})};return le.default.createElement("label",{className:o},le.default.createElement("span",null,c," ",le.default.createElement("b",null,l,m)),le.default.createElement("input",{type:"range",min:n,max:a,disabled:u,value:l,onChange:g,onPointerDown:P,onPointerUp:b,onPointerCancel:b,onKeyDown:P,onKeyUp:b,onBlur:b}))}var ct="unit02-update-v2",Ge=360*60*1e3,tn=300*1e3,sn="https://registry.npmjs.org/dsh-eva-skins/latest",nn="https://api.github.com/repos/Iris-change/dsh-eva-skins/releases/latest",ts="https://github.com/Iris-change/dsh-eva-skins/releases";function De(e){return typeof e!="string"||!/^\d+\.\d+\.\d+$/.test(e)?null:e.split(".").every(t=>Number.isSafeInteger(+t)&&String(+t)===t)?e:null}function ss(e,t){if(!e||!t)return!!e;let s=t.split(".").map(Number);for(let[n,a]of e.split(".").map(Number).entries())if(a!==s[n])return a>s[n];return!1}function ns({self:e,npm:t,github:s,at:n}){if(!t&&!s)return null;let a=ss(s,t),c=a?s:t,m=ss(c,e);return{self:e,latest:c,hasUpdate:m,at:n,releaseUrl:s===c?`${ts}/tag/v${s}`:ts,command:m&&!a?`dsh plugin --profile desktop add dsh-eva-skins@${t}`:null}}async function it(e){try{let t=await fetch(e,{cache:"no-store",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(5e3)});return t.ok?await t.json():null}catch{return null}}var lt;function an(e){let t;try{t=lt??JSON.parse(localStorage.getItem(ct))}catch{return null}if(t?.self!==e)return null;let{npm:s,github:n,at:a,githubAt:c}=t,m=Date.now();return!Number.isFinite(a)||a>m||m-a>=Ge||s!==null&&!De(s)||n!==null&&(!De(n)||!Number.isFinite(c)||c>a||m-c>=Ge)?null:t}async function rn(e){let t=De((await it("/eva-skins-version"))?.version);if(!t||t==="0.0.0")return null;let s=an(t);if(!e.force&&s){let l=s.npm&&s.github&&!s.partial;if(Date.now()-s.at<(l?Ge:tn))return ns(s)}let[n,a]=await Promise.all([it(sn),it(nn)]),c=De(n?.version),m=a?.tag_name,u=typeof m=="string"&&m.startsWith("v")&&!a.draft&&!a.prerelease?De(m.slice(1)):null,o=Date.now(),i={self:t,npm:c,github:u,at:o,githubAt:u?o:null,partial:!c||!u};!u&&s?.github&&o-s.githubAt<Ge&&(i.github=s.github,i.githubAt=s.githubAt);try{localStorage.setItem(ct,JSON.stringify(i)),lt=null}catch{lt=i;try{localStorage.removeItem(ct)}catch{}}return ns(i)}var dt=ke({info:null}),ye;function Ke(e=!1){return ye?(ye.force||=e,ye.promise):(ye={force:e},ye.promise=rn(ye).then(t=>(dt.set({info:t}),t)).finally(()=>{ye=null}),ye.promise)}var on=se||"/eva-skins-assets";function cn({info:e,t}){let[s,n]=S.default.useState("idle"),a=m=>t?.(m)||Oe[m];return e.command?S.default.createElement(S.default.Fragment,null,S.default.createElement("button",{type:"button",className:"evsk-pod-update",onClick:async()=>{try{await navigator.clipboard.writeText(e.command),n("copied")}catch{n("manual")}},"aria-live":"polite"},"v",e.latest," \xB7 ",a(s==="copied"?"update.copied":"update.copy")),s==="manual"&&S.default.createElement("div",{className:"evsk-pod-manual",role:"status"},a("update.manual"),S.default.createElement("code",null,e.command)),S.default.createElement("a",{className:"evsk-pod-zip",href:e.releaseUrl,target:"_blank",rel:"noopener noreferrer"},a("update.zip"))):S.default.createElement("a",{className:"evsk-pod-update",href:e.releaseUrl,target:"_blank",rel:"noopener noreferrer"},"v",e.latest," \xB7 ",a("update.release"))}function ln({unit:e,onOpen:t}){let s=(n,a)=>S.default.createElement("button",{type:"button",className:`evsk-cmp-${n}`,"aria-label":`${a} ${e.unitLabel} \xB7 \u5207\u6362\u9A7E\u9A76\u5458`,title:`${e.pilotZh} \xB7 \u5207\u6362\u9A7E\u9A76\u5458`,onClick:t},S.default.createElement("span",null,"UNIT"),S.default.createElement("b",null,e.id));return S.default.createElement("div",{className:"evsk-cmp-frame"},s("armor","\u673A\u4F53"),S.default.createElement("div",{className:"evsk-cmp-rail","aria-hidden":"true"},S.default.createElement("b",null,"\u25C6 MAGI"),S.default.createElement("span",null,"INPUT STAGE 03")),s("stamp","\u94A2\u5370"))}function as(e,t={}){function s({prefs:n,isOff:a}){let[c,m,u,o,i,l,k,f,w,E,M,g,b,P,N,h]=oe(n.store,v=>[v.lineartOpacity,v.blueprintOpacity,v.scanlineOpacity,v.hudBlueprint,v.bootMode,v.lclOrangeRei,v.lclOrangeShinji,v.lclOrangeMari,v.hudBattery,v.hudMagi,v.telemetryShowCache,v.telemetryShowQuota,v.hudBerserk,v.autoConfirm,v.voice,v.sfx]),y={lineartOpacity:c,blueprintOpacity:m,scanlineOpacity:u,hudBlueprint:o,bootMode:i,lclOrangeRei:l,lclOrangeShinji:k,lclOrangeMari:f,hudBattery:w,hudMagi:E,telemetryShowCache:M,telemetryShowQuota:g,hudBerserk:b,autoConfirm:P,voice:N,sfx:h},O=!!(y.lclOrangeRei&&y.lclOrangeShinji&&y.lclOrangeMari);return S.default.createElement("div",{className:"evsk-pod-body evsk-pod-tune"},[{key:"lineartOpacity",label:"\u4EBA\u7269\u7EBF\u7A3F\u900F\u660E\u5EA6",min:0,max:50},{key:"blueprintOpacity",label:"NERV \u84DD\u56FE\u6D53\u5EA6",min:0,max:100},{key:"scanlineOpacity",label:"CRT \u626B\u63CF\u7EBF\u5F3A\u5EA6",min:0,max:100}].map(v=>S.default.createElement(ze,{key:v.key,prefs:n,fieldKey:v.key,storeValue:y[v.key],min:v.min,max:v.max,label:v.label,disabled:a,className:"evsk-pod-slider",active:v.key!=="blueprintOpacity"||y.hudBlueprint})),S.default.createElement("div",{className:"evsk-pod-mode-row"},S.default.createElement("span",null,"\u5F00\u673A\u8282\u594F"),S.default.createElement("div",{className:"evsk-pod-pills"},[["full","\u5B8C\u6574"],["fast","4s"],["daily","\u6BCF\u65E5"],["off","\u5173\u95ED"]].map(([v,d])=>S.default.createElement("button",{key:v,type:"button",disabled:a,className:`evsk-pod-pill${y.bootMode===v?" is-on":""}`,onClick:()=>n.set("bootMode",v)},d)))),S.default.createElement("div",{className:"evsk-pod-mode-row"},S.default.createElement("span",{title:"\u6309\u89D2\u8272\u5207\u6362\u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165\uFF0802 \u660E\u65E5\u9999\u9ED8\u8BA4\u4E3A\u6A59\u8272\uFF09"},"\u6A59\u8272\u6CE8\u5165"),S.default.createElement("div",{className:"evsk-pod-pills"},S.default.createElement("button",{type:"button",disabled:a,"aria-pressed":O,title:"\u4E00\u952E\u5168\u9009 / \u53D6\u6D88\u5168\u90E8\u89D2\u8272\u7684\u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165\uFF0802 \u660E\u65E5\u9999\u9ED8\u8BA4\u4E3A\u6A59\u8272\uFF09",className:`evsk-pod-pill evsk-pod-pill-lcl${O?" is-on":""}`,onClick:()=>{let v=!O,d={lclOrangeRei:v,lclOrangeShinji:v,lclOrangeMari:v};if(typeof n.setMany=="function")n.setMany(d);else for(let[T,p]of Object.entries(d))n.set(T,p)}},"\u5168\u5458"),[["lclOrangeRei","00","\u96F6\u53F7\u673A \xB7 \u7EEB\u6CE2\u4E3D"],["lclOrangeShinji","01","\u521D\u53F7\u673A \xB7 \u7887\u771F\u55E3"],["lclOrangeMari","08","\u516B\u53F7\u673A \xB7 \u771F\u5E0C\u6CE2"]].map(([v,d,T])=>S.default.createElement("button",{key:v,type:"button",disabled:a,"aria-pressed":!!y[v],title:`${T}\uFF1A${y[v]?"\u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165\u5DF2\u5F00\u542F":"\u5F53\u524D\u4E3A\u673A\u4F53\u4E3B\u9898\u8272\uFF08\u70B9\u51FB\u5F00\u542F\u7ECF\u5178\u6A59\u8272 LCL \u6CE8\u5165\uFF09"}`,className:`evsk-pod-pill evsk-pod-pill-lcl${y[v]?" is-on":""}`,onClick:()=>n.set(v,!y[v])},d)))),S.default.createElement("div",{className:"evsk-pod-checks"},[["hudBattery","\u6D3B\u52A8\u9650\u754C\u7535\u91CF"],["hudMagi","MAGI \u9065\u6D4B"],["telemetryShowCache","\u9876\u680F\u7F13\u5B58\u547D\u4E2D"],["telemetryShowQuota","\u9876\u680F\u5269\u4F59\u989D\u5EA6"],["hudBerserk","400% \u66B4\u8D70\u8054\u52A8"],["hudBlueprint","NERV \u5DE5\u7A0B\u84DD\u56FE"],["autoConfirm","1.2s \u81EA\u52A8\u786E\u8BA4"],["voice","\u65E5\u8BED\u64AD\u62A5"],["sfx","\u5DE5\u4E1A\u97F3\u6548"]].map(([v,d])=>S.default.createElement("button",{key:v,type:"button",disabled:a,className:`evsk-pod-chk${y[v]?" is-on":""}`,onClick:()=>n.set(v,!y[v])},S.default.createElement("i",null),S.default.createElement("span",null,d)))),S.default.createElement("div",{className:"evsk-pod-foot"},S.default.createElement("button",{type:"button",className:"evsk-pod-reset",disabled:a,onClick:()=>n.resetVisuals()},"\u91CD\u7F6E\u89C6\u89C9\u53C2\u6570"),S.default.createElement("span",{className:"evsk-pod-hint"},"Ctrl+Alt+U \u5F00\u5173 \xB7 J \u91CD\u64AD")))}return function({sessionId:a,useSession:c,useProjection:m,useChat:u,useDocumentViewport:o,t:i}){let[l,k,f,w,E]=oe(e.store,I=>[I.skin,I.manualBerserk,I.hudBerserk,I.voice,I.sfx]),M=V(Z,()=>ge(a).effortBerserk),g={skin:l,manualBerserk:k,hudBerserk:f,voice:w,sfx:E},b=typeof o=="function"?o():null,P=b?.width??window.innerWidth,N=b?.height??window.innerHeight;Ye({sessionId:a,useSession:c,useProjection:m,useChat:u});let[h,y]=S.default.useState(!1),[O,v]=S.default.useState("units"),d=V(dt,I=>I.info),[T,p]=S.default.useState({left:16,bottom:72,maxH:480}),A=S.default.useRef(null),x=S.default.useRef(null),[D,j]=S.default.useState(null);S.default.useLayoutEffect(()=>{j(A.current?.closest?.("[data-composer-card]")??null)},[a]);let $=g.skin==="off",z=$?null:Q(g.skin),ee=!$&&g.hudBerserk&&(g.manualBerserk||M);S.default.useLayoutEffect(()=>t.register?.(a,A.current,{openPicker(I){(I==="units"||I==="telemetry"||I==="tune")&&v(I),y(!0)}}),[a]),S.default.useEffect(()=>{let I=setTimeout(()=>Ke(),9e3);return()=>clearTimeout(I)},[]);let Me=S.default.useCallback(()=>{let I=A.current?.getBoundingClientRect();if(!I)return;let G=(D??A.current?.closest?.('[class*="composer"], [class*="inputBar"], .composer'))?.getBoundingClientRect?.(),pe=G&&G.top<I.top?G.top:I.top,C=Math.max(12,Math.min(P-(O==="telemetry"?376:344)-12,I.left)),W=Math.max(12,Math.min(N-pe+10,N-236)),ue=Math.max(0,N-W-16);p({left:C,bottom:W,maxH:ue})},[D,O,P,N]);S.default.useEffect(()=>{if(!h)return;Me();let I=G=>{x.current?.contains(G.target)||A.current?.contains(G.target)||y(!1)},F=G=>{G.key==="Escape"&&y(!1)};return window.addEventListener("mousedown",I,!0),window.addEventListener("keydown",F,!0),()=>{window.removeEventListener("mousedown",I,!0),window.removeEventListener("keydown",F,!0)}},[h,Me]);let de=$?"\u9ED8\u8BA4":ee?`${z.unitLabel} \xB7 400%`:z.unitLabel,_=d?.hasUpdate?`${i?.("update.available")||Oe["update.available"]} v${d.latest}`:null,be=g.voice||g.sfx,Ee=I=>{I.stopPropagation(),v("units"),y(!0)};return S.default.createElement(S.default.Fragment,null,S.default.createElement("button",{ref:A,type:"button",className:`evsk-capsule u2-chip${h?" is-open":""}${ee?" is-berserk":""}`,"data-on":$?"false":"true","aria-label":_?`${de} \xB7 ${_}`:void 0,title:_||"EVA \u9A7E\u9A76\u5458\u80F6\u56CA\u63A7\u5236\u53F0\uFF08\u5207\u673A\u4F53 / \u8D44\u6E90\u989D\u5EA6\u76D1\u63A7 / \u66B4\u8D70 / \u8C03\u53C2\u6570 / \u91CD\u64AD\u5F00\u673A\uFF09",onClick:()=>y(I=>!I)},S.default.createElement("span",{className:`evsk-capsule-dot u2-chip-dot${d?.hasUpdate?" has-update":""}`,"aria-hidden":"true"}),S.default.createElement("span",{className:"evsk-capsule-txt u2-chip-txt"},de),S.default.createElement("span",{className:"evsk-capsule-caret u2-chip-caret"},"\u25BE")),D&&z?(0,pt.createPortal)(S.default.createElement(ln,{unit:z,onOpen:Ee}),D):null,h?(0,pt.createPortal)(S.default.createElement("div",{ref:x,className:`evsk-pod${O==="telemetry"?" is-wide":""}`,style:{left:`${T.left}px`,bottom:`${T.bottom}px`,maxHeight:`${T.maxH}px`},role:"dialog","aria-label":"EVA \u4E09\u6807\u7B7E\u80F6\u56CA\u6218\u672F\u63A7\u5236\u53F0"},S.default.createElement("div",{className:"evsk-pod-head"},S.default.createElement("div",{className:"evsk-pod-tabs",role:"tablist"},[["units","\u673A\u4F53\u4E0E\u6A21\u5F0F"],["telemetry","\u8D44\u6E90\u4E0E\u989D\u5EA6"],["tune","\u6218\u672F\u5FAE\u8C03"]].map(([I,F])=>S.default.createElement("button",{key:I,type:"button",role:"tab","aria-selected":O===I,className:`evsk-pod-tab${O===I?" is-active":""}`,onClick:()=>v(I)},F))),S.default.createElement("span",{className:"evsk-pod-ver",style:!$&&z?.badgeColor?{color:z.badgeColor}:void 0},$?"OFF":z.id)),O==="units"?S.default.createElement("div",{className:"evsk-pod-body"},S.default.createElement("div",{className:"evsk-pod-units"},we.map(I=>{let F=re[I],G=g.skin===I;return S.default.createElement("button",{key:I,type:"button",className:`evsk-pod-unit${G?" is-active":""}`,style:{"--u-accent":F.palette.accent,"--u-mark":F.badgeColor||F.palette.marking},onClick:()=>S.default.startTransition(()=>e.set("skin",I))},S.default.createElement("span",{className:"evsk-pod-avatar-wrap"},S.default.createElement("img",{src:`${on}/${F.assets.avatar}`,alt:F.pilotZh,className:"evsk-pod-avatar",style:{objectPosition:F.avatarCrop?.position||"50% 20%",transform:F.avatarCrop?.scale?`scale(${F.avatarCrop.scale})`:void 0}})),S.default.createElement("span",{className:"evsk-pod-unit-main"},S.default.createElement("b",null,F.pilotZh," \xB7 ",F.unitLabel),S.default.createElement("small",null,F.shortSub)),S.default.createElement("span",{className:"evsk-pod-unit-num"},F.id))}),S.default.createElement("button",{type:"button",className:`evsk-pod-unit evsk-pod-unit-off${$?" is-active":""}`,onClick:()=>S.default.startTransition(()=>e.set("skin","off"))},S.default.createElement("span",{className:"evsk-pod-unit-main"},S.default.createElement("b",null,"\u9ED8\u8BA4\u4E3B\u9898 (OFF)"),S.default.createElement("small",null,"\u4E00\u952E\u6062\u590D DeepSeek Harness \u539F\u751F\u5916\u89C2")),S.default.createElement("span",{className:"evsk-pod-off-tag"},"NATIVE"))),S.default.createElement("div",{className:"evsk-pod-actions evsk-pod-actions-4"},S.default.createElement("button",{type:"button",disabled:$,className:`evsk-pod-act${g.manualBerserk?" is-danger":""}`,onClick:()=>e.set("manualBerserk",!g.manualBerserk),title:"\u624B\u52A8\u5207\u6362\u5DE5\u4F5C\u53F0 400% \u66B4\u8D70\u9AD8\u80FD\u8B66\u6212\u89C6\u89C9\u6001"},g.manualBerserk?"\u26A1 \u66B4\u8D70\u4E2D":"\u26A1 400%\u66B4\u8D70"),S.default.createElement("button",{type:"button",disabled:$,className:"evsk-pod-act",onClick:()=>{y(!1),ie("full")}},"\u25B6 \u91CD\u64AD\u5F00\u673A"),S.default.createElement("button",{type:"button",disabled:$,className:"evsk-pod-act",onClick:()=>{y(!1),ie("fast")}},"\u23E9 4s\u6781\u901F"),S.default.createElement("button",{type:"button",disabled:$,className:`evsk-pod-act${be?" is-audio-on":""}`,title:"\u4E00\u952E\u5207\u6362\u5F00\u673A\u52A8\u753B\u65E5\u8BED\u64AD\u62A5\u4E0E\u5DE5\u4E1A\u97F3\u6548",onClick:()=>{let I=!be;e.set("voice",I),e.set("sfx",I)}},be?"\u{1F50A} \u97F3\u6548\u5F00":"\u{1F507} \u5DF2\u9759\u97F3")),d?.hasUpdate?S.default.createElement(cn,{key:d.command||d.releaseUrl,info:d,t:i}):null):O==="telemetry"?S.default.createElement("div",{className:"evsk-pod-body evsk-pod-tel-wrap"},S.default.createElement(_e,{key:a,sessionId:a,prefs:e,compact:!0})):S.default.createElement(s,{prefs:e,isOff:$})),document.body):null)}}var L=ae(require("react"),1);var dn=se||"/eva-skins-assets";function pn({checked:e,onChange:t,disabled:s,label:n}){return L.default.createElement("button",{type:"button",role:"switch","aria-checked":e,"aria-label":n,disabled:s,className:`evsk-switch${e?" is-on":""}`,onClick:()=>t(!e)},L.default.createElement("span",{className:"evsk-switch-thumb"}))}var un=[{id:"full",label:"\u5B8C\u6574\u5267\u573A\u7248 (20s)"},{id:"fast",label:"\u6781\u901F\u542F\u52A8\u7248 (4s)"},{id:"daily",label:"\u6BCF\u65E5\u9996\u6B21"},{id:"off",label:"\u5173\u95ED\u81EA\u52A8\u64AD\u653E"}];function rs(e){return function({t:s}){let[n,a,c,m,u,o,i,l,k,f,w,E,M,g,b,P,N]=oe(e.store,d=>[d.skin,d.bootMode,d.lclOrangeRei,d.lclOrangeShinji,d.lclOrangeMari,d.lineartOpacity,d.blueprintOpacity,d.scanlineOpacity,d.hudBlueprint,d.autoConfirm,d.voice,d.sfx,d.hudBattery,d.hudMagi,d.telemetryShowCache,d.telemetryShowQuota,d.hudBerserk]),h={skin:n,bootMode:a,lclOrangeRei:c,lclOrangeShinji:m,lclOrangeMari:u,lineartOpacity:o,blueprintOpacity:i,scanlineOpacity:l,hudBlueprint:k,autoConfirm:f,voice:w,sfx:E,hudBattery:M,hudMagi:g,telemetryShowCache:b,telemetryShowQuota:P,hudBerserk:N},y=h.skin==="off",O=!!(h.lclOrangeRei&&h.lclOrangeShinji&&h.lclOrangeMari),v=(d,T)=>s&&s(d)||T;return L.default.createElement("div",{className:"evsk-settings"},L.default.createElement("div",{className:"evsk-settings-head"},L.default.createElement("div",{className:"evsk-settings-head-text"},L.default.createElement("div",{className:"evsk-settings-title"},v("settings.title","EVA \u9A7E\u9A76\u5458\u9A7E\u9A76\u8231")),L.default.createElement("div",{className:"evsk-settings-desc"},v("settings.desc","\u56DB\u4F4D\u9A7E\u9A76\u5458\u6DF1\u8272\u6218\u672F\u5DE5\u4F5C\u53F0\uFF0C\u652F\u6301\u5BF9\u8BDD\u53F0\u80F6\u56CA\u5B9E\u65F6\u5FAE\u8C03\u4E0E\u539F\u521B\u5F00\u673A\u52A8\u753B\u3002"))),L.default.createElement("div",{className:"evsk-settings-actions"},L.default.createElement("button",{type:"button",className:"evsk-btn",disabled:y,onClick:()=>ie("full")},v("settings.replay","\u91CD\u64AD\u5F00\u673A\u52A8\u753B")),L.default.createElement("button",{type:"button",className:"evsk-btn evsk-btn-ghost",disabled:y,onClick:()=>ie("fast")},v("settings.replayFast","\u6781\u901F\u9884\u89C8 (4s)")))),L.default.createElement("div",{className:"evsk-settings-section"},L.default.createElement("div",{className:"evsk-settings-label"},v("settings.unit","\u5F53\u524D\u673A\u4F53")),L.default.createElement("div",{className:"evsk-unit-grid",role:"radiogroup","aria-label":"EVA \u673A\u4F53\u76AE\u80A4"},we.map(d=>{let T=re[d],p=h.skin===d;return L.default.createElement("button",{key:d,type:"button",role:"radio","aria-checked":p,className:`evsk-unit-card${p?" is-active":""}`,style:{"--card-accent":T.palette.accent,"--card-mark":T.palette.marking},onClick:()=>L.default.startTransition(()=>e.set("skin",d))},L.default.createElement("img",{src:`${dn}/${T.assets.nervMark}`,alt:"",className:"evsk-unit-card-icon"}),L.default.createElement("span",{className:"evsk-unit-card-info"},L.default.createElement("strong",null,T.id," \xB7 ",T.pilotZh),L.default.createElement("small",null,T.shortSub)))}),L.default.createElement("button",{type:"button",role:"radio","aria-checked":y,className:`evsk-unit-card evsk-unit-card-off${y?" is-active":""}`,onClick:()=>L.default.startTransition(()=>e.set("skin","off"))},L.default.createElement("span",{className:"evsk-unit-card-info"},L.default.createElement("strong",null,"OFF \xB7 \u9ED8\u8BA4\u4E3B\u9898"),L.default.createElement("small",null,"\u4E00\u952E\u6062\u590D DSH \u539F\u751F\u5916\u89C2"))))),L.default.createElement("div",{className:`evsk-settings-row${y?" is-dim":""}`},L.default.createElement("div",{className:"evsk-settings-row-text"},L.default.createElement("div",{className:"evsk-settings-label"},v("settings.bootMode","\u5F00\u673A\u52A8\u753B\u6A21\u5F0F")),L.default.createElement("div",{className:"evsk-settings-desc"},v("settings.bootMode.desc","\u9632\u75B2\u52B3\u53EF\u5207\u6781\u901F\u7248\u6216\u6BCF\u65E5\u9996\u6B21"))),L.default.createElement("div",{className:"evsk-seg-group"},un.map(d=>L.default.createElement("button",{key:d.id,type:"button",disabled:y,className:`evsk-seg-btn${h.bootMode===d.id?" is-on":""}`,onClick:()=>e.set("bootMode",d.id)},d.label)))),L.default.createElement("div",{className:`evsk-settings-row${y?" is-dim":""}`},L.default.createElement("div",{className:"evsk-settings-row-text"},L.default.createElement("div",{className:"evsk-settings-label"},v("settings.lclOrange","LCL \u6A59\u8272\u6CE8\u5165")),L.default.createElement("div",{className:"evsk-settings-desc"},v("settings.lclOrange.desc","02 \u660E\u65E5\u9999\u9ED8\u8BA4\u4E3A\u6A59\u8272\uFF0C\u53EF\u4E3A\u5176\u4F59\u89D2\u8272\u5206\u522B\u5F00\u542F\u7ECF\u5178 LCL \u6A59\u8272\u6CE8\u5165"))),L.default.createElement("div",{className:"evsk-seg-group"},L.default.createElement("button",{type:"button",disabled:y,"aria-pressed":O,className:`evsk-seg-btn evsk-seg-btn-lcl${O?" is-on":""}`,onClick:()=>{let d=!O,T={lclOrangeRei:d,lclOrangeShinji:d,lclOrangeMari:d};if(typeof e.setMany=="function")e.setMany(T);else for(let[p,A]of Object.entries(T))e.set(p,A)}},"\u5168\u5458"),[["lclOrangeRei","00 \u7EEB\u6CE2\u4E3D"],["lclOrangeShinji","01 \u7887\u771F\u55E3"],["lclOrangeMari","08 \u771F\u5E0C\u6CE2"]].map(([d,T])=>L.default.createElement("button",{key:d,type:"button",disabled:y,"aria-pressed":!!h[d],className:`evsk-seg-btn evsk-seg-btn-lcl${h[d]?" is-on":""}`,onClick:()=>e.set(d,!h[d])},T)))),L.default.createElement("div",{className:`evsk-settings-sliders${y?" is-dim":""}`},[{key:"lineartOpacity",label:v("settings.lineartOpacity","\u4EBA\u7269\u7EBF\u7A3F\u900F\u660E\u5EA6"),min:0,max:50,suf:"%"},{key:"blueprintOpacity",label:v("settings.blueprintOpacity","NERV \u84DD\u56FE\u6D53\u5EA6"),min:0,max:100,suf:"%"},{key:"scanlineOpacity",label:v("settings.scanlineOpacity","CRT \u626B\u63CF\u7EBF\u5F3A\u5EA6"),min:0,max:100,suf:"%"}].map(d=>L.default.createElement(ze,{key:d.key,prefs:e,fieldKey:d.key,storeValue:h[d.key],min:d.min,max:d.max,label:d.label,suffix:d.suf,disabled:y,className:"evsk-slider-row",active:d.key!=="blueprintOpacity"||h.hudBlueprint}))),L.default.createElement("div",{className:`evsk-settings-toggles${y?" is-dim":""}`},[{key:"autoConfirm",label:v("settings.autoConfirm","\u786E\u8BA4\u5361 1.2 \u79D2\u81EA\u52A8\u901A\u8FC7"),desc:v("settings.autoConfirm.desc","")},{key:"voice",label:v("settings.voice","\u65E5\u8BED\u7CFB\u7EDF\u64AD\u62A5"),desc:v("settings.voice.desc","")},{key:"sfx",label:v("settings.sfx","WebAudio \u5DE5\u4E1A\u97F3\u6548"),desc:v("settings.sfx.desc","")},{key:"hudBattery",label:v("settings.hudBattery","\u6D3B\u52A8\u9650\u754C / \u7535\u91CF\u4EEA\u8868"),desc:v("settings.hudBattery.desc","")},{key:"hudMagi",label:v("settings.hudMagi","MAGI \u9065\u6D4B\u80F6\u56CA"),desc:v("settings.hudMagi.desc","")},{key:"telemetryShowCache",label:v("settings.telemetryShowCache","\u9876\u680F\u663E\u793A\u7F13\u5B58\u547D\u4E2D\u7387"),desc:v("settings.telemetryShowCache.desc","")},{key:"telemetryShowQuota",label:v("settings.telemetryShowQuota","\u9876\u680F\u663E\u793A\u5269\u4F59\u989D\u5EA6"),desc:v("settings.telemetryShowQuota.desc","")},{key:"hudBerserk",label:v("settings.hudBerserk","\u66B4\u8D70\u6A21\u5F0F\u8054\u52A8 (400%)"),desc:v("settings.hudBerserk.desc","")},{key:"hudBlueprint",label:v("settings.hudBlueprint","NERV \u5DE5\u7A0B\u84DD\u56FE\u80CC\u666F\u5C42"),desc:v("settings.hudBlueprint.desc","")}].map(d=>L.default.createElement("div",{key:d.key,className:"evsk-settings-row"},L.default.createElement("div",{className:"evsk-settings-row-text"},L.default.createElement("div",{className:"evsk-settings-label"},d.label),d.desc?L.default.createElement("div",{className:"evsk-settings-desc"},d.desc):null),L.default.createElement(pn,{checked:!!h[d.key],disabled:y,label:d.label,onChange:T=>e.set(d.key,T)})))))}}var me=ae(require("react"),1);var Je=null;function mn(){return Je||(Je=__dshRequire.async("./client.cinema.js").catch(e=>{throw Je=null,e})),Je}function os(e){return function({useMediaQuery:s}={}){let n=typeof s=="function"?s("(prefers-reduced-motion: reduce)"):!1,a=V(e.store,g=>g.skin),c=V(e.store,g=>g.bootMode),m=V(e.store,g=>g.autoConfirm),u=V(e.store,g=>g.voice),o=V(e.store,g=>g.sfx),i=V(X,g=>g.cinemaRequestSeq),l=V(X,g=>g.cinemaRequestMode),[k,f]=me.default.useState(null),w=me.default.useRef(null),E=me.default.useRef(!1),M=me.default.useRef(i);return me.default.useEffect(()=>{E.current||a!=="off"&&(E.current=!0,wt(c)&&(Ct(),f({id:Date.now(),skin:a,mode:c==="fast"?"fast":"full"})))},[a,c]),me.default.useEffect(()=>{if(i===M.current)return;M.current=i;let g=e.get().skin;if(g==="off")return;let b=l||(e.get().bootMode==="fast"?"fast":"full");f({id:Date.now()+i,skin:g,mode:b})},[i,l]),me.default.useEffect(()=>{a==="off"&&k&&f(null)},[a,k]),me.default.useEffect(()=>{if(!k||!w.current){X.set({cinemaPlaying:!1});return}let g=!1,b=null;X.set({cinemaPlaying:!0});let P=()=>{g||(X.set({cinemaPlaying:!1}),f(null))},N=setTimeout(P,26e3);return mn().then(h=>{if(g||!w.current)return;let y=h.mountCinema||h.default?.mountCinema;if(typeof y!="function"){P();return}b=y(w.current,{unit:k.skin,mode:k.mode,autoConfirm:m,autoConfirmSec:1.2,lclOrange:ft(k.skin,e.get()),voice:u,sfx:o,assetBase:se,respectReducedMotion:n,onDone:P,onSkip:P})}).catch(h=>{console.warn("[dsh-eva-skins] failed to load cinema chunk",h),P()}),()=>{g=!0,clearTimeout(N),b?.dispose?.(),X.set({cinemaPlaying:!1})}},[k]),k?me.default.createElement("div",{ref:w,className:"evsk-cinema-host","data-evsk-cinema-host":"1"}):null}}var J=ae(require("react"),1);function is(e){return function(){let s=V(e.store,a=>a.skin);if(s==="off")return null;let n=Q(s);return n?J.default.createElement("span",{className:"evsk-row-led",title:`${n.pilotZh} \xB7 ${n.unitLabel} \xB7 \u9A7E\u9A76\u5458\u5F85\u673A`,style:{"--led-color":n.palette.accent}},J.default.createElement("i",null)):null}}function cs(e){return function({sessionId:s}){let[n,a,c,m,u]=oe(e.store,b=>[b.skin,b.quotaCycle,b.quotaCurrency,b.quotaBudget,b.telemetryContextMode]),o=Fe(s);if(n==="off")return null;let i=xe(o.pressure,o.breakdown),l=Ce(o.tokenUsage,o.turnTelemetry?.lastTurn,o.turnTelemetry?.activeModel||"",o.customPricing),k=Te(o.ledger,a),f=Se({accountBalance:o.account,budgetLimit:m,currency:c||"CNY",cycle:a||"monthly",consumedCny:k}),w=u==="sync",E=i.known?(w?i.syncPct:i.usedPct).toFixed(1):"--.-",M=l.sessionHitPct===null?"--":`${Math.round(l.sessionHitPct)}%`,g=f.configured?f.source==="live"?ne(f.remainingAmount,f.currency):`\u4F59${Math.round(f.remainPct)}%`:"\u672A\u914D\u7F6E";return J.default.createElement("div",{className:"evsk-panel-sec"},J.default.createElement("div",{className:"evsk-panel-sec-grid"},J.default.createElement("div",{className:`evsk-panel-cell is-${i.level}`},J.default.createElement("span",null,w?"SYNC":"MAGI"),J.default.createElement("b",null,E,J.default.createElement("small",null,"%"))),J.default.createElement("div",{className:`evsk-panel-cell is-hit-${l.level}`},J.default.createElement("span",null,"CACHE"),J.default.createElement("b",null,M)),J.default.createElement("div",{className:`evsk-panel-cell is-${f.level}`},J.default.createElement("span",null,"\u6B8B\u91CF"),J.default.createElement("b",null,g))),J.default.createElement("div",{className:"evsk-panel-sec-foot"},"NERV \u4F5C\u6226\u8CC7\u6E90\u30C6\u30EC\u30E1\u30C8\u30EA\u30FC \xB7 \u5B9E\u65F6\u540C\u6B65"))}}var vn=3e4;function ls(e){if(!e?.inject)return;let t=null,s=n=>a=>{if(t!==null)return;t=n;let c=!1,m=!1,u=0,o=0,i=null,l=()=>{try{return a.locale?.getSnapshot?.()?.active||navigator.language||"zh-CN"}catch{return"zh-CN"}},k=M=>{if(c)return;let g=R.get().account;R.set({account:{...g,...M}})},f=(M,g=!1)=>{let b=M?.view,P=b?.status==="credential-stored",N=g||!P;N&&(u++,i=null,o=0);let h=!N&&R.get().account.status==="ready";return k({available:m,signedIn:P,usageUrl:b?.links?.usageUrl||"",topUpUrl:b?.links?.topUpUrl||"",status:m?P?h?"ready":"loading":"signed-out":"unavailable",...N?{wallets:[],bonusWallets:[],updatedAt:0,refreshing:!1}:{}}),P},w=async(M=!1,g,b=!1)=>{if(c||!m||!f(g??a.accountUi.getSnapshot(),b))return;let N=Date.now();if(!M&&N-o<vn)return;if(i)return i;let h=u;k({refreshing:!0});let y=(async()=>{try{let O=a.accountUi.clientMetadata(l()),v=await a.remote.account.getBalance(O);if(c||h!==u)return;o=Date.now(),v?.ok&&v.value?.status==="ready"?k({status:"ready",wallets:Array.isArray(v.value.value)?v.value.value:[],bonusWallets:Array.isArray(v.value.bonusWallets)?v.value.bonusWallets:[],updatedAt:o,refreshing:!1}):k({status:R.get().account.wallets.length>0?"ready":"failed",refreshing:!1})}catch{!c&&h===u&&k({status:R.get().account.wallets.length>0?"ready":"failed",refreshing:!1})}})().finally(()=>{i===y&&(i=null)});return i=y,y},E=()=>{m&&(m=!1,f(void 0))};a.effect(()=>(nt(()=>w(!0)),()=>{E(),c=!0,t===n&&(t=null),nt(null)}),"dsh-eva-skins: account refresh handler"),a.effect(()=>{let M=a.on?.("account-ui/change",(b,P)=>{w(!0,b,P)}),g=a.on?.("account-ui/refresh",()=>w(!0));return()=>{M?.(),g?.()}},"dsh-eva-skins: account events"),a.effect(()=>{let M=X.get();return X.subscribe(g=>{M.mainSessionId===g.mainSessionId&&M.sessionRunning&&!g.sessionRunning&&w(!1),M=g})},"dsh-eva-skins: post-turn balance refresh"),a.remoteAccess.whenAccess("account/watch",()=>(m=!0,w(!0,a.accountUi.getSnapshot(),!0),E))};e.inject(["remote","remote:account","remoteAccess","accountUi"],s("remote:account")),e.inject(["remote","remote.account","remoteAccess","accountUi"],s("remote.account"))}var ds="dsh-eva-skins",ps=["slots","locale","theme","configForms","uiResponsive"],us=-100;function ms(e){e.locale?.register&&e.effect(()=>e.locale.register(ve,{zh:Oe,en:kt}),"dsh-eva-skins: locale"),e.effect(()=>{let i=document.createElement("style");i.dataset.plugin="dsh-eva-skins",i.dataset.pluginCss="dsh-eva-skins/ui",i.textContent=vt,document.head.appendChild(i);let l=setInterval(()=>{i.isConnected||document.head.appendChild(i)},1500);return()=>{clearInterval(l),i.remove()}},"dsh-eva-skins: ui styles");let t=St(e),s=jt(e,t,X);Wt(e,t,X),ls(e);let n=$t(),a=t.get().skin==="off"?"asuka":t.get().skin;if(e.effect(()=>t.subscribe(i=>{i.skin!=="off"&&(a=i.skin)})),e.effect(()=>{let i=l=>{if(!(!l.ctrlKey||!l.altKey||l.shiftKey||l.metaKey||l.defaultPrevented||l.repeat||l.isComposing))if(l.code==="KeyU"||l.key==="u"||l.key==="U"){l.preventDefault();let k=t.get().skin;t.set("skin",k==="off"?a:"off")}else(l.code==="KeyJ"||l.key==="j"||l.key==="J")&&t.get().skin!=="off"&&(l.preventDefault(),ie())};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},"dsh-eva-skins: hotkeys"),e.effect(()=>{let i={enable:()=>t.set("skin",a),disable:()=>t.set("skin","off"),toggle:()=>{let l=t.get().skin;return t.set("skin",l==="off"?a:"off")},isOn:()=>t.get().skin!=="off",getSkin:()=>t.get().skin,setSkin:l=>Be(l)?t.set("skin",l):Promise.resolve(!1),skins:()=>[...Qe],openPicker:l=>n.openPicker?.(l),openTelemetry:()=>n.openTelemetry?.(),getTelemetry:()=>at(),refreshAccount:()=>We(),replayBoot:l=>ie(l||null),setBerserk:l=>t.set("manualBerserk",!!l),getPrefs:()=>t.get(),setPref:(l,k)=>t.set(l,k),checkUpdate:Ke,units:s.units};return window.unit02Skin=i,window.dshEvaSkins=i,()=>{window.unit02Skin===i&&delete window.unit02Skin,window.dshEvaSkins===i&&delete window.dshEvaSkins}},"dsh-eva-skins: global handle"),!e.slots?.inject)return;e.slots.inject("conversation.input.left",()=>e.slots.register({name:"conversation.input.left",id:"eva-skins-capsule",order:6,locale:ve},as(t,n))),e.slots.inject("settings.general.item",()=>e.slots.register({name:"settings.general.item",id:"dsh-eva-skins",order:16,locale:ve,label:"EVA"},rs(t))),e.slots.inject("conversation.session.header.utilities",()=>e.slots.register({name:"conversation.session.header.utilities",id:"eva-skins-magi",order:6,locale:ve},Zt(t,n))),e.slots.inject("conversation.session.header.utilities",()=>e.slots.register({name:"conversation.session.header.utilities",id:"eva-skins-battery",order:7,locale:ve},Rt(t))),e.inject(["slots","modelDirectories","sessions"],i=>{let l=i.modelDirectories,k=i.sessions;i.slots.inject("conversation.input.right",()=>i.slots.register({name:"conversation.input.right",id:"eva-skins-effort",order:990,locale:ve,inject:f=>{let w=k.subagentAddress?.(f),E=w===void 0||w.mode==="continuable";if(!E)return{available:E};let M=l.directoryFor(f);return{available:E,directory:M.store,load:()=>M.load().catch(()=>{}),select:g=>M.select(g)}}},es(t)))}),e.slots.inject("sidebar.footer.action",()=>e.slots.register({name:"sidebar.footer.action",id:"eva-skins-replay",order:52,locale:ve},Gt(t))),e.slots.inject("shell.overlay",function*(){yield e.slots.register({name:"shell.overlay",id:"eva-skins-cinema",order:1e3,locale:ve},os(t))});let c=Yt(t),m=_t(t),u=zt(t),o=[["sidebar.brand.mark",c],["sidebar.brand.name",m],["conversation.hero.brand.mark",u]];for(let[i,l]of o)e.slots.inject(i,()=>{let k=null,f=()=>{let E=t.get().skin!=="off";if(E&&!k)try{k=e.slots.register({name:i,priority:us,registrant:"dsh-eva-skins"},l)}catch(M){console.warn(`[dsh-eva-skins] brand seat "${i}" skipped`,M)}else!E&&k&&(k(),k=null)},w=t.subscribe(f);return f(),()=>{w(),k?.()}});e.slots.inject("sidebar.session.row.leading",()=>e.slots.register({name:"sidebar.session.row.leading",id:"eva-skins-row-led",order:20},is(t))),e.slots.inject("conversation.session.panel.section",()=>e.slots.register({name:"conversation.session.panel.section",id:"eva-skins-nerv-telemetry",order:20,label:()=>"NERV \u9065\u6D4B"},cs(t)))}var kn={name:ds,inject:ps,apply:ms};

return module.exports;
} });
