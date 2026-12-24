# NOTICE · 第三方素材、字体与开源组件说明

`LICENSE` 中的 MIT 授权**仅覆盖本仓库的原创源代码**（`lib/`、`src/`、构建/测试脚本及安装卸载脚本）。本文件说明随包分发的非 MIT 美术音频素材及第三方开源组件边界。

---

## 1. EVA 相关素材（不属于 MIT）

本插件引用了《新世纪福音战士》（Neon Genesis Evangelion）的角色、机体名称与美术元素：
`EVANGELION`、`NERV`、`ASUKA`、`REI`、`SHINJI`、`MARI`、`UNIT-00 / 01 / 02 / 08`、`MAGI` 等。

上述内容的知识产权归其各自权利人（khara, inc. 及相关权利方）所有，**不在本仓库 MIT 授权范围内**。

位于 `assets/pilot/`、`assets/cinema/`、`assets/marks/`、`assets/nerv/` 下涉及官方或二次创作视觉风格的图片素材，仅以**个人、非商业的粉丝同人交流**为目的随包分发；本项目不对其主张任何权利，如权利人提出异议将立即下架移除。

若你计划公开再分发或用于其他衍生场景，请将 `assets/` 下的相关素材替换为你拥有合法权利的自有占位素材，并将代码许可与美术素材许可分开处理。

---

## 2. 随包分发的第三方开源组件与字体

以下组件及字体随本包分发（其中 `three` 经 esbuild 编译打包进懒加载产物 `lib/client.cinema.js`）：

| 组件 / 字体 | 文件位置 | 授权协议 | 版权声明 |
| --- | --- | --- | --- |
| **three** (`^0.170.0`) | 打包内置于 `lib/client.cinema.js` | MIT | Copyright © 2010–2024 three.js authors |
| **DSEG7 Classic** (`DSEG7Classic-BoldItalic.ttf`) | `assets/fonts/DSEG7Classic-BoldItalic.ttf`（完整协议见 `assets/fonts/OFL-DSEG.txt`） | SIL Open Font License 1.1 | Copyright © 2017 keshikan (http://www.keshikan.net), with Reserved Font Name "DSEG" |
| **Barlow Condensed** (`600` / `700`) | `assets/fonts/barlow-condensed-600.woff2`、`assets/fonts/barlow-condensed-700.woff2` | SIL Open Font License 1.1 | Copyright © 2017 The Barlow Project Authors (Jeremy Tribby) |
| **Share Tech Mono** (`400`) | `assets/fonts/share-tech-mono-400.woff2` | SIL Open Font License 1.1 | Copyright © 2012 Carrois Type Design |
| **Unit02 Mincho Black** | `assets/fonts/unit02-mincho-black.woff2` | SIL Open Font License 1.1 | 各自字体作者 |
| **日语系统播报音轨** | `assets/audio/voice.mp3`（时间轴 `assets/audio/timeline.json`） | TTS 合成音频 | 见下说明 |

`assets/audio/voice.mp3` 是通过 Microsoft Edge TTS（`ja-JP-NanamiNeural`）在本地合成并转码的系统状态播报音，不含任何第三方商业音乐或原作录音；使用时请遵守对应 TTS 服务条款。

Windows / macOS ZIP 安装包额外在 `node_modules/` 中附带 Host 运行依赖（npm 包不附带，由包管理器安装），各目录内保留原始 `LICENSE`：

| 组件 | 文件位置（仅 ZIP） | 授权协议 |
| --- | --- | --- |
| **@deepseek-ai/schemastery** (`~3.18.5`) | `node_modules/@deepseek-ai/schemastery/` | MIT |
| **@deepseek-ai/cosmokit** | `node_modules/@deepseek-ai/cosmokit/` | MIT |
| **@standard-schema/spec** | `node_modules/@standard-schema/spec/` | MIT |

---

## 3. 与本插件无关的商标

`DeepSeek`、`DeepSeek Harness` 属其各自权利人所有。本项目为社区第三方外观与遥测增强插件，与官方无隶属或背书关系。
