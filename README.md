# DSH EVA 皮肤合集 · 经典版 v2.1.7（二号机 / 零号机 / 初号机 / 八号机）

DeepSeek Harness 桌面客户端的原生皮肤插件：**一个插件，四套皮肤**，可在应用内随时切换，随时切回默认主题。

不修改 DSH 安装目录、不替换 `app.asar`、不需要独立启动器——皮肤就是 DSH 里的一个插件，从 DSH 桌面图标启动即生效。

> 本页是 **2.x 经典版**（旧版界面）的说明。喜欢旧界面的用户可以随时回退到这一版；想用三标签控制台、MAGI 遥测等新功能，请安装 **3.x 重构版**。两者的对比和切换方法见下方「版本选择」。

---

## 版本选择：经典版 2.1.7 与重构版 3.0.1

|  | 经典版 `2.1.7` | 重构版 `3.0.1` |
| --- | --- | --- |
| 界面 | 2.x 原版界面：四套皮肤 + 输入框左侧切换胶囊 + 原版 iframe 开机动画 | 三标签胶囊控制台、MAGI 遥测、活动限界电池、原创 3D/2D 开机动画 |
| DSH 兼容范围（`engines.dsh`） | `>=0.2.0-rc.1 <0.3.0-0 \|\| >=0.3.0-rc.4 <0.4.0-0` | `^0.3.0-rc.3` |
| 适合 | DSH 0.2.x 用户；喜欢旧界面的 DSH 0.3 用户 | DSH 0.3 用户 |
| 开关皮肤 / 重播动画 | `Ctrl+Alt+U` / `Ctrl+Alt+J` | `Ctrl+Alt+U` / `Ctrl+Alt+J` |

两个版本是同一个 npm 包 `dsh-eva-skins` 的不同版本，同一个 profile 里只会保留一个。`2.1.6` 及更早版本不支持 DSH 0.3，请不要用它们回退。

### 切换版本（npm，推荐）

先**彻底退出 DSH**，再用 **DSH Desktop 随附的 `dsh` 命令**执行（单独安装的 npm 版 CLI 不能管理 `desktop` profile）：

```bash
# 回退经典版
dsh plugin --profile desktop add dsh-eva-skins@2.1.7

# 升级重构版
dsh plugin --profile desktop add dsh-eva-skins@3.0.1
```

- **一定要写版本号**。不带版本号的 `add dsh-eva-skins` 不会切换已锁定的版本；卸载后再无版本号安装则会装到 npm 上的最新版（3.x）。经典版用户请始终使用 `@2.1.7`。
- Desktop 随附 CLI 的位置：Windows 为 `%LOCALAPPDATA%\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd`；macOS 为 `/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh`。
- 命令成功后重新打开 DSH。

### 切换版本（ZIP）

1. 每个版本的 ZIP **单独解压到自己的目录**（压缩包内的顶层目录已带版本号，如 `dsh-eva-skins-2.1.7/`、`dsh-eva-skins-3.0.1/`）。不要解压覆盖到旧版目录，新旧文件混在一起会出错。
2. 彻底退出 DSH，在目标版本目录里运行 `一键安装.cmd`（macOS：`bash install-mac.command`）。
3. ZIP 安装在 profile 里记录的是指向该目录的 `link:`。**正在使用的那个目录不要删除或移动**；切换到另一版本并确认正常后，才可以删除不再使用的旧目录。
4. 重新打开 DSH。

> [!WARNING]
> **从 ZIP / 本地目录（`link:`）安装改为 npm 版本号安装前，先备份该目录。** 隔离实测（DSH 0.3.0-rc.5 随附 pnpm 11.28.5，Windows）：在 link 安装之后执行 `add dsh-eva-skins@<版本>`，即使先执行过 `remove`，pnpm 也会清空原 link 指向的目录；用 ZIP 在版本之间切换（link → link）和安装 `.tgz` 不会删除文件。用 `git clone` 本地目录安装的开发者尤其注意。

### 设置迁移

- 当前选中的机体和「默认主题（关闭皮肤）」状态在两版之间保留：3.0.1 会同步维护 2.x 使用的旧存储键；从 2.1.7 再升级到 3.0.1 时，以你在 2.1.7 里最后选择的机体为准。
- 3.x 独有的设置（开机节奏、透明度、HUD 开关、预算等）在经典版中不起作用，也不会被经典版删除；升级回 3.0.1 后沿用之前保存的值。不能保证所有新版设置都能在旧版中使用。
- 切换版本**不需要、也不要清空整个 profile**。

---

## 预览

**开机动画**（约 20 秒，可 Esc 跳过，可 Ctrl+Alt+J 重播）

![开机动画](docs/boot.jpg)

**四套皮肤的工作台**

![四套皮肤](docs/skins.jpg)

**切换皮肤**：点输入框左侧的胶囊

![切换菜单](docs/switcher.jpg)

---

