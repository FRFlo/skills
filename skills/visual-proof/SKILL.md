---
name: visual-proof
description: Check the rendered before-and-after of a targeted web redesign or visual change. Use when asked to preserve a brand while improving a page, or to prove that the visual result works at desktop and mobile widths. Not for pixel-matching a supplied design or installing a design package.
---

# Visual proof

1. Name one page, its audience and its primary action. Record the brand invariants: existing tokens, voice and recognizable assets. Use `build-design` instead when an approved design dictates the result.
2. Open the trusted local preview. Capture the same starting states at desktop and phone widths before edits. For an existing UI, name one concrete problem visible in the capture; for a new page, record that no baseline exists.
3. Propose a visual hierarchy, then make the smallest approved change. Use factual copy from the brief and assets already approved for the project. Do not fetch assets, execute third-party scripts or send private screenshots to another service without authorization.
4. Reopen the result at the same states and widths. Include 320 CSS px and increased text size when narrow phone support matters; use a browser text-size setting or a test fixture increasing the root font size and report which. Test a long, realistic label, keyboard focus and the primary action, not just the default screenshot. Look for overflow, clipping, obscured focus and a primary action pushed out of reach.
5. View the desktop capture at quarter size: what stands out should be the page's subject and its primary action. Then pick the weakest of the checked views and fix it, or say why it stays.
6. For a whole page or a redesign, check more than the first screen:
   - Scroll every kind of page to its end, the 404 included.
   - Capture the main actions and links at rest and under the pointer. One that does not change, or only swaps its text colour, is a lead to look at, not always a fault.
   - Tab through the page: the focus is always visible and never lands on something hidden.
   - Turn on reduced motion: everything is visible and nothing keeps moving.
   - Capture a page change while it runs, if the site animates it.
7. For a whole page or a redesign, get an outside reading. You see what you meant, not what is there. Give a fresh subagent the captures and measurements only: no code, brief or opinion of yours. Ask for one sentence on what the page is about, then its faults in order of importance, each tied to a capture. Use a new reader after fixes, for two rounds at most unless the user set another limit. In the second round, also show the previous and new captures without saying which is which, in no telling order, and keep a fix only if the new one is preferred or it repairs a real fault such as clipping or contrast. Then stop, and report what is still weak. Dispute a fault only with a capture the reader misread. With no subagent, do it yourself from the captures and say the reading is not independent.
8. Report one visible improvement, the checked sizes and states, and any remaining failures. Do not call a source diff a browser check. If no browser works, label visual proof unverified and describe the exact manual check.

Example: on a Songless round, a user can find the audio control, submit a guess and see the resulting score at 320 px without horizontal scrolling or clipped labels. A polished hero screenshot alone does not pass.

Inspiration: [TasteSkill 2.6 changelog](https://github.com/Leonxlnx/taste-skill/blob/v2.6.0/CHANGELOG.md). No runtime dependency on TasteSkill. The outside reading is adapted from [awwwards](https://github.com/juliobsz/skills) by juliobsz (MIT).
