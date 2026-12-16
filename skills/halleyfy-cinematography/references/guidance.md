# Combine authored motion and generated imagery

Choose what the render contributes and what the model can invent. Keep the original movie, scene, camera keys, available passes, rights record and approved product layers. A local render can supply a silent MP4. [Cloud renders](gpu.md) need local assembly first.

## What should survive the generation?

**Movement through a new world.** When the path matters but the rendered environment is only a sketch, use a moving reference. Show the critical foreground crossing, the turn and the landing in the render. Make near and far forms distinct. A featureless rotating cylinder against a blank wall gives little evidence of camera travel. Add a fixed landmark at another depth. Name which motion comes from Video 1 and which appearance comes from each approved image supplied via `--ref`.

**A polished version of a good render.** When the layout, action and timing already work, try a focused direct edit. For example, “Replace the distant grey backdrop with rainlit windows. Preserve the foreground railing, the camera's descent and the instant the doors meet.” A narrow change makes it easier to judge drift. Preserve the original sound and allow for a different frame count.

**A guaranteed path or protected action.** The model sees pixels. It has no structured input for camera matrices, depth or pose. Both generation and editing may shift the camera, add objects or change the contact frame. Keep the exact render or matched footage for critical motion. Use AI only on separable elements such as a distant environment when helpful, then check their parallax and shadows against the original. If the rendered shot already meets the brief, finish it directly.

**Only the destination matters.** Endpoint controls let the model invent the intervening movement. Keep them separate from reference and edit inputs. They cannot establish a particular route between poses.

## Prepare a guide offline

Check `halleyfy prism capabilities --json` for contract.protocols.guide version 1. Use the local renderer tools. Put the approved shot under assets/ with a simple filename. Provide its lowercase SHA-256 digest. Send the JSON below to `halleyfy prism guide - --json` or to local MCP prism_guide under request.

```json
{"version":1,"mode":"motion","source":{"path":"assets/blocking.mp4","sha256":"SOURCE_SHA256"}}
```

Use a 1–45 second constant-rate H.264 MP4 at 8–60 fps with upright square pixels and even sides of at least 64 pixels, up to 2,073,600 pixels total. For motion references use 2–45 seconds at 24–60 fps. The command rebuilds the movie index without re-encoding, removes audio and checks every decoded RGB frame. Outputs are local-only. Select the method before authorizing any disclosure.

| Mode | Output | Intended use |
| --- | --- | --- |
| motion | motion_1 | Guide the action with `--ref-video`. Reference seconds count toward price. |
| edit | video | Change a specific detail with `--video`. Omit aspect and seconds. Use references for supported sizes. |
| endpoints | image and end_image | Anchor the first and final frames with `--image` and `--end-image`. Motion in between is invented. |

## Authorize and price the take

Check the installed model inputs with `halleyfy-video`. Verify supported combinations, duration and file limits before uploading. The guide's local checks cover its pictures. A generation route can have stricter limits. Inspect the prepared file and confirm transfer rights, workspace and permission. Even a dry run with local paths can upload them. After authorization use `halleyfy asset PATH --json` once per approved file, retain each file_id and quote using those IDs. For example, with FILE_ID set to the uploaded motion guide and CAP set to the approved remaining USD budget, run

```sh
halleyfy video "A brass sphere in a stone gallery. Follow the camera arc and sphere movement from Video 1, clearing the near column just as the ball lands." --ref-video "$FILE_ID" --aspect 16:9 --seconds 2 --resolution 480p --dry-run --max-cost "$CAP" --json
```

Review the exact quote including input seconds. For an authorized take replace --dry-run with --idempotency-key followed by a unique, stable take key and reduce --max-cost to the quoted dollars. Save the receipt. Recover an uncertain submission with the same key and inputs. Never retry under a new key until the previous charge is resolved.

For a version 2 campaign video step bind image, end_image or both for frame constraints. For references use consecutive reference_1 through reference_50, motion_1 through motion_10 and audio_1 through audio_10 as needed. Name them Image 1, Video 1 and Audio 1 in order. With an edit, video is Video 1 and up to nine motion guides follow. Total input video and audio each have a 45 second maximum. The continuation step returns only new footage. Use the local extend step to join compatible source and tail clips. Retain the reviewed digests. Check the returned operation and guidance on grouped production quotes. Stop on unsupported routes, changed files, a higher price or paused dispatch.

## Compare the result

Check contract.protocols.trajectory version 1. Use `halleyfy prism trajectory - --json` or local MCP prism_trajectory with request. Supply only path and sha256 for each file. Use the prepared guide and a zero-based take with matching duration and framing. Trajectory comparison accepts 1–15 seconds per clip. For longer guides compare corresponding intervals and check the whole shot's duration and joins independently. Never stretch a take or discard a late arrival to obtain a pass. For clips with incompatible audio use edit preparation locally to isolate picture. Review the original audio separately.

```json
{"version":1,"guide":{"path":"assets/guide.mp4","sha256":"GUIDE_SHA256"},"take":{"path":"assets/take.mp4","sha256":"TAKE_SHA256"},"markers":[{"id":"brass","rgb":[166,88,26],"tolerance":68,"min_pixels":35}],"max_distance":0.06,"max_area_change":0.4}
```

Pick one to six distinctive colors. Check each track against the original before evaluating a take. The tool finds the largest connected patch within RGB distance tolerance on a 160 by 90 grid. Equal-sized leaders or too few pixels count as missing. Samples use the faster frame clock without stretching the shot. Distance is measured in normalized screen coordinates. Area change is the absolute fractional change relative to the source patch. The thresholds above are an example for warm brass against a cool set. Reflections, lighting and occlusion can change the result. Inspect the marked times, contacts, eye lines, occluders, action direction, labels, physics and sound. No result automatically approves identity.

Even matching tracks can hide a changed silhouette, an invented obstruction or an early release. Compare near and far landmarks separately. Overlay the source at the tightest clearance, first contact, direction change and settled frame as applicable. If grading changes marker colors, rely on the visual comparison where tracks fail. Use the render and camera evidence for exact movement claims.

If the product drifts, keep the generated environment only where it works. Restore the locked product layer or use the original render. Preserve the rejected take and record the reason. Recheck the edited interval and untouched neighbors before delivery.

## Bring an image into Blender

An approved generated image can supply an intentional height map for relief, or a silhouette for a turned form. The `endpoints` mode above can isolate a PNG from a take. With mesh protocol 1 and the local renderer tools, supply this request to `halleyfy prism blender mesh - --json` or wrap it under `request` for local `prism_mesh`. Replace the digest with the file's lowercase SHA-256.

```json
{"version":1,"id":"panel","source":{"path":"assets/panel.png","sha256":"SOURCE_SHA256"},"mode":"relief","channel":"luma","detail":32,"smooth":true}
```

- **Relief** makes bright areas high. Painted highlights will become bumps. Use a designed grayscale map for deliberate embossing.
- **Lathe** revolves the occupied width of each row. Use alpha on an upright cutout or luma on a white profile against black. Remove perspective, shadows and detached parts. Handles, holes and asymmetric faces need other geometry.

Use an integer detail of 8–64. Put the returned object in `scene.objects`, set its scale and surface, then inspect the side view, rim and contact. Retain the source rights and geometry digest. A plausible mesh cannot certify hidden geometry. Keep exact graphics separate. On a settled view, compare aligned lossless frames against the approved art and check edges again after compression.
