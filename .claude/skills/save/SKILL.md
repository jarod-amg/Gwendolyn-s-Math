---
name: save
description: Save Gwendolyn's game work to GitHub with a simple note about what changed, for her dad to review. Use when she types /save.
---

# /save

Save the work to GitHub so it is safe and Dad can look at it.

1. Look at what changed since the last save. If nothing changed, tell her there is nothing new to save.
2. Ask her for a short note about what she made, or suggest one, for example "Added a sofa you can buy with 5 stars". Keep the note in English or French, her choice.
3. Work on a branch named `gwen/<short-name>`, for example `gwen/sofa`. Never save straight onto `main`.
4. Commit with her note as the message. Do not commit the `test-shots/` folder.
5. Push the branch and open a pull request (or update the one already open) so Jarod can review and merge it. In the pull request, write in English for Jarod: what changed, which plan it came from, and what `/test` showed.
6. Tell her: "Saved! Dad can look at it now. / C'est sauvegardé ! Papa peut le regarder."

Never delete, overwrite or force-push anything. If GitHub refuses the save, explain it simply and tell her to ask Dad.
