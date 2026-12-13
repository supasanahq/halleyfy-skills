---
name: halleyfy-motion
description: Animate existing layers, plan camera timing or turn a real software recording into an accessible motion demo with Prism.
---

# Time the movement

Set frame rate and duration first. In a 30 fps software walkthrough, hold the starting state on frames 0–29, show the recorded action on 30–89 and let the visible result settle on 90–149. Keep cursor travel and the actual click in sync. Crop private data before sharing. Label simulations and never imply that scripted output came from a live service.

Anchor zooms to the subject. Start the camera move before the click and finish it before a result needs reading. Avoid animated copy during a short reading interval. For a product shot animate the light behind a locked label. Inspect each crop at both endpoints and the midpoint. Keep a reduced-motion option using cuts, static crops and generous holds. Provide captions and a still.

For an unkeyed, editable clip split at the first new frame using the syntax from `halleyfy prism split --help`. Recheck trim, audio and captions on either side. Use `halleyfy prism render reel --base REV --progress --json` for a declared reel. Verify FPS, frame count, speech timing and the final held frame. Deliver the timing sheet with the editable timeline.

## Operating limits

Use `halleyfy capabilities --offline --json` on a compatible build. Check the actual installed operations. If a capability is missing, report its setup requirements and continue with supported local work. Install only with permission. Respect rights and locked sources. Get permission before uploading, including during a quote. Require an exact quote, approved total and per-job USD cap for any paid step. Recover an uncertain job by ID before attempting new work. Keep the revision, checks and receipt with the deliverables.

## Revise an existing cut

When `halleyfy prism capabilities --json` reports contract.protocols.timeline version 1, inspect the current revision. Use `halleyfy prism timeline - --json` with a version 1 object containing base and changes. Each change names a distinct unlocked id. A shift moves the item and its keys by the given frames. Narration moves its linked captions unless you supply independent timing for them. A slip changes the source in-point without moving the clip. A range uses absolute start and exclusive end. Preserve the source handles and check for overrun.

For example, on a 60-frame unlocked video layer starting at zero, use a short push into a stable hold.

```json
{"version":1,"base":"REV","changes":[{"id":"hero","curves":[{"property":"scale","points":[{"frame":0,"value":1,"ease":"in-out"},{"frame":42,"value":1.12,"ease":"hold"}]}],"fade":{"in":0,"out":6},"set":{"grade":{"saturation":0.95}}}]}
```

A curve replaces one whole channel. Retain any approved keys in that channel. A picture fade replaces the opacity curve. Inspect the proposal's edits, impacts and candidate revision. Submit the same request with `--apply PLAN_ID` for authorized changes. The local MCP equivalent is prism_timeline with request, then request and apply. Verify the resulting revision, play the affected intervals with handles and check untouched regions before accepting. A valid document alone cannot prove source duration, readability or sound quality.
