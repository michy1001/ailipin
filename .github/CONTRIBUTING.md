# Contributing

You need Node.js 22 or newer. There is nothing to install.

1. Edit a file in `skills/`. All rules and commands live there.
2. Run `npm run build` to update the copies for each tool.
3. Run `npm test`.

Do not edit these by hand, because the build overwrites them: `AGENTS.md`, `commands/`, `.opencode/command/`, `.github/copilot-instructions.md`, and the `ailipin` rule files in `.agents/`, `.clinerules/`, `.cursor/`, `.kiro/`, `.qoder/` and `.windsurf/`.

To add a command, create `skills/<name>/SKILL.md`, then add it to the tables in `README.md` and `skills/ailipin-help/SKILL.md`.

To release, change `version` in `package.json` and run `npm run build`.

For a new or changed rule, show an answer that went wrong without it and add the reason to `docs/why.md`.
