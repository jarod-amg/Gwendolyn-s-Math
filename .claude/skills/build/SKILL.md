---
name: build
description: Build the game change from Gwendolyn's approved plan, and only that change. Use when she types /build after saying yes to a plan from /idea.
---

# /build

Make the change from the newest plan in `plans/` whose status is `approved`.

1. **Check for a yes.** If no plan says `Status: approved`, do not build. Tell her kindly to start with `/idea`.
2. **Build only what the plan says.** No extra features. If you notice something else worth doing, mention it at the end as a suggestion for a future `/idea`.
3. **Follow the game rules** in `CLAUDE.md`: Android tablet, touch only, big buttons, works upright and sideways, no copied names or art, nothing that needs the internet.
4. The game lives in `index.html` at the root of the repository. Keep it as one file for as long as it stays easy to read. Keep the code tidy, with short comments in English so Jarod can follow it.
5. Math questions should fit 4th grade (Singapore Math): times tables up to 12 x 12, matching division facts, and addition and subtraction facts. Wrong answers get a gentle hint, never a scary message.
6. When done, change the plan's `Status:` to `built`.
7. Tell her in 2 or 3 short sentences what changed and where to look. Then suggest `/test`.

If something in the plan can't be done simply, stop and explain it to her in plain words, with 2 choices, before going on.
