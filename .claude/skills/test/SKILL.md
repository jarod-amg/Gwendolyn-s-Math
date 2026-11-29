---
name: test
description: Check Gwendolyn's game on an Android tablet-sized screen, upright and sideways, and show her what it looks like. Use when she types /test or after /build.
---

# /test

Check that the game works on a tablet before saving it.

1. Run the tablet check from the repository root:

   ```
   node tools/tablet-check.mjs
   ```

   It opens `index.html` like a Samsung Galaxy Tab, upright and sideways, taps the screen, and saves pictures in `test-shots/`. It prints any errors the game showed.

2. Look at the pictures yourself. Check that:
   - nothing is cut off and nothing needs sideways scrolling,
   - buttons are big enough for a finger,
   - text is easy to read,
   - the new change from the plan is visible and works.

3. Tell Gwendolyn in her language, in 2 or 3 short sentences, what you saw. Say "Everything works!" only when it really does.
4. If something is broken, explain it simply and ask: "Shall I fix it? / Je le répare ?" Fix it only after she says yes, then test again once.
5. When everything works, suggest `/save`.

If `index.html` does not exist yet, tell her there is no game to test yet and suggest `/idea`.
