# Should I use SQLite or Postgres for a small Discord bot?

## Without ailipin (520 tokens)

Use SQLite. A small Discord bot is almost always a single process with modest write traffic, which is exactly where SQLite does well. There's no server to run, no credentials to manage, and a backup is just one file.

Pick Postgres instead if any of these apply:

- **Ephemeral hosting:** platforms like Heroku, or Railway and Fly without a volume, wipe the local disk on redeploy, which would delete your SQLite file. This is the most common gotcha.
- **Multiple processes on different machines:** for example, a bot plus a separately hosted web dashboard, or shards spread across hosts.
- **Heavy concurrent writes:** SQLite allows one writer at a time. That's fine for settings, XP, or moderation logs, but less so if you're logging every message across many busy servers.

If you go with SQLite:

- Turn on WAL mode (`PRAGMA journal_mode=WAL;`) so reads don't block on writes, and set a `busy_timeout`.
- Turn on `PRAGMA foreign_keys=ON;` for each connection, since it's usually off by default.
- In Python, use `aiosqlite` so queries don't block the bot's event loop. In Node, `better-sqlite3` is synchronous but fast enough for small queries.
- Back up with `.backup` or `VACUUM INTO` rather than copying the file while the bot is running.

Keeping your queries in one module, or using an ORM or query builder, will make a later move to Postgres much easier.

Where are you planning to host it? That's the one thing most likely to change my answer.

## With ailipin (165 tokens)

SQLite. It's one file, with no server to run, and it easily handles a small bot.

Turn on WAL mode so reads don't block during writes:

```sql
PRAGMA journal_mode=WAL;
```

Pick Postgres instead if:
1. Your host wipes its disk on restart or deploy (some cloud hosts do). SQLite data would be lost.
2. The bot runs on more than one machine.
3. A separate web app on another server needs the same data.

Where will you host the bot?
