---
name: choose-motion-tool
description: Choose a motion tool when the deliverable could be UI interaction, an exported animation, a video, a mathematical sequence or a custom scene. Use before proposing a new motion dependency. Do not use for tuning the timing of an existing animation.
---

# Choose a motion tool

Identify the delivery surface, editing source, output format and whether a frame-exact timeline is required. Start with the project's existing tools. Recommend one choice and why one credible alternative loses; do not install candidates just to compare them.

| Deliverable | Starting choice | Escalate only if |
| --- | --- | --- |
| Simple web feedback, menu or reveal | Existing CSS transitions/keyframes; use `animate` for implementation | A React layout transition or interruptible gesture actually needs an existing or approved Motion dependency. Consider [Anime.js](https://github.com/juliangarnier/anime) for coordinated browser timelines independent of React. |
| Play an existing authored JSON animation | [Lottie Web](https://github.com/airbnb/lottie-web) for compatible Bodymovin files | Exported features fail in a real client; test the actual asset instead of assuming interchangeability. |
| Render a technical explainer | [Motion Canvas](https://github.com/motion-canvas/motion-canvas) for TypeScript scenes; [Manim](https://github.com/ManimCommunity/manim) when equations and geometric transforms drive the story | Use [Remotion](https://www.remotion.dev/) for programmatic video when React composition or reuse dominates; check the current license and rendering setup. |
| Interactive drawing editor or custom scene | Match the renderer to the need: [Konva](https://github.com/konvajs/konva) for object interaction in 2D canvas, [Two.js](https://github.com/jonobr1/two.js) for vector scene drawing, [Lume](https://github.com/lume/lume) when web 3D is actually needed | Validate target browser, input behavior and render performance before choosing. |
| Deliver a GIF | Encode existing frames with [gifenc](https://github.com/mattdesl/gifenc) if GIF is required | Verify loop, colors, file size and playback; the encoder is not a timeline editor. |

For a new dependency, state the smallest useful proof: one interruptible interaction with reduced motion, one real asset in its target browser, or a few seconds of output at the required dimensions and frame rate. Verify licensing and compatibility against the primary project before committing a dependency. Distinguish references from installed tools and tests from recommendations.

Example: a Songless answer reveal stays in the existing UI stack; a separate launch video is a different deliverable and may benefit from a video timeline.
