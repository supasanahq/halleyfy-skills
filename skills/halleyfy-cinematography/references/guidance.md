# Follow a Blender move through a generated take

Keep the original MP4, scene, camera, passes, rights record and approved product layers. Give the model a specific job, such as changing the environment. Keep real marks, exact type and critical product geometry on separate editable layers.

## Prepare a guide offline

Check `halleyfy prism capabilities --json` for contract.protocols.guide version 1. Use the local renderer tools. Put the approved shot under assets/ with a simple filename. Provide its lowercase SHA-256 digest. Send the JSON below to `halleyfy prism guide - --json` or to local MCP prism_guide under request.

```json
{"version":1,"mode":"motion","source":{"path":"assets/blocking.mp4","sha256":"SOURCE_SHA256"}}
```

Use a 1–45 second constant-rate H.264 MP4 at 8–60 fps with upright square pixels and even sides, up to 2,073,600 pixels. For motion references use 2–45 seconds at 24–60 fps. The command rebuilds the movie index without re-encoding, removes audio and checks every decoded RGB frame. Outputs are local-only. Select the method before authorizing any disclosure.

| Mode | Output | Intended use |
| --- | --- | --- |
| motion | motion_1 | Guide the action with `--ref-video`. Reference seconds count toward price. |
| edit | video | Change a specific detail with `--video`. Omit aspect and seconds. Use references for supported sizes. |
| endpoints | image and end_image | Anchor the first and final frames with `--image` and `--end-image`. Motion in between is invented. |

## Authorize and price the take

Check the installed model inputs. These routes do not take a pose, depth map or camera matrix as a structured control. A prompt alone cannot guarantee motion. Inspect the prepared file and confirm transfer rights, workspace and permission. Even a dry run with local paths can upload them. After authorization use `halleyfy asset PATH --json` once per approved file, retain each file_id and quote using those IDs. For example, with FILE_ID set to the uploaded motion guide and CAP set to the approved remaining USD budget, run

```sh
halleyfy video "Follow Video 1. Keep the sphere and orbit. Change only the background to a charcoal gallery." --ref-video "$FILE_ID" --aspect 16:9 --seconds 2 --resolution 480p --dry-run --max-cost "$CAP" --json
```

Review the exact quote including input seconds. For an authorized take replace --dry-run with --idempotency-key followed by a unique, stable take key and reduce --max-cost to the quoted dollars. Save the receipt. Recover an uncertain submission with the same key and inputs. Never retry under a new key until the previous charge is resolved.

For a version 2 campaign video step bind image, end_image or both for frame constraints. For references use consecutive reference_1 through reference_50, motion_1 through motion_10 and audio_1 through audio_10 as needed. Name them Image 1, Video 1 and Audio 1 in order. With an edit, video is Video 1 and up to nine motion guides follow. Total input video and audio each have a 45 second maximum. The continuation step returns only new footage. Use the local extend step to join compatible source and tail clips. Retain the reviewed digests. Check the returned operation and guidance on grouped production quotes. Stop on unsupported routes, changed files, a higher price or paused dispatch.

## Compare the result

Check contract.protocols.trajectory version 1. Use `halleyfy prism trajectory - --json` or local MCP prism_trajectory with request. Supply only path and sha256 for each file. Use the prepared guide and a zero-based take with matching duration and framing. For clips with incompatible audio use edit preparation locally to isolate picture. Review the original audio separately.

```json
{"version":1,"guide":{"path":"assets/guide.mp4","sha256":"GUIDE_SHA256"},"take":{"path":"assets/take.mp4","sha256":"TAKE_SHA256"},"markers":[{"id":"brass","rgb":[166,88,26],"tolerance":68,"min_pixels":35}],"max_distance":0.06,"max_area_change":0.4}
```

Pick one to six distinctive colors. Check each track against the original before evaluating a take. The tool finds the largest connected patch within RGB distance tolerance on a 160 by 90 grid. Equal-sized leaders or too few pixels count as missing. Samples use the faster frame clock without stretching the shot. Distance is measured in normalized screen coordinates. Area change is the absolute fractional change relative to the source patch. The thresholds above are an example for warm brass against a cool set. Reflections, lighting and occlusion can change the result. Inspect the marked times, contacts, eye lines, occluders, action direction, labels, physics and sound. No result automatically approves identity.

If the product drifts, keep the generated environment only where it works. Restore the locked product layer or use the original render. Preserve the rejected take and record the reason. Recheck the edited interval and untouched neighbors before delivery.
