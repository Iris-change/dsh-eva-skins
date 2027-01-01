# 版本记录

只记录能感知到的变化：皮肤视觉、开机动画、遥测仪表、架构瘦身与兼容性修复。

## 未发布

- 胶囊同时检查 GitHub Releases 和 npm 的正式版。GitHub 领先时直达发布页，不再错过尚未上架 npm 的兼容版本；仅在 npm 有对应版本时提供复制命令，并提示 ZIP 用户继续使用 ZIP。
- 补充 DSH 0.4 拒载旧插件时的手动升级步骤，以及 npm 尚未同步时的本地安装包用法。
- 修复 Node 24 下退出时捕获阶段的键盘监听器未被移除的问题。

## 3.0.4 · 适配 DeepSeek Harness 0.4

- **适配 DeepSeek Harness 0.4（兼容 0.3 / 0.4）**：`engines.dsh` 扩展为 `^0.3.0-rc.3 || ^0.4.0-rc.1`，修复升级到 DSH 0.4.0-rc.1 后提示「此插件与当前 DSH 版本不兼容」的问题。
- **Cordis 4.3 关联服务键兼容**：账户余额桥接优先使用 DSH 0.4 的冒号键 `remote:account`，同时保留 DSH 0.3 的 `remote.account` 兼容并以单一持有者守卫避免 P19 过渡期重复挂载。
- **依赖与主题色阶对齐**：`@deepseek-ai/schemastery` 依赖放宽至 `^3.18.5` 以对齐 DSH 0.4 内置的 3.21.0（ZIP 安装包同步更新）；主题引擎补齐 DSH 0.4 侧栏渐变 token（`--dsw-specific-sidebar-wash-top` / `bottom`）。

## 3.0.3 · 按角色经典 LCL 橙色注入

- 胶囊 **「战术微调」** 与 DSH 原生 **「设置 → 通用」** 新增按角色独立的 **「橙色注入」** 开关（`全员` / `00` 零号机 / `01` 初号机 / `08` 八号机；`02` 明日香默认为橙色），双向持久化同步。
- 默认维持现状（仅二号机为橙色，其余三台保持各机体主题色）；开启后，对应机体在 Act 2 开机序列中保留原本的插入栓舱壁与双侧电子屏，液面、波浪水线、气泡与 3D 光尘切换为经典 LCL 暖橙色。
- 本地开机动画预览台 `scripts/harness/cinema.html` 新增「橙色 LCL」一键对比开关（支持 `?lclOrange=1`）。

## 3.0.2 · MAGI 战术输入终端

- 四套机体的输入框加入 MAGI 铭牌、左侧装甲和右侧编号钢印。点击装甲或钢印即可打开「机体与模式」，下方的切换胶囊与暴走标识继续保留。
- 输入框按会话列宽度调整装甲和钢印大小。双侧栏展开时工具栏可分行，长草稿在输入区内滚动，驾驶员面板随可用高度调整。
- 胶囊单独使用圆角描边。面板出现滚动条时，四个快捷按钮仍保持单行，避免「400%暴走」末字换行。
- 可回退到 [3.0.1 原输入框](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v3.0.1) 或 [2.1.7 经典版](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v2.1.7)。

## 3.0.1

