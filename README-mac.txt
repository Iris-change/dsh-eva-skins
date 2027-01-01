DeepSeek Harness · EVA 皮肤合集 v3.0.4（macOS）

如果刚安装 DSH Desktop，从未启动过，请先打开一次完成初始化。

1. 解压到单独的文件夹（附带运行所需的 node_modules，请整体保留），按 Cmd+Q 彻底退出 DeepSeek Harness。
2. 终端进入解压目录，执行：  bash install-mac.command
3. 安装完成后重新打开 DSH，在「插件」核对版本并按需启用。升级会保留原来的停用选择。启用后：
   - 输入框有 MAGI 铭牌。点击装甲或钢印选择驾驶员，点击下方胶囊可查看资源与额度或微调参数。
   - 顶栏右侧出现 MAGI 遥测胶囊（上下文占用 / 缓存命中率 / 余额或预算）与活动限界电量表
   - 快捷键：Control+Option+U 开关皮肤，Control+Option+J 重播开机动画

卸载：  bash uninstall-mac.command

如果脚本误用了 npm 全局的 dsh，提示不能管理 desktop，请在解压目录中执行（自定义安装请替换路径）：
   PATH="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin:$PATH" bash install-mac.command

版本选择与回退
   3.0.4 适配 DSH 0.3 / 0.4，使用新装甲输入框并支持按角色切换经典 LCL 橙色注入。
   3.0.1 保留旧版简约输入框（仅 DSH 0.3）。2.1.7 保留经典界面（仅 DSH 0.2.x / 0.3.x）。
   https://github.com/Iris-change/dsh-eva-skins/releases
   每个 ZIP 解压到独立文件夹。先 Cmd+Q 退出 DSH，再运行目标版本的安装脚本。保留正在使用的文件夹。
   从 ZIP 切到 npm 前请先备份原目录，pnpm 可能会清空它。

DSH 0.4 拒载旧版时，不用先启用旧插件。若 npm 找不到 3.0.4，使用发布页的 macOS ZIP，按上面的步骤安装。
仅当 npm 已发布目标版本时，先 Cmd+Q 退出 DSH，用桌面版自带的 dsh 命令执行对应的一条：
   dsh plugin --profile desktop add dsh-eva-skins@3.0.4   # DSH 0.3 / 0.4
   dsh plugin --profile desktop add dsh-eva-skins@3.0.1   # 原输入框版（仅 DSH 0.3）
   dsh plugin --profile desktop add dsh-eva-skins@2.1.7   # 经典版（仅 DSH 0.2 / 0.3）
   自带命令位置：/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh
切换版本保留当前机体或关闭状态。3.x 独有设置在经典版不起作用。不要清空整个 profile。
注意：macOS 脚本只做过语法检查，尚未在 Mac 真机验证。

请勿与 dsh-theme-eva 同时启用，以免样式冲突。
如需反馈，请先遮住个人信息和访问凭据。