## 版权声明（请先读这一段）

> 代码以 MIT 授权；EVA 素材与随包第三方组件的授权边界见 [NOTICE.md](NOTICE.md)。

**代码**（`lib/`、`client/client.js`、安装脚本）以 MIT 许可发布。

**图像与音频素材不在此许可范围内**：`EVANGELION`、`NERV`、`EVA` 机体与角色形象（明日香 / 绫波丽 / 碇真嗣 / 真希波）版权归 **khara** 所有。本仓库把它们**作为粉丝创作一并分发**，未取得授权，作者不对这些素材主张任何权利，也**不用于任何商业用途**。若版权方提出异议，相关素材会立即下架。介意版权的话，可按文末「替换素材」换成中性占位图，代码与全部交互逻辑不受影响。

---

## 一、安装

### 方式 A：zip（推荐，最简单）

到 [Releases](../../releases) 下载对应平台的包：

| 平台 | 文件 | 装法 |
| --- | --- | --- |
| Windows | `dsh-eva-skins-2.1.7.zip` | 解压到独立目录后**双击 `一键安装.cmd`** |
| macOS | `dsh-eva-skins-2.1.7-mac.zip` | 解压到独立目录后 `bash install-mac.command` |

Windows 安装脚本只调用 DSH Desktop 随附的 `dsh plugin` 命令；找不到命令或命令失败时会显示退出码并停止，不会再直接改写 profile 或删除插件目录。

**装完必须彻底退出 DSH**（任务栏图标右键退出，或任务管理器结束 `DeepSeek Harness.exe`），再重新打开。只关窗口不算。

### 方式 B：从仓库直接装（免下载 zip）

```bash
git clone https://github.com/Iris-change/dsh-eva-skins.git
dsh plugin --profile desktop add ./dsh-eva-skins
```

或者不放命令，把仓库地址丢给 DSH 里的 agent：「帮我把这个皮肤装上」。

> 本地路径方式在 profile 里记的是 `link:` 软链 —— 这个文件夹删了，皮肤就失效。想长期用建议留着它，或者走方式 A。

### 方式 C：npm

经典版请始终带上版本号：

```bash
dsh plugin --profile desktop add dsh-eva-skins@2.1.7
```

装完**彻底退出 DSH 再打开**（关窗口不算退出）。不带版本号的 `add dsh-eva-skins` 在全新安装时会装到 npm 最新版（3.x 重构版）。

### 更新到新版本

**皮肤不会自动更新**，要有意识地手动跑一次。经典版的胶囊菜单只提示 2.x 范围内的更新，不会把你引向 3.x。

⚠️ 注意：**不带版本号的 `add` 不会升级**，profile 里已经把版本号钉死了。切换版本请写明目标版本，见上方「版本选择」：

```bash
dsh plugin --profile desktop add dsh-eva-skins@2.1.7   # 经典版
dsh plugin --profile desktop add dsh-eva-skins@3.0.1   # 重构版
```

改完同样要**彻底退出 DSH 再打开**。

### DSH 兼容性

`dsh-eva-skins@2.1.7` 支持原有的 DSH `0.2.x` 范围，以及 DSH `0.3.0-rc.4` 起始的 `0.3.x` 版本线。DSH 会根据插件的 `engines.dsh` 拒绝不兼容的版本。

Desktop 的 `desktop` profile 只能用 DSH Desktop 随附的 `dsh` 命令管理；单独安装的 npm CLI 不支持操作该 profile。

为什么不做自动更新：插件运行在 DSH 进程内部，替换自己的文件必须重启应用；宿主目前没有提供「插件自更新」接口；而且让一个界面插件自动下载并执行新代码，也不适合默认打开。

### 让 agent 帮你装

也可以直接把仓库地址丢给 DSH 里的 agent：「帮我把这个皮肤装上」。它会执行 `dsh plugin add`。前提是给会话**完全访问**权限（安装要写 `~/.dsh/profiles/desktop/`，工作区之外的写入在 `workspace-write` 模式下会被拒绝）。

---

## 二、切换皮肤

装好后，**输入框左侧**会出现一个胶囊按钮：

```
● UNIT-02 ▾
```

点开是一个列表，四选一（外加「默认主题」）：

| 皮肤 | 机体 | 配色 |
| --- | --- | --- |
| `ASUKA · UNIT-02` | 二号机 | 红橙 |
| `REI · UNIT-00` | 零号机 | 白蓝 |
| `SHINJI · UNIT-01` | 初号机 | 紫绿 |
| `MARI · UNIT-08` | 八号机 | 粉绿 |
| `默认主题` | — | 回到 DSH 原生外观 |

**快捷键**

| 组合 | 作用 |
| --- | --- |
| `Ctrl + Alt + U` | 开 / 关皮肤 |
| `Ctrl + Alt + J` | 重播开机动画（2.1.7 起；原 `Ctrl + Alt + B` 留给 DSH 宿主） |
| `Esc` | 跳过开机动画 |

