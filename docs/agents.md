# Supported tools

`skills/` is the source. Everything else here makes the same rules load in one specific tool.

| Tool | Files it uses | Always on? | Checked |
|---|---|---|---|
| Claude Code | `.claude-plugin/`, `skills/`, `hooks/claude-hooks.json` | Yes | Installed and answered real questions, 2.1.358 |
| Codex | `.codex-plugin/`, `.agents/plugins/`, `skills/` | When you say "ailipin" | Installed, 0.180.0 |
| Gemini CLI | `gemini-extension.json`, `AGENTS.md`, `commands/`, `skills/` | Yes | Installed, 0.74.1 |
| Grok Build | `.grok-plugin/`, `skills/` | When you type `/ailipin` | Installed, 1.0.122 |
| Qwen Code | `.claude-plugin/`, `skills/` | Yes | Installed, 0.34.0 |
| GitHub Copilot CLI | `.github/plugin/`, `skills/` | When you say "ailipin" | Installed, 1.0.129 |
| Qoder CLI | `.qoder-plugin/`, `.qoder/rules/`, `skills/` | Yes | Installed, 1.2.7 |
| Pi | `package.json`, `skills/` | When you say "ailipin" | Installed, 0.73.1 |
| OpenCode | `.opencode/command/`, `AGENTS.md` | If you add `AGENTS.md` | Commands load, 1.19.6 |
| Kimi Code | `.kimi-plugin/`, `AGENTS.md`, `skills/` | Yes | Not tested |
| Devin CLI | `.devin-plugin/`, `skills/` | When you say "ailipin" | Not tested |
| Cursor | `.cursor/rules/ailipin.mdc` | Yes | Not tested |
| Windsurf | `.windsurf/rules/ailipin.md` | Yes | Not tested |
| Cline | `.clinerules/ailipin.md` | Yes | Not tested |
| Kiro | `.kiro/steering/ailipin.md` | Yes | Not tested |
| Antigravity | `.agents/rules/ailipin.md` | Yes | Not tested |
| GitHub Copilot in the editor | `.github/copilot-instructions.md` | Yes | Not tested |

"Installed" means the tool accepted the plugin on 2026-12-29. Only Claude Code was also checked with real questions.

Any other AI chat, such as ChatGPT, Grok or Gemini on the web: paste `AGENTS.md` as the first message.
