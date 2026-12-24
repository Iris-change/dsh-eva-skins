import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
for (const [script, verb] of [["install.ps1", "add"], ["uninstall.ps1", "remove"]]) {
  test(`${script} 只委托 CLI，不直接修改 profile 或删除联接`, () => {
    const text = readFileSync(root + script, "utf8");
    assert.match(text, new RegExp("& \\$dshCli plugin --profile desktop " + verb));
    assert.doesNotMatch(text, /Remove-Item|WriteAllText|AppendAllText|robocopy|cordis\.patch|node_modules|DSH_HOME/i);
  });

  test(`${script} 模拟 CLI 成功、失败及缺失`, { skip: process.platform !== "win32" }, () => {
    // 仅测试命令查找后的控制流，跳过真实安装目录和 PATH 探测。
    const text = readFileSync(root + script, "utf8");
    const start = text.indexOf("if (-not $dshCli -or");
    assert.ok(start > 0);
    const branch = text.slice(start);
    assert.doesNotMatch(branch, /Get-Command|Remove-Item|Set-Content|\[.*File.*\]|DSH_HOME/i);
    const code = `
      $ErrorActionPreference = 'Stop'
      function Line($t) { Write-Host $t }
      $here = 'fixture with spaces'
      $dshCli = if ($env:MOCK_EXIT -ne 'missing') { 'Invoke-MockDsh' }
      function Invoke-MockDsh {
        [Console]::WriteLine('mock:' + ($args -join '|'))
        $global:LASTEXITCODE = [int]$env:MOCK_EXIT
      }
      ${branch}
      exit 0
    `;
    for (const [mode, expected] of [["0", 0], ["7", 7], ["missing", 1]]) {
      const result = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand",
        Buffer.from(code, "utf16le").toString("base64")], {
        cwd: root, windowsHide: true, encoding: "utf8", timeout: 15000,
        env: { ...process.env, EVA_NOPAUSE: "1", EVA_SKIP_CLI: "0", MOCK_EXIT: mode },
      });
      assert.equal(result.status, expected, String(result.error || result.stderr));
      assert.equal(result.stdout.match(/mock:/g)?.length ?? 0, mode === "missing" ? 0 : 1, result.stderr);
      if (mode !== "missing") {
        const target = verb === "add" ? "fixture with spaces" : "dsh-eva-skins";
        assert.ok(result.stdout.includes("mock:plugin|--profile|desktop|" + verb + "|" + target));
      }
    }
  });
}