**控制台 API**

```js
window.unit02Skin.setSkin("rei")   // "off" | "asuka" | "rei" | "shinji" | "mari"
window.unit02Skin.replayBoot()
window.unit02Skin.openPicker()
```

选择会存进 `localStorage`，下次启动保持一致。

---

## 三、开机动画

每套皮肤都有自己的开机序列（`EVANGELION-02 / 00 / 01 / 08`）：系统唤醒 → LCL 注入 → 同步率 → 驾驶员确认卡 → 转场到工作台。

- 时长约 20 秒，中间在 13.3 秒处**定格等确认**，点「驾驶员确认，开始同步」继续
- 右下角「进入工作台」或 `Esc` 可直接跳过
- 每次重新打开应用播一次；20 分钟内刷新页面不重复播放
- 动画里的日文播报来自 `media/**/voice.wav`，默认开启；无声卡环境会自动回退到挂钟计时

---

## 四、已知限制

1. **窗口标题栏改不了**。右上角 `— □ ✕` 那条是 Electron 主进程绘制的 `titleBarOverlay`，颜色写在 exe 里，插件的 CSS 触碰不到。缓解方式：页面顶部有一条 2px 的皮肤色细线做衔接。
2. **`Ctrl+R` 不一定能重载**。本版本应用菜单未绑定重载快捷键；改完皮肤请彻底退出再启动。
3. **macOS 安装脚本未在真机验证**。`install-mac.command` 里的 DSH 路径按 Windows 版结构推断，并带 `command -v dsh` 兜底；报 `not found` 请在 Issue 里附上 `ls /Applications` 的结果。
4. **经典版不再新增功能**。三标签控制台、MAGI 遥测、活动限界电池、开机节奏等只在 3.x 重构版提供。

---

## 五、目录结构

```
dsh-eva-skins/
├── package.json          插件身份（name / dsh.bundle / dsh.client / files）
├── cordis.patch.yml      装进 DSH 的入口，只有一条 insert
├── lib/index.js          host 侧：为四套动画各注册一条静态路由
├── client/
│   ├── client.js         主题 token、侧栏、边框、胶囊、菜单、iframe 壳
│   ├── intro/            二号机素材（25 个文件）
│   ├── intro-rei/        零号机素材（31）
│   ├── intro-shinji/     初号机素材（26）
│   └── intro-mari/       八号机素材（27）
├── 一键安装.cmd / 卸载.cmd / 使用说明.txt
├── install-mac.command / uninstall-mac.command
└── README.md / LICENSE / .gitignore
```

四套皮肤共用一个 `client.js`：它读当前皮肤 id，加载对应的动画 iframe（`/unit02-intro/` `/rei-intro/` `/shinji-intro/` `/mari-intro/`），再把 CSS 变量与装饰层切过去。**不是四个插件**，所以不会出现四份样式互相覆盖。

新增一套皮肤的改动点在 `client.js`：`SKIN_IDS`、`SKINS`、`INTRO_SRC`、CSS 块、`lib/index.js` 的 `MOUNTS` —— 五处。

---

## 六、卸载

```bash
dsh plugin --profile desktop remove dsh-eva-skins
```

或运行 `卸载.cmd` / `bash uninstall-mac.command`，然后彻底退出重开。

---

## 七、替换素材（想开源/商用时的做法）

动画按目录读图，替换同名文件即可，不需要改代码：

| 文件 | 用途 |
| --- | --- |
| `client/intro*/media/pilot/*.png` | 确认卡上的驾驶员头像 |
| `client/intro*/media/pilot/*lineart*.png` | 工作台右侧的人像线稿 |
| `client/intro*/media/eva/nerv-mark.svg` | 侧栏与动画里的 NERV 叶标 |
| `client/intro*/media/audio-*/voice.wav` | 开机播报音轨 |

换成中性占位图后，这套皮肤的代码与交互逻辑可以完整保留并公开分发。

---

## 八、开发与发布

```bash
# 本地验证（不上桌面端，跑一个 web profile 观察界面）
dsh --profile web --no-open --host 127.0.0.1 --port 43137
# 输出里带 token 的 URL 直接打开

# 发布（经典版后续 2.x 补丁请用独立 dist-tag，避免覆盖指向 3.x 的 latest）
npm version patch
npm publish --tag classic
git push --follow-tags
```

`npm test` 运行 Host 路由、manifest、皮肤 API、快捷键与卸载清理回归测试；Windows 上还会用模拟 CLI 验证安装/卸载脚本（该测试不进入 npm 包）。`package.json` 的 `files` 只包含 `lib`、`client`、`cordis.patch.yml`、`README.md`、`CHANGELOG.md`、`LICENSE`、版权说明和跨平台测试，不会混进安装脚本以外的杂项。

版本历史见 [CHANGELOG.md](CHANGELOG.md)。
