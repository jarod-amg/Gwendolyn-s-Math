# Gwendolyn's Math

A math facts game for an Android tablet, designed by Gwendolyn (4th grade) and built with Claude Code.
Answer math facts, earn points, and use them to build and decorate your own room.

## How to make the game / Comment créer le jeu

Open Claude Code in this folder and use these 4 commands, in English or French:

| Command | What it does | Ce que ça fait |
|---|---|---|
| `/idea` | Tell Claude an idea. Claude makes a short plan and asks for a yes. | Raconte une idée. Claude fait un petit plan et demande ton accord. |
| `/build` | Claude builds the plan you said yes to. | Claude construit le plan que tu as accepté. |
| `/test` | Claude checks the game on a tablet screen. | Claude vérifie le jeu sur un écran de tablette. |
| `/save` | Claude saves your work to GitHub for Dad to look at. | Claude sauvegarde ton travail sur GitHub pour Papa. |

Always in this order: **idea → build → test → save**.

## Playing on the tablet

The game is `index.html`. Once it's on GitHub Pages, open its link in Chrome on the tablet, then tap the menu and **Add to Home screen** so it opens like an app.

## For grown-ups

- Rules Claude follows are in `CLAUDE.md`. The 4 commands are in `.claude/skills/`.
- `/save` works on a `gwen/...` branch and opens a pull request for review. Nothing goes onto `main` without a merge.
- `/test` runs `node tools/tablet-check.mjs` (needs Node and Playwright).