### 工作台与开机动画
- 适配 DSH 0.3.0-rc.4 的会话布局。双侧栏展开时，顶栏按会话可用宽度精简电池和 MAGI 信息。
- 重播快捷键改为 `Ctrl+Alt+J`，将 `Ctrl+Alt+B` 留给宿主。确认卡可选 1.2 秒自动通过，修复减弱动效时的退出与清理。
- 修复透明度拖动残留及账户切换时旧请求覆盖新余额的问题。各会话的遥测、运行状态和推理档位独立，主会话控制全局暴走效果和快捷入口，账本仍共享。
- 延续 [PR #2](https://github.com/Iris-change/dsh-eva-skins/pull/2) 的路由认证和卸载清理。关闭皮肤或卸载时移除根节点属性、配色及透明度变量。
- Windows 安装和卸载改由 DSH CLI 管理，命令失败时保留错误码。
- 从 2.1.7 经典版再升级时，以经典版里最后选择的机体（或关闭状态）为准并写回宿主配置，不再被旧的 3.x 缓存覆盖。
- Windows / macOS ZIP 附带 Host 运行依赖 `@deepseek-ai/schemastery`，修复 ZIP（link）安装时无法解析该依赖。

### 兼容性修复
- **适配 DeepSeek Harness 0.3.0-rc.3**：`engines.dsh` 更新为 `^0.3.0-rc.3`；客户端 React peer 依赖按 0.2.3-alpha.2 起的 React 19 运行时要求更新为 `^19.3.1`（继续使用宿主的 `react` / `react-dom` 共享模块，不打包自带副本）。

## 3.0.0

### 全新重构与亮点
- **原创 3D + 2D 四幕开机动画（懒加载）**：基于 Three.js + Canvas 2D + WebAudio 工业合成音效与共享 `voice.mp3` 重写开机序列，编译为按需懒加载的 `lib/client.cinema.js`；新增四档防疲劳模式（完整剧场版 / 4s 极速 / 每日首次 / 关闭）与可选「3s 自动确认」。
- **四套通透深色工作台与原版视觉资产保留**：二号机（深绯炽橙）、零号机（升级为通透深海战术蓝）、初号机（深紫生物绿）、八号机（深莓霓虹粉），100% 保留原版驾驶员头像与人物线稿，新增可调 NERV 总部工程蓝图、CRT 扫描线与 400% 暴走警示联动。
- **NERV 作战资源遥测系统**：
  - 顶栏紧凑遥测胶囊（`MAGI · HIT · 余额/余量 ▾`）与活动限界 `DSEG7` 内部电源计时器；
  - 零重复共享 `<TelemetryCockpit />` 作战资源驾驶舱（顶栏展开门户浮窗 + 左下角三标签胶囊「资源与额度」共用）；
  - 直读 DSH 原生投影 `contextPressure` / `contextBreakdown`（三段构成 + 75%/90% 压缩提示）、`tokenUsage`（LCL 缓存命中率、本轮 vs 会话均值、等效节省估算）、`sessionStats` 及 `useChat` `turn-tail`（近 12 轮堆叠柱状微图与模型调用分布）；
  - 可选注入官方 `remote.account` / `accountUi`，登录态直读实时余额与赠金（`LIVE QUOTA`），无官方账户时诚实降级为 `LOCAL BUDGET` 本地预算（预算为 0 时绝不编造余量百分比）；
  - 跨会话单调水位本地账本（按日/月分桶去重、支持导出 JSON 与二次确认清零），内联自定义单价表与预算抽屉。
- **左下角三标签胶囊战术控制台 & DSH 原生设置双向同步**：合并「机体与模式」「资源与额度」「战术微调」三大页签，参数通过 DSH `configForms` 双向持久化，兼容从 v2.1.6 旧存储键平滑迁移，并保留 `window.unit02Skin` 与新增 `window.dshEvaSkins` 控制台 API。

### 架构瘦身与工程质量
- **包体积瘦身 ~83%**：彻底清理旧版 22.87 MB `client/` 目录（4 套重复 WAV/PNG/Three.js iframe），收敛至统一 `/eva-skins-assets` 安全静态路由（路径穿越 403/404 防护 + 弱 ETag/304 协商缓存 + `font/ttf` MIME）；`npm pack` 体积由 ~24 MB 压缩至 **3.3 MB（解压 4.1 MB，60 个文件）**。
- **单元测试与脚本加固**：新增零依赖单元测试（`node --test tests/*.test.mjs`，覆盖机体配置、资产隔离、路由安全、参数消毒、上下文/缓存/单调账本/配额边界与回合提取共 10 项全绿零警告）；优化 `install.ps1` 兜底复制排除开发目录，补齐 `uninstall.ps1` 的 `EVA_SKIP_CLI=1` 兼容与 `NOTICE.md` 开源字体/组件许可声明。

## 2.1.7

感谢 [Calorios 的 PR #2](https://github.com/Iris-change/dsh-eva-skins/pull/2)。

- 2.x 保留 DSH 0.2 和 React 18 支持，增加 DSH 0.3.0-rc.4 起的 0.3.x 和 React 19.3 支持。静态资源与版本路由显式要求认证。
- 修复八号机 API、浅色宿主下的机体切换与卸载清理，增加插件清单、入口补丁、路由和四套皮肤的回归测试。

## 2.1.6

### 新增
- 胶囊菜单里会提示新版本：检测到 npm 上有更新时，输入框左侧的指示灯变红并轻微闪烁，菜单底部多出一行「新版本 x.y.z · 复制更新命令」，点一下就把升级命令复制到剪贴板。
- 宿主新增 `/eva-skins-version` 路由，客户端直接读自己安装的版本号，不用在代码里手工维护常量。

### 说明
- 检查在启动 9 秒后进行，结果缓存 6 小时，也可以 `window.unit02Skin.checkUpdate(true)` 强制刷新。
- 离线、registry 被墙、或者拿不到版本号时静默跳过，不影响界面。

## 2.1.5

### 修
- 开机动画不再拖慢启动：整页快照（html-to-image 克隆整棵 DOM）改为**只在页面轻量时执行**——正文字数多或元素超 3500 个时直接用纯色底图，避免长会话下卡住主线程。
- 加了保险丝：iframe 12 秒没加载完、或动画整段 45 秒没结束且没收到子页消息，自动关闭遮罩，不会把人锁在开机画面后面。
- 想彻底关掉快照：localStorage.setItem('unit02-snapshot','0')。

## 2.1.3

- 修：部分机器上 一键安装.cmd 误报「没找到 DeepSeek Harness」——原来越过窄的路径判断会直接放弃。
- 安装器改为双路：先找 DSH 目录与 dsh 命令，找到就走 dsh plugin；找不到就直接写 profile（复制插件、改 package.json 的 dependencies 与 bundles、往 cordis.patch.yml 追加 insert），并逐步打印找到了什么。
- 安装/卸载逻辑移到 install.ps1 / uninstall.ps1（.cmd 只做启动器），并支持 EVA_SKIP_CLI=1 / EVA_NOPAUSE=1 两个调试开关。
- 卸载同样改为双路，并会清理 package.json 与 cordis.patch.yml 里的条目。

## 2.1.2

macOS 安装脚本加固（两个脚本都重写）：

- **查找方式**从「写死 3 个路径」改成四层：command -v dsh → 遍历 /Applications、~/Applications、~/Desktop、/Users/Shared × 三种包内路径 → mdfind（Spotlight）兜底。
- 安装前自动 xattr -dr com.apple.quarantine 并 chmod +x，免掉「无法验证开发者」。
- 安装失败时直接列出三种常见原因（DSH 还开着 / 断网 / 权限不足），不再只丢一句红字。
- 装完自动跑 plugin --profile desktop list，当场确认装上了。
- 提示文案补齐四套皮肤名称与快捷键（Control+Option+U 开关 / Control+Option+B 重播）。
- 卸载脚本同样加固，找不到 DSH 时会指引去「设置 → 插件」手动删。

注意：以上仍未在真机 Mac 上验证，路径结构是按 Windows 版推断的。

## 2.1.1

- **修 zip 路径分隔符**：2.1.0 的两个包用反斜杠做路径（.NET Framework 打包行为），
  macOS 上 unzip 会把 dsh-eva-skins\package.json 当成一个文件名，整个包解出来是碎的。
  现在改为正斜杠，Windows / macOS 都能正常解压。
- **安装脚本更稳**：一键安装.cmd 不再只认 %LOCALAPPDATA%，
  依次尝试 LocalAppData / Program Files / Program Files (x86) / where dsh，
  装在别的盘也能找到。
- 安装完成提示补上四套皮肤与「彻底退出再重开」的说明。

## 2.1.0

- 改名：dsh-unit02-skin → dsh-eva-skins（四套皮肤，不是一个机体）
- 仓库地址同步改为 https://github.com/Iris-change/dsh-eva-skins
- 内部存储键（unit02-skin / unit02-skin-set / unit02-boot-at）保持不变，老用户升级不掉设置

## 2.0.2

- 版权声明改成「粉丝创作、不主张权利、可应要求下架」的表述
- npm 包里补上 CHANGELOG.md

## 2.0.1

- 八号机补回边框花纹：左右 4px 粉导轨 + 135°/45° 粉黑斜纹 + 顶部黄绿警示带 + 底部粉绿渐变条（此前按需求关掉过，黑底上又需要了）

## 2.0.0

- 八号机新增工作台线稿层：右侧粉色单色线稿（18% 不透明、左缘渐隐），`right -160px`
- 包体 11.65 MB

## 1.9.9

- **修复**：批量换色时把带透明度的 8 位色（如 `#f06a2205`）转成了非法写法 `hsl(...)05`，canvas 会沿用上一个颜色，导致八号机开机动画出现不该有的网格。14 处改为 `hsla(...)`，网格回到 2% 不透明
- 核对二号机 / 零号机 / 初号机：它们的换色产出均为合法 hex，不受影响

## 1.9.1 – 1.9.8（八号机迭代）

- 1.9.1 八号机皮肤上线（鲜粉 + 绿，侧栏/座舱牌/边框/灯带全套）
- 1.9.2 左上角 NERV 叶标：SVG 里的 path 没有 `fill`，默认渲染成黑色几乎看不见 → 强制 `#FF9CC8`
- 1.9.5 确认卡换成真希波头像（抠白底）
- 1.9.6 头像改用黑底照片重新抠图
- 1.9.7 头像整体下移，避免头发被裁
- 1.9.8 换成最终版头像，头顶留 6% 空白

## 1.6.x

- 1.6.0 初号机皮肤上线（紫 + 酸绿，LCL 由橙改绿紫渐变）
- 1.6.1 侧栏 NERV 叶标补齐（初号机 `#C0A9EE`、零号机 `#2F7FBF`）
- 1.6.2 顶部 2px 皮肤色封边（弥补标题栏无法着色）
- 1.6.3 撤回初号机线稿方案，等素材

## 1.5.x

- 1.5.0 零号机皮肤上线（白蓝）
- 1.5.1 零号机线稿层（白底线稿需 `mix-blend-mode:multiply`）
- 1.5.2 零号机换真 NERV 标
- 1.5.5 – 1.5.7 零号机扫描线：`body::before` 是静态横纹、`body::after` 是灯带，来回收敛三次才对齐需求，最终只留蓝色灯带
- 1.5.8 零号机行内代码改成浅蓝底深蓝字（对比度 9.4:1）

## 1.4.x

- 1.4.0 改为可发布的 npm 包：`license`/`repository`/`engines`/`files`/`publishConfig`
- 新增 `一键安装.cmd` / `卸载.cmd` / `使用说明.txt` / `install-mac.command`
- 打包 win / mac 两个 zip

## 1.2.0

- 开机动画改为直接播放源仓库的 WebGL 序列（22 个文件原样搬入 `client/intro/`）
- 动画里的 OpenAI 结环换成 DeepSeek Harness 鲸鱼矢量 mark（取自客户端 DOM 中 `FishLogo` 的 path）
- 配色从冷蓝灰改为源仓库的暖黑系
- 工作台右侧加明日香线稿
- 修复：`await audio.play()` 在无声卡环境永不 resolve，导致序列卡在第 0 帧 → 改为不阻塞 + 挂钟回退

## 1.0.0

- 首个版本：二号机皮肤（红橙配色、工业控制台侧栏、扫描灯带、开机动画、`Ctrl+Alt+U` 开关）
