DeepSeek Harness · EVA 皮肤合集 · 重构版 3.0.1（macOS）

1. 解压到单独的文件夹（附带运行所需的 node_modules，请整体保留），终端里执行：  bash install-mac.command
2. 出现安装完成后，Cmd+Q 彻底退出 DeepSeek Harness
3. 重新打开：
   - 输入框左侧出现 ● UNIT-02 ▾ 三标签胶囊（切换四套机体 / 查看资源与额度 / 战术微调）
   - 顶栏右侧出现 MAGI 遥测胶囊（上下文占用 / 缓存命中率 / 余额或预算）与活动限界电量表
   - 快捷键：Control+Option+U 开关皮肤，Control+Option+J 重播开机动画

卸载：  bash uninstall-mac.command

版本选择：
   经典版 2.1.7：2.x 原版界面，支持 DSH 0.2.x 与 DSH 0.3.0-rc.4 起的 0.3.x
   重构版 3.0.1：三标签控制台 / MAGI 遥测 / 新开机动画，仅支持 DSH 0.3
切换版本（先 Cmd+Q 退出 DSH，用 DSH 自带的 dsh 命令，一定要写版本号）：
   dsh plugin --profile desktop add dsh-eva-skins@2.1.7   # 经典版
   dsh plugin --profile desktop add dsh-eva-skins@3.0.1   # 重构版
   自带命令位置：/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh
zip 安装：每个版本解压到单独文件夹，不要覆盖旧文件夹；正在使用的文件夹不要删除。
   从 zip 安装改为 npm 命令安装前，请先备份该文件夹（实测 pnpm 会清空它）。
设置：当前机体与关闭状态两版之间保留；3.0.1 独有设置在经典版不起作用。不要清空整个 profile。
注意：macOS 脚本只做过语法检查，尚未在 Mac 真机验证。

请勿与 dsh-theme-eva 同时启用，以免样式冲突。
遇到问题：把终端输出整段截图发给作者。
