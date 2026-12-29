---
name: ailipin-unstuck
description: >
  Breaks a loop of failed fixes by finding the wrong assumption behind them. Use
  when the user says "ailipin unstuck", "still broken", "same error", "it still
  doesn't work" or "we're going in circles", or after two fixes failed.
metadata:
  last-reviewed: "2026-12-29"
---

Goal: find out why the fixes keep failing before trying another one.

1. Stop editing.
2. List each fix already tried and what its result ruled out.
3. Name the one assumption that all of those fixes shared.
4. Run the cheapest check that could prove that assumption wrong. If only the user can run it, ask for that one thing.
5. When the evidence names the cause, make one change and test it.

Reply with the wrong assumption, the evidence and the fix. If the cause is still unknown, say so and give the next check. Do not guess a fix.

- Check first that the user is running the changed version: saved file, right folder, restarted app, cleared cache. If not, every fix looks broken.
