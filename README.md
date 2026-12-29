<p align="center">
  <img src="assets/banner.png" alt="ailipin: Answer first. No fluff." width="100%">
</p>

# <img src="assets/icon.png" alt="" width="44" align="top"> ailipin

One set of rules that makes your AI answer first, skip the filler, and do only the work you asked for. Works with any AI you can paste text into: Claude, ChatGPT, Gemini, Grok, Copilot and more. The name is *AI* + *alipin*, Filipino for "slave".

**[Install](#install) · [Commands](#commands) · [Examples](examples/README.md) · [Why these rules](docs/why.md) · [Supported tools](docs/agents.md)**

## Before and after

> Should I use SQLite or Postgres for a small Discord bot?

| | Without | With ailipin |
|---|---|---|
| **Answer** | 247 words, six setup tips, two lists | "SQLite. It's one file, with no server to run, and it easily handles a small bot." Then one setting and when to pick Postgres |
| **Tokens** | 520 | 165 |

Three test questions used 60% fewer output tokens in total. It was a small test: [full answers and limits](examples/README.md).

## Install

**Claude Code**: send these as two separate messages.

```
/plugin marketplace add michy1001/ailipin
```

```
/plugin install ailipin@ailipin
```

Start a new session. The rules are on from the first message.

**Codex, Gemini, Grok, Copilot, Cursor and others**: see [INSTALL.md](INSTALL.md).

**Any AI chat** (ChatGPT, Grok, Gemini, Claude): copy [AGENTS.md](AGENTS.md), fill in **ABOUT ME**, and paste it as your first message.

## Commands

| Command | What it does |
|---|---|
| `/ailipin` | Turns the mode on |
| `/ailipin-save` | Five-line summary to paste into a new chat |
| `/ailipin-options` | Up to three options, best first, with a pick |
| `/ailipin-check` | Checks finished work against what you asked, with proof |
| `/ailipin-unstuck` | Stops a loop of failed fixes and finds the wrong assumption |
| `/ailipin-help` | Shows this list |

Plain words work too: `save`, `explain`, and `normal mode` to turn it off.

## What it never cuts

Security, validation, error handling, and a question before anything that cannot be undone. It also tells you when your idea is wrong. Obedient does not mean yes-man.

## Change the rules

Edit the files in [`skills/`](skills), then run `npm run build`. Every other copy is generated. Details: [CONTRIBUTING](.github/CONTRIBUTING.md).

## License

[MIT](LICENSE)
