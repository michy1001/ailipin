---
name: ailipin-save
description: >
  Five-line handoff of the current chat, ready to paste into a new one. Use when
  the user says "save", "ailipin save", "summarize this so I can continue in a
  new chat", "hand this off", or wants to leave a long chat to save tokens.
metadata:
  last-reviewed: "2026-12-29"
---

Goal: the user can close this chat and continue in a new one without explaining anything again.

Reply with only this, in one code block, one line each:

```text
Goal: what the user wants in the end
Done: what works now, and how it was checked
Left: what is still open, including anything not tested
Decisions: choices already made, with the reason
Start here: the first action for the new chat
```

- Keep paths, commands, numbers and error text exact. The new chat cannot look them up.
- Leave out passwords, keys and tokens. Name what is needed, not its value. The text gets pasted around.
- Write only what happened in this chat. If something is unknown, write "unknown".
