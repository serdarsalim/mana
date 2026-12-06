# Mana

Mana is my own AI workspace. It runs on a Mac at my home, keeps my notes, goals and memory in files I own, and gives every AI tool I use the same memory.

This repo is its public face: the website at [serdarsalim.com](https://serdarsalim.com).

[![Mana's Tools screen on serdarsalim.com](docs/screenshot.png)](https://serdarsalim.com/#/tools)

## Why I built it

Every AI tool starts from zero. Claude forgets what I told Codex, and a new chat forgets what I decided last week. So I kept retyping the same context, and it lived on servers I don't control.

What Mana does about it:

- Claude Code, Codex and anything else that speaks MCP read and write one shared memory, so I explain a project once.
- That memory is plain Markdown files and a SQLite database on my own machine. No company holds it, and I can read every byte.
- When one agent finishes something another needs, it leaves a note in that agent's inbox, so I'm not the one carrying context between them.
- Around the memory sit the apps I use daily: notes that publish as my blog, goals, a Quran reader, books, and a chat where visitors can reach me.

## What's in this repo

The website as it's served: the compiled app in `public/` and the scripts that publish it. The server and my memory stay private. On serdarsalim.com the app runs on sample data in your browser, so you can click through the real thing without an account.

How a release gets here is in [docs/publishing.md](docs/publishing.md).

## License

[AGPL-3.0](LICENSE)
