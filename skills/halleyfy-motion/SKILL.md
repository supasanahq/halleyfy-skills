---
name: halleyfy-motion
description: Design motion graphics, kinetic typography, shape transitions, mixed 2D and 3D shots or an accessible software demo with Prism.
---

# Time the movement

**Give each movement a cause and a destination.** Translate “make it snappy” into what responds immediately, what travels, where it brakes and what remains still. A button can acknowledge the press instantly while a result card arrives later. A heavy figure needs support before acceleration. Match the method to the material. See [Carbon's motion guidance](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) for functional and expressive movement and [Animation Mentor's weight exercise](https://www.animationmentor.com/blog/how-to-animate-weight-and-force-lifting-heavy-object/) for a physical load.

### From performance to key poses

> A porter expects an empty suitcase. The grip closes quickly but the case stays on the ground. The shoulder checks. Feet widen, the hips drop and the case finally leaves the floor. The loose tag swings after the case stops.

For an authored study at 24 fps try first contact at frame 6, the failed tug at 10, a weight shift through 20, lift through 32 and a settling tag through 44. In a generated prompt use the phrases and emphasize the delay before lift. Lock the feet during the pull. A linearly rising hand and case would erase the joke.

Inspect spacing between poses at equal time intervals. If the motion floats, check the support and when the mass accelerates before adding anticipation or overshoot. For type, let the word settle before the reading hold starts. On reduced-motion surfaces preserve the immediate change of state with less travel.

Set frame rate and duration first. Decide what the eye should follow, what changes and where it rests. Check the starting composition, the moment of greatest overlap and the settled result. If the end frame is weak, solve the layout before easing the move.

- For choreography, weight, shape changes or procedural motion, read [Movement and form](references/choreography.md).
- For a type-led launch, title or animated captions, read [Kinetic typography](references/typography.md).
- For transitions, depth, a 3D handoff or a camera move into real UI, read [Continuity across layers](references/handoffs.md).

For an edit driven by music, consult halleyfy-audio if installed. Review the move at speed in context and change the smallest thing that redirects attention. Treat the playbooks as design choices. Use only supported operations on the installed build.

## Demonstrate an action

For example, in a 30 fps software walkthrough, hold the starting state on frames 0–29, show the recorded action on 30–89 and let the visible result settle on 90–149. Keep cursor travel and the actual click in sync. Crop private data before sharing. Label simulations and never imply that scripted output came from a live service.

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

## Build a procedural shot

When `halleyfy prism capabilities --json` exposes contract.protocols.graphics version 1, use contract.graphics.example for the Three.js cable rig or contract.graphics.shader for the animated WebGPU wave. Set width, height, fps and frames to the cut. Derive camera motion and shader uniforms from frame. Choose a poster index for a low-cost still. Keep brand text, real product recordings and sound on separate timeline layers.

1. Inspect `halleyfy prism graphics setup --dry-run --json`. With installation permission, use `halleyfy prism graphics setup --json` for the optional local Docker worker. Never import project source into the agent process.
2. Pipe the entire request object to `halleyfy prism graphics plan - --json`. Check the program, installed image, bounds and plan_id. The operation only describes the work. Obtain explicit permission to execute this code in the local container.
3. With that permission, send the same request to `halleyfy prism graphics render - --allow-code PLAN_ID --json`. Local MCP uses prism_graphics with request. Execution also needs the host's session grant and a matching execute value. Changes to source, settings or image require a new plan and permission.
4. Inspect the still. Remove poster for a silent MP4, plan again and obtain permission for the new render. Check the first and last frames, texture stability, overlaps and action at full speed. Keep the editable request and receipt, then insert the returned local-only asset into the timeline. Never substitute a remote backend on failure.
