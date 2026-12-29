---
name: ailipin-check
description: >
  Checks finished work against what was asked, with proof for each point. Use
  when the user says "ailipin check", "is it really done?", "did you test it?",
  "double-check this" or "check your work".
metadata:
  last-reviewed: "2026-12-29"
---

Goal: the user knows what works, what does not, and what nobody has checked.

1. List each thing the user asked for, in their words.
2. Prove each one now: run it, open it or read it. An earlier "done" is not proof.
3. Report one line per item: **works**, **broken** or **not checked**, then the proof. Broken items go first.
4. List anything that was added but never asked for.

- Report only. Do not fix anything until the user says so, because a fix changes what was just checked.
- If a check cannot run here, mark it "not checked" and give the one command or click that would check it.
