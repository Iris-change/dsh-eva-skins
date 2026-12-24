$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

function Line($t) { Write-Host $t }
Line '=========================================='
Line ' DeepSeek Harness  EVA 皮肤合集'
Line ' 二号机 / 零号机 / 初号机 / 八号机'
Line '=========================================='
Line ''

# ---------- 1. 找 DSH 安装目录 ----------
$roots = @(
  (Join-Path $env:LOCALAPPDATA 'Programs'),
  $env:ProgramFiles,
  ${env:ProgramFiles(x86)},
  $env:ProgramW6432,
  (Join-Path $env:USERPROFILE 'AppData\Local\Programs'),
  'D:\',
  'C:\'
) | Where-Object { $_ -and (Test-Path $_) } | Select-Object -Unique

$exe = $null
foreach ($r in $roots) {
  $exe = Get-ChildItem -LiteralPath $r -Directory -Filter '*DeepSeek*' -ErrorAction SilentlyContinue |
         ForEach-Object { Join-Path $_.FullName 'DeepSeek Harness.exe' } |
         Where-Object { Test-Path -LiteralPath $_ } |
         Select-Object -First 1
  if ($exe) { break }
}
if (-not $exe) {
  $reg = Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*' -ErrorAction SilentlyContinue |
         Where-Object { $_.DisplayName -like '*DeepSeek*' } | Select-Object -First 1
  if ($reg -and $reg.InstallLocation) {
    $p = Join-Path $reg.InstallLocation 'DeepSeek Harness.exe'
    if (Test-Path -LiteralPath $p) { $exe = $p }
  }
}
if ($exe) { Line "[√] 找到 DSH：$exe" }

# ---------- 2. 找 dsh 命令行 ----------
$dshCli = $null
if ($exe) {
  $appDir = Split-Path -Parent $exe
  $rels = @(
    'resources\runtime\cli\bin\dsh.cmd',
    'resources\runtime\bin\dsh.cmd'
  )
  foreach ($rel in $rels) {
    $p = Join-Path $appDir $rel
    if (Test-Path -LiteralPath $p) { $dshCli = $p; break }
  }
}
if (-not $dshCli) {
  $c = Get-Command 'dsh.cmd','dsh.exe' -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($c) { $dshCli = $c.Source }
}

# profile、依赖链接及 YAML 均由 DSH 管理，失败时不要再手动覆盖。
if (-not $dshCli -or $env:EVA_SKIP_CLI -eq '1') {
  Write-Host '[×] DSH 命令不可用，请检查桌面版安装或 PATH，并确认未设置 EVA_SKIP_CLI=1。'
  exit 1
}
Write-Host "使用 dsh 命令安装：$dshCli"
& $dshCli plugin --profile desktop add $here
if ($LASTEXITCODE -ne 0) {
  Write-Host "[×] 安装失败，dsh 退出码 $LASTEXITCODE。请检查上方错误信息。"
  exit $LASTEXITCODE
}
Write-Host '[√] 安装成功'

Line ''
Line '------------------------------------------'
Line ' 装好了。现在请【彻底退出】DeepSeek Harness：'
Line '   任务栏图标右键退出，或任务管理器结束 DeepSeek Harness.exe'
Line ' 然后重新打开，输入框左侧会出现 ● UNIT-02 ▾ 三标签胶囊，顶栏右侧出现 MAGI 遥测胶囊。'
Line ''
Line ' 胶囊内可切换：默认 / 二号机 / 零号机 / 初号机 / 八号机，并查看缓存命中与额度'
Line ' 快捷键：Ctrl+Alt+U 开关皮肤，Ctrl+Alt+J 重播开机动画'
Line '------------------------------------------'
Line ''
if ($env:EVA_NOPAUSE -ne '1') { Read-Host '按回车退出' }
