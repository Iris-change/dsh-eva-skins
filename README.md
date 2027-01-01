# DSH EVA 皮肤合集 v3.0.4（二号机 / 零号机 / 初号机 / 八号机）

为 DeepSeek Harness 桌面客户端提供四套深色 NERV 机体主题、四幕开机动画、顶栏 MAGI 遥测与活动限界电池。点输入框下方的胶囊即可切换主题、调整参数或恢复默认外观。

**v3.0.4 适配 DeepSeek Harness 0.4（兼容 DSH 0.3 / 0.4）**：扩展 `engines.dsh` 至 `^0.3.0-rc.3 || ^0.4.0-rc.1`，兼容 Cordis 4.3 关联服务键 `remote:account` 与 `@deepseek-ai/schemastery` 3.21+，并补齐 0.4 侧栏色阶 token；完整保留 v3.0.3 的**按角色经典 LCL 橙色注入开关**与 v3.0.2 的 **MAGI 战术输入终端**。

[下载 Windows 版](https://github.com/Iris-change/dsh-eva-skins/releases/download/v3.0.4/dsh-eva-skins-3.0.4.zip) · [下载 macOS 版](https://github.com/Iris-change/dsh-eva-skins/releases/download/v3.0.4/dsh-eva-skins-3.0.4-mac.zip) · [下载 3.0.4 安装包（.tgz）](https://github.com/Iris-change/dsh-eva-skins/releases/download/v3.0.4/dsh-eva-skins-3.0.4.tgz) · [版本记录](https://github.com/Iris-change/dsh-eva-skins/blob/v3.0.4/CHANGELOG.md)

## 升级到 DSH 0.4 后，旧皮肤提示不兼容？

旧版被拒载时不会显示胶囊。**不用先启用旧版，也不用豁免版本检查。** 如果刚安装 DSH Desktop，从未启动过，请先打开一次完成初始化，再彻底退出。

GitHub 和 [npm](https://www.npmjs.com/package/dsh-eva-skins?activeTab=versions) 单独发布。如果 npm 只列出 3.0.3 或安装 3.0.4 报找不到版本，请按原安装方式升级：

- **ZIP 或本地目录安装**：下载[对应平台的 ZIP](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v3.0.4)，解压到新目录，不覆盖旧目录。**彻底退出 DSH**，在新目录中双击 `一键安装.cmd`（Windows）或运行 `bash install-mac.command`（macOS）。请保留新目录，不要直接切换到 npm 或 `.tgz`，以免损坏原来的链接目录。
- **npm 安装或首次安装**：从 [v3.0.4 发布页](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v3.0.4) 下载 `dsh-eva-skins-3.0.4.tgz`（不是 Source code），保存在固定位置，不要解压。彻底退出 DSH，用桌面版随附的 `dsh` 执行下列命令，把引号内的内容换成文件的**绝对路径**：

  ```bash
  dsh plugin --profile desktop add "/path/to/dsh-eva-skins-3.0.4.tgz"
  ```

  本地包以 `file:` 路径记录，后续重装依赖可能还需要该文件。下次更新请手动换包，不能依赖 npm 版本列表。

重新打开 DSH，在「插件」里确认 `dsh-eva-skins` 版本和启用状态。升级会保留原来的停用选择。

---

## 版本选择与回退

| 版本与下载 | 适合谁 | DSH 兼容范围（`engines.dsh`） |
| --- | --- | --- |
| [3.0.4 最新版](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v3.0.4) | 适配 DSH 0.3 / 0.4 + 新装甲输入框 + 按角色经典 LCL 橙色注入 + 三标签控制台与顶栏遥测 | `^0.3.0-rc.3 \|\| ^0.4.0-rc.1` |
| [3.0.1 原输入框版](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v3.0.1) | DSH 0.3 用户恢复旧版简约输入框，保留 3.x 控制台与开机动画 | `^0.3.0-rc.3` |
| [2.1.7 经典版](https://github.com/Iris-change/dsh-eva-skins/releases/tag/v2.1.7) | 使用 DSH 0.2.x / 0.3.x 且偏好经典界面与开机动画 | `>=0.2.0-rc.1 <0.3.0-0 \|\| >=0.3.0-rc.4 <0.4.0-0` |

三个版本共用 npm 包名 `dsh-eva-skins`，同一个 profile 只保留一个版本。DSH 0.4 请使用 `3.0.4` 及以上版本；`2.1.6` 及更早版本不支持 DSH 0.3 / 0.4。

> [!WARNING]
> **用 ZIP 或本地目录安装过？切换到 npm 前先备份原目录。** 在 Windows 的 DSH 0.3.0-rc.5 和随附的 pnpm 11.28.5 上实测，从 `link:` 切到 npm 版本号安装可能清空原目录，即使先执行过 `remove`。建议继续用 ZIP 在独立目录间切换，尤其要保护本地源码。

### 切换版本（npm 已发布目标版本时）

先**彻底退出 DSH**，再用 **DSH Desktop 随附的 `dsh` 命令**。下面三条只执行目标版本对应的一条。

```bash
# 仅当 npm 已有 3.0.4 时
dsh plugin --profile desktop add dsh-eva-skins@3.0.4

# 恢复旧版简约输入框（仅 DSH 0.3）
dsh plugin --profile desktop add dsh-eva-skins@3.0.1

# 回退经典版（仅 DSH 0.2 / 0.3）
dsh plugin --profile desktop add dsh-eva-skins@2.1.7
```

- **一定要写版本号**。不带版本号的 `add dsh-eva-skins` 不会切换已锁定的版本。
- 不要使用 npm 全局安装的 `dsh` 管理 `desktop`。Windows 默认位置为 `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`；macOS 为 `/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh`。自定义安装时请换成实际安装目录。
- 命令成功后重新打开 DSH。

### 切换版本（ZIP）

1. 从上表下载目标版本的 ZIP，**单独解压到自己的目录**（如 `dsh-eva-skins-3.0.4/`）。不要覆盖旧版目录。
2. 彻底退出 DSH，在目标版本目录里运行 `一键安装.cmd`（macOS：`bash install-mac.command`）。
3. ZIP 安装在 profile 里记录的是指向该目录的 `link:`。**正在使用的那个目录不要删除或移动**；切换到另一版本并确认正常后，才可以删除不再使用的旧目录。
4. 重新打开 DSH。

### 设置迁移

- 3.0.x 各版本共用设置。从 2.1.7 返回 3.x 时，沿用你在经典版里最后选择的机体或「默认主题（OFF）」，并写回 DSH「设置 → 通用」。
- 3.x 独有的设置（开机节奏、透明度、HUD 开关、预算等）在经典版中不起作用。回到 3.x 后仍可沿用。
- 切换版本**不需要、也不要清空整个 profile**。

---

## v3.0 核心亮点

- **四套通透深色 EVA 机体工作台**：保留 100% 原版驾驶员头像与右侧人物线稿，叠加 NERV 总部工程蓝图与可调 CRT 扫描线，零号机升级为通透深海战术蓝，四套机体各具专属色阶与番号标牌。
- **原创 3D + 2D 四幕开机动画（懒加载）**：基于 Three.js + Canvas 2D + WebAudio 工业合成音效与共享日语系统播报重制，内置四档防疲劳节奏（`完整剧场版` / `4s 极速` / `每日首次` / `关闭`），开机动画作为 `lib/client.cinema.js` 按需懒加载，不拖慢常规工作台渲染。
- **顶栏 NERV 遥测胶囊 + 作战资源驾驶舱**：
  - 顶栏常驻紧凑遥测胶囊 `[◈◈◈ MAGI 42.6% · HIT 86% · ¥33.40 ▾]`，点击展开五大遥测模块；
  - **上下文占用 · MAGI**：直读 DSH `contextPressure` 与 `contextBreakdown`（系统提示 / 工具定义 / 对话历史三段占比），支持 `CTX%` / `SYNC%` 一键切换，75% 提示 `/compact` 压缩，70% 警戒 / 90% 临界自动变色；
  - **缓存命中率 · LCL 循环**：直读 `tokenUsage` 四桶互斥数据，展示会话平均命中率、本轮命中率以及按模型单价表计算的等效节省 Token 与费用；
  - **剩余额度 · 活动限界**：可选注入官方 `remote:account`（兼容 0.3 `remote.account`）与 `accountUi`，登录时直读实时钱包与赠金余额（标注 `LIVE QUOTA`）；未登录或使用第三方 API 时诚实降级为 `LOCAL BUDGET` 本地预算模式（预算为 0 时诚实隐藏百分比，绝不虚构额度）；
  - **跨会话本地账本 & 作战履历**：按本地日期与月份分桶、采用单调水位差值去重，支持本会话 / 今日 / 本月切换、导出 JSON、二次确认清零，以及近 12 轮堆叠柱状波动微图与模型调用分布。
- **对话台左下角三标签胶囊浮窗**：1 秒直达「机体与模式」「资源与额度」「战术微调」，并与 DSH 原生「设置 → 通用」双向实时持久化同步。
- **共享资源**：四套皮肤通过 `/eva-skins-assets` 加载同一套资源，支持认证和协商缓存。

---

## 预览

**开机动画**（支持完整版 / 4s 极速版，可 `Esc` 跳过，可 `Ctrl+Alt+J` 重播）

![开机动画](docs/boot.jpg)

**四套皮肤的工作台**

![四套皮肤](docs/skins.jpg)

**切换皮肤与战术控制台**：点击输入框左下角胶囊

![切换菜单](docs/switcher.jpg)

---

## 版权声明（请先读这一段）

> 源代码以 MIT 授权；EVA 素材、字体及随包第三方开源组件的授权边界见 [NOTICE.md](NOTICE.md)。

**代码**（`lib/`、`src/`、构建/测试脚本及安装卸载脚本）以 MIT 许可发布。

**图像与音频素材不在此许可范围内**：`EVANGELION`、`NERV`、`EVA` 机体与角色形象（明日香 / 绫波丽 / 碇真嗣 / 真希波）版权归 **khara** 所有。本仓库把它们**作为粉丝创作一并分发**，未取得授权，作者不对这些素材主张任何权利，也**不用于任何商业用途**。若版权方提出异议，相关素材会立即下架。介意版权的话，可按文末「替换素材」换成中性占位图，代码与全部交互逻辑不受影响。

---

## 一、安装

3.0.4 面向 DSH Desktop 0.3 / 0.4，声明兼容范围为 `^0.3.0-rc.3 || ^0.4.0-rc.1`，使用宿主提供的 React 和 React DOM `^19.3.1`。DSH 0.2 用户请使用经典版 `2.1.7`。

安装前请至少启动一次 DSH Desktop 以初始化 `desktop`，然后彻底退出。下列命令中的 `dsh` 均指桌面版自带的命令。

> ⚠️ **防冲突提醒**：若本机此前安装并启用了另一款 EVA 主题插件（如 `dsh-theme-eva`），请先在 DSH「设置 → 插件」或 `~/.dsh/profiles/desktop/cordis.patch.yml` 中禁用其中一个，**避免两套 EVA 主题同时开启造成样式叠加**。

### 方式 A：zip（推荐，最简单）

到 [Releases](https://github.com/Iris-change/dsh-eva-skins/releases) 下载对应平台的压缩包。**安装前请彻底退出 DSH**（Windows 任务栏图标右键退出；macOS 按 `Cmd+Q`），仅关闭窗口不够。

| 平台 | 文件 | 装法 |
| --- | --- | --- |
| Windows | `dsh-eva-skins-3.0.4.zip` | 解压到独立目录后**双击 `一键安装.cmd`** |
| macOS | `dsh-eva-skins-3.0.4-mac.zip` | 解压到独立目录后终端执行 `bash install-mac.command` |

ZIP 内已附带 Host 运行所需的 `@deepseek-ai/schemastery` 及其依赖（`node_modules/`），请整体保留解压目录。

若 macOS 脚本调用了全局 `dsh`，提示不能管理 `desktop`，请在解压目录内指定桌面版命令的位置后重试（自定义安装请替换路径）：

```bash
PATH="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin:$PATH" bash install-mac.command
```

安装成功后重新打开 DSH，核对「插件」中的版本和启用状态。

### 方式 B：从仓库直接装（免下载 zip）

仓库不含依赖。先在克隆目录安装 Host 依赖，再用桌面版 CLI 添加该目录（将示例路径换成实际绝对路径）：

```bash
git clone https://github.com/Iris-change/dsh-eva-skins.git
cd dsh-eva-skins
npm ci --omit=dev --ignore-scripts
dsh plugin --profile desktop add "/path/to/dsh-eva-skins"
```

> 本地目录和 ZIP 安装都会记录指向安装目录的 `link:` 链接。请勿删除或移动该目录。

### 方式 C：npm 或本地安装包

先查看 [npm 版本列表](https://www.npmjs.com/package/dsh-eva-skins?activeTab=versions)，有目标版本时使用上面的 npm 命令；没有时按文首说明下载 GitHub 发布的 `.tgz`。**DSH 0.4 不支持仅适配 0.3 的旧皮肤。**

### 更新到新版本

**皮肤不会自动安装更新。** 3.0.4 及之前的版本只检查 npm，可能不会提示 GitHub 新版。新版胶囊会查询 npm 和 GitHub Releases 的公开版本信息，完整结果缓存 6 小时。出现红点时，打开「机体与模式」：

- GitHub 版本较新：打开对应的发布页，先核对 DSH 兼容范围，再下载所需安装包。
- npm 已发布同版或更新版：npm 用户可复制带确切版本的升级命令。ZIP 或本地目录用户请在 [Releases](https://github.com/Iris-change/dsh-eva-skins/releases) 核对版本；若还没有对应的 ZIP，请等待发布，不要改用 npm 命令。

来源不可用时，5 分钟内不重复自动查询外网。GitHub 暂时失联时可沿用 6 小时内查到的发布页；npm 失联时不沿用上次的复制命令。没有红点不代表所有来源都已检查成功。

### 让 Agent 帮你装

也可以把发布页链接和原安装方式发给 DSH 里的 Agent，请它先核对兼容范围和安装来源，再按插件管理工具的提示操作。无需手动修改 profile。

---

## 二、工作台操作与作战资源驾驶舱

### 1. 左下角三标签胶囊浮窗

装好后，**输入框左侧**会出现胶囊按钮：

```text
● UNIT-02 ▾
```

点开浮窗包含三个标签页：

- **机体与模式**：4 套机体卡片（原版真实驾驶员头像 + 专属四色番号）+ `默认主题 (OFF)` 一键还原，附带 4 项快捷战术动作（`⚡ 400%暴走` / `▶ 重播开机` / `⏩ 4s极速` / `🔊 音效开`）及版本更新提示：

| 皮肤 ID | 机体 | 视觉风格 |
| --- | --- | --- |
| `asuka` | 二号机 · 明日香 (`UNIT-02`) | 深绯炭铁 × 炽橙警示 |
| `rei` | 零号机 · 绫波丽 (`UNIT-00`) | 深海战术蓝 × 冰蓝荧光 |
| `shinji` | 初号机 · 碇真嗣 (`UNIT-01`) | 深紫暗铁 × 生物荧光绿 |
| `mari` | 八号机 · 真希波 (`UNIT-08`) | 深莓暗紫 × 霓虹粉绿 |
| `off` | 默认主题 (`OFF`) | 完整归还 DSH 原生外观与品牌 |

- **资源与额度**：与顶栏共用同一套 NERV 作战资源驾驶舱；即使在微调中关闭顶栏 MAGI 胶囊，这里仍持续采集并展示实时数据。
- **战术微调**：人物线稿透明度（0–50%）、NERV 蓝图浓度（0–100%）、CRT 扫描线强度（0–100%）实时滑块，开机四档节奏，按角色独立的经典 **LCL 橙色注入**开关（`全员` / `00` / `01` / `08`，`02` 明日香默认为橙色），以及 9 项 HUD / 音效独立开关，全部与 DSH「设置 → 通用」双向持久化同步。

### 2. 顶栏遥测胶囊与活动限界电源

- **MAGI 遥测胶囊**：显示三颗 MAGI 核心灯、上下文占用 / 同步率、LCL 缓存命中率（`HIT%`）及实时余额 / 本地预算余量；点击在顶栏正下方展开完整驾驶舱，支持自定义单价表、预算上限、导出 JSON 与二次确认清零本地账本。
- **活动限界 / 内部电源**：AI 运行期间读取 DSH 真实回合起始时间戳，通过 `DSEG7` 数码管实时计时并驱动分段电量槽，切换会话不重置。
- **400% 暴走联动**：可在胶囊一键手动开启，也可随高档位推理强度自动联动。

### 3. 快捷键与控制台 API

| 快捷键 | 作用 |
| --- | --- |
| `Ctrl + Alt + U`（macOS：`Control + Option + U`） | 开 / 关皮肤 |
| `Ctrl + Alt + J`（macOS：`Control + Option + J`） | 重播开机动画 |
| `Esc` | 跳过开机动画 |

控制台调试句柄（`window.dshEvaSkins` 与向后兼容别名 `window.unit02Skin` 完全等价）：

```js
window.dshEvaSkins.setSkin("rei")         // "off" | "asuka" | "rei" | "shinji" | "mari"
window.dshEvaSkins.openPicker("telemetry") // "units" | "telemetry" | "tune"
window.dshEvaSkins.openTelemetry()         // 展开顶栏作战资源驾驶舱
window.dshEvaSkins.getTelemetry()          // 读取当前实时遥测与账本快照
window.dshEvaSkins.refreshAccount()        // 立即刷新官方实时账户余额
window.dshEvaSkins.replayBoot("fast")      // "full" | "fast"
window.dshEvaSkins.setBerserk(true)        // 切换 400% 暴走视觉态
window.dshEvaSkins.checkUpdate(true)       // 跳过缓存，检查 npm 与 GitHub 最新正式版
```

---

## 三、开机动画

每套机体均配备专属色阶、背景切层、翼展面板与日语播报（`EVANGELION-02 / 00 / 01 / 08`）：

- **四档防疲劳节奏**：`完整剧场版`（含驾驶员同步确认卡）、`4s 极速启动`、`每日首次自动播放`、`关闭自动播放`（仍可随时手动重播）。
- 确认卡默认停在同步率 ~94% 等待点击冲刺至 100%，也可在微调中勾选「1.2s 自动确认」。
- 右下角「进入工作台 ↗」或按 `Esc` 可随时跳过；无声卡环境下自动回退挂钟时钟，永不卡死。

---

## 四、已知限制

1. **窗口原生标题栏无法着色**：Windows 右上角 `— □ ✕` 区域由 Electron 主进程 `titleBarOverlay` 绘制，插件 CSS 无法触及；顶部保留 2px 机体主色封边作为视觉衔接。
2. **安装 / 升级需彻底退出重开**：桌面端未暴露插件热重装命令，变更插件版本后请完全退出进程再启动。
3. **macOS 脚本尚未在真机全面实测**：`install-mac.command` / `uninstall-mac.command` 已内置 PATH、常见安装目录与 Spotlight (`mdfind`) 多层查找，如提示找不到 DSH，欢迎在 Issue 中附上 `ls /Applications` 输出。
4. **请勿与 `dsh-theme-eva` 同时启用**：两套 EVA 主题均会改写全局视觉 token 与装饰层，同时开启可能产生叠层干扰。

---

## 五、目录结构

```text
dsh-eva-skins/
├── package.json            插件元数据（exports / dsh.bundle / dsh.client / files）
├── cordis.patch.yml        DSH 入口 patch（单条 insert）
├── lib/
│   ├── index.js            Host 侧：Config 声明、/eva-skins-assets 安全静态路由、/eva-skins-version
│   ├── client.js           预编译客户端主包（工作台主题 + 三标签胶囊 + NERV HUD + 遥测驾驶舱）
│   └── client.cinema.js    预编译懒加载开机动画 chunk（内置 Three.js + 2D HUD + WebAudio 音效）
├── assets/
│   ├── audio/              共享日语播报 voice.mp3 与时间轴 timeline.json
│   ├── cinema/             四套机体开机动画切层（WebP）
│   ├── fonts/              DSEG7 / Barlow Condensed / Share Tech Mono / Unit02 Mincho 及 OFL 协议
│   ├── marks/              DSH 与四机体 NERV 叶标（SVG）
│   ├── nerv/               NERV 工程蓝图、A10 神经图与东京-3 标识
│   └── pilot/              四位驾驶员原版头像与工作台线稿（WebP）
├── src/                    源码（shared / client / cinema，不进入 npm 发布包）
├── scripts/                esbuild 构建脚本与本地浏览器预览台（不进入 npm 发布包）
├── tests/                  node --test 回归测试（不进入 npm 发布包）
├── 一键安装.cmd / 卸载.cmd / install.ps1 / uninstall.ps1 / 使用说明.txt
├── install-mac.command / uninstall-mac.command / README-mac.txt
└── README.md / NOTICE.md / CHANGELOG.md / LICENSE
```

---

## 六、卸载

```bash
dsh plugin --profile desktop remove dsh-eva-skins
```

或在解压目录双击 `卸载.cmd`（macOS 运行 `bash uninstall-mac.command`），然后彻底退出并重新打开 DSH 即可恢复默认外观。

---

## 七、替换素材（如需二次开源分发）

所有视觉与音频素材集中位于 `assets/` 目录，按同名同格式替换即可，无需修改业务代码：

| 文件路径 | 用途 |
| --- | --- |
| `assets/pilot/*-avatar.webp` | 胶囊切机体卡片与确认卡上的驾驶员头像 |
| `assets/pilot/*-lineart.webp` | 工作台右侧人物线稿装饰层 |
| `assets/marks/nerv-*.svg` | 侧栏品牌与开机动画中的 NERV 标识 |
| `assets/cinema/*.webp` | 四幕开机动画背景、翼展与 MAGI 切层 |
| `assets/audio/voice.mp3` | 共享开机日语系统播报音轨 |

---

## 八、开发、测试与发布

```bash
# 安装锁定的开发依赖
npm ci

# 1. 构建预编译产物（lib/client.js + lib/client.cinema.js + 预览台 bundle）
npm run build

# 2. 运行全套回归测试（含宿主路由、主题切换和卸载、多会话遥测）
npm test

# 3. 启动本地交互预览台（开机动画 + 工作台与遥测驾驶舱）
npm run preview
# 访问 http://127.0.0.1:43210/scripts/harness/cinema.html
# 或   http://127.0.0.1:43210/scripts/harness/workbench.html

# 4. 审计最终 npm 发布包体积与文件清单
npm pack --dry-run
```

`package.json` 的 `files` 白名单包含 `NOTICE.md`、`lib`、`assets`、`cordis.patch.yml`、`README.md`、`CHANGELOG.md`、`LICENSE`。npm 会自动附带 `package.json`。

完整版本演进记录见 [CHANGELOG.md](CHANGELOG.md)。
