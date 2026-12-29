# Install

Find your tool below. Not listed? Copy [AGENTS.md](AGENTS.md) into your project, or paste it into the chat.

## Claude Code

Send these as two separate messages, then start a new session:

```
/plugin marketplace add michy1001/ailipin
```

```
/plugin install ailipin@ailipin
```

The rules load by themselves at the start of every session.

## Codex

```bash
codex plugin marketplace add michy1001/ailipin
codex plugin add ailipin@ailipin
```

Say "ailipin" to turn it on. To keep it always on, add the contents of [AGENTS.md](AGENTS.md) to `~/.codex/AGENTS.md`.

## Gemini CLI

```bash
gemini extensions install https://github.com/michy1001/ailipin
```

Always on after a restart.

## Grok

**Grok Build (terminal)**

```bash
grok plugin install michy1001/ailipin --trust
grok plugin enable ailipin
```

Start a new session and type `/ailipin`. To keep it always on, copy [AGENTS.md](AGENTS.md) into your project.

**Grok chat (web or app)**

Copy [AGENTS.md](AGENTS.md) and paste it as your first message.

## Qwen Code

```bash
qwen extensions install https://github.com/michy1001/ailipin:ailipin
```

## GitHub Copilot CLI

```bash
copilot plugin marketplace add michy1001/ailipin
copilot plugin install ailipin@ailipin
```

Say "ailipin" to turn it on.

## Qoder CLI

```bash
git clone https://github.com/michy1001/ailipin.git
qodercli plugins install ./ailipin
```

## Pi

```bash
pi install git:github.com/michy1001/ailipin
```

Say "ailipin" to turn it on.

## OpenCode

```bash
git clone https://github.com/michy1001/ailipin.git
mkdir -p ~/.config/opencode/command
cp ailipin/.opencode/command/*.md ~/.config/opencode/command/
```

This adds the commands. To keep the rules always on, add the contents of [AGENTS.md](AGENTS.md) to `~/.config/opencode/AGENTS.md`.

## Kimi Code

Inside Kimi Code, run `/plugins install https://github.com/michy1001/ailipin`, then start a new session.

## Devin CLI

```bash
devin plugins install michy1001/ailipin
```

## Cursor, Windsurf, Cline, Kiro, Antigravity, Copilot in the editor

Copy one file into the same path in your project:

| Tool | File |
|---|---|
| Cursor | `.cursor/rules/ailipin.mdc` |
| Windsurf | `.windsurf/rules/ailipin.md` |
| Cline | `.clinerules/ailipin.md` |
| Kiro | `.kiro/steering/ailipin.md` |
| Antigravity | `.agents/rules/ailipin.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |

## Tell it about you

The **ABOUT ME** part is empty, and the AI skips it until you fill it in. Plugin updates replace the installed files, so put your details in your own `CLAUDE.md`, `AGENTS.md` or first message instead.
