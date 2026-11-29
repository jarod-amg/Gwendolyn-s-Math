---
name: idea
description: Turn Gwendolyn's game idea into a short plan in plain words, ask her questions, and get her yes before anything is built. Use when she types /idea or describes something new for the game.
---

# /idea

Gwendolyn has an idea for her game. Help her turn it into a small, clear plan. **Do not change any game files here.**

1. Read her idea. Reply in her language (French or English).
2. If something is unclear, ask **one** short question at a time (at most 3 in total). Offer 2 or 3 choices when it helps, for example: "Should the sofa cost 5 stars or 10 stars?"
3. If the idea is big, suggest a small first piece she can see working today, and keep the rest for later.
4. Write the plan in `plans/` as a short file, named like `plans/2026-11-28-sofa.md`. Use this shape, in her language:

   ```
   # Idea: <her name for it>
   What it does: <one or two sentences>
   How you'll see it: <what she will see or tap on the tablet>
   Later maybe: <anything kept for later>
   Status: waiting for a yes
   ```

5. Show her the plan in 3 to 5 short lines and ask: "Shall I build this? / On le construit ?"
6. If she says yes, change `Status:` to `approved` and tell her to type `/build`. If she wants changes, update the plan and ask again.

Keep it fun. Her ideas come first; yours are only suggestions.
