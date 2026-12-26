# Combine authored motion and generated imagery

Choose what the render contributes and what the model can invent. Write the generated passage as a short screenplay with `halleyfy-video`, placing the camera move beside the action that motivates it. Keep the original movie, scene, exact camera keys, available passes, rights record and approved product layers. A local render can supply a silent MP4. [Cloud renders](gpu.md) need local assembly first.

## What should survive the generation?

**Movement through a new world.** When the path matters but the rendered environment is only a sketch, use a moving reference. Show the critical foreground crossing, the turn and the landing in the render. Make near and far forms distinct. A featureless rotating cylinder against a blank wall gives little evidence of camera travel. Add a fixed landmark at another depth. Name which motion comes from Video 1 and which appearance comes from each approved image supplied via `--ref`.

**A polished version of a good render.** When the layout, action and timing already work, try a focused direct edit. For example, “Replace the distant grey backdrop with rainlit windows. Preserve the foreground railing, the camera's descent and the instant the doors meet.” A narrow change makes it easier to judge drift. Preserve the original sound and allow for a different frame count.

**A guaranteed path or protected action.** The model sees pixels. It has no structured input for camera matrices, depth or pose. Both generation and editing may shift the camera, add objects or change the contact frame. Keep the exact render or matched footage for critical motion. Use AI only on separable elements such as a distant environment when helpful, then check their parallax and shadows against the original. If the rendered shot already meets the brief, finish it directly.

**Only the destination matters.** Endpoint controls let the model invent the intervening movement. Keep them separate from reference and edit inputs. They cannot establish a particular route between poses.

## Stage a new look in Blender

**Decide what the viewer should recognize.** A moving camera around a still subject may need only a stand-in and two depth landmarks. For choreography include readable bodies, the space between them and the ground. If the camera alone matters, leave the performance free. If contact matters, identify who initiates it, which hand or foot lands where, and what each body does afterward. Reserve direct edits for footage whose existing appearance should largely survive.

**Establish the look separately.** Inspect the supplied designs and latest corrections. When a screenshot, figure or sketch specifies identity but the final medium is different, use it to develop a clean still in the intended medium with `halleyfy-image`. Reuse good approved art. If requested, show Fast drafts before animation. Check faces, distinguishing features, body proportions, clothing, line weight, light and environment at the intended crop. A portrait gives little evidence of the full silhouette. Choose a view that answers the hardest question within the permitted reference set.

**Decide how literal motion should be.** For loose camera and travel guidance, keep the set, foreground occluder, key landmark and broad paths. Prefer simple volumes to a figure with a rough walk cycle. A silhouette can convey height and direction without prescribing elbows or knees. Use articulated figures when the movement is ready to copy or when the required contact needs that information. Check hands, hips, weight transfer and support feet before sending them. [HappyWan's clay render guidance](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) specifically warns about stiffness from incomplete limb animation.

> Video 1 supplies the low arc from behind the rail, the crossing at the second arch and the broad direction of travel. Image 1 sets the runner's appearance. Invent a natural sprint. The runner brakes on wet stone and looks back as the camera clears the arch.

If the director wants a particular performed move, name that interval and whose motion to preserve. When the guide is fixed by the user, keep it and narrow the instructions. Record any motion that still leaks through in the proof.

**Build an economical moving guide.** For a new treatment, make a separate pass from the scene's camera and animation. In Blender, a solid Workbench preview with simple object colors can separate subjects from the ground. In a Prism scene, use simple shapes, restrained colors and readable light. Keep natural proportions, distinct silhouettes and a near and far landmark. Remove distracting surface detail, facial substitutes, labels, production graphics and effects that cover the contact. Leave the final beauty render intact. If the only available movie already has a strong style, flag the risk that the model will copy it. Use the specified file if the user requires it.

Watch at speed, then step through anticipation, contact, separation and recovery. Check foot plants, center of gravity, travel arcs, sight lines and the order in which limbs cross. Fix sliding, frozen shoulders or a missed grip in the blocking if that movement is meant to transfer. Simplifying surfaces preserves bad motion too.

**Test the risky beat.** For a long or unfamiliar sequence, start with a short passage that could disprove the approach. For example, take four seconds covering the approach, a moving-camera parry and the return to guard. Use the same art, aspect and intended action as the final shot. A cheap draft can reveal staging errors. Inspect the intended delivery quality before relying on fine linework. Respect an explicit choice of a full take, continuous shot or fixed attempt budget. Include any paid proof in the authorized total.

## Prepare a guide offline

Check `halleyfy prism capabilities --json` for contract.protocols.guide version 1. Use the local renderer tools. Put the approved shot under assets/ with a simple filename. Provide its lowercase SHA-256 digest. Send the JSON below to `halleyfy prism guide - --json` or to local MCP prism_guide under request.

```json
{"version":1,"mode":"motion","source":{"path":"assets/blocking.mp4","sha256":"SOURCE_SHA256"}}
```

Use a 1–45 second constant-rate H.264 MP4 at 8–60 fps with upright square pixels and even sides of at least 64 pixels, up to 2,073,600 pixels total. For motion references use 2–45 seconds at 24–60 fps. The command rebuilds the movie index without re-encoding, removes audio and checks every decoded RGB frame. Outputs are local-only. The motion mode preserves the visible pixels, including any unwanted shading or model detail. It does not extract a camera track or skeleton. Select the method before authorizing any disclosure.

| Mode | Output | Intended use |
| --- | --- | --- |
| motion | motion_1 | Guide the action with `--ref-video`. Reference seconds count toward price. |
| edit | video | Change a specific detail with `--video`. Omit aspect and seconds. Use references for supported sizes. |
| endpoints | image and end_image | Anchor the first and final frames with `--image` and `--end-image`. Motion in between is invented. |

## Authorize and price the take

The motion examples below require a route that accepts video guides, such as HappyWan reference generation. Kling 4.5 generation accepts images as references and cannot take a video guide. If the motion source is essential, preserve the render or choose a supported workflow with the user's agreement. Check the installed model inputs with `halleyfy-video`. Verify supported combinations, duration and file limits before uploading. The guide's local checks cover its pictures. A generation route can have stricter limits. Inspect the prepared file and confirm transfer rights, workspace and permission. Even a dry run with local paths can upload them. After authorization use `halleyfy asset PATH --json` once per approved file, retain each file_id and quote using those IDs. For example, with FILE_ID set to the uploaded motion guide and CAP set to the approved remaining USD budget, run

```sh
halleyfy video "A brass sphere in a stone gallery. Follow the camera arc and sphere movement from Video 1, clearing the near column just as the ball lands." --ref-video "$FILE_ID" --aspect 16:9 --seconds 2 --resolution 480p --dry-run --max-cost "$CAP" --json
```

### Two performers and one motion guide

Suppose the brief allows only two finished drawings and a Blender clip. Put those drawings in subject order. Keep source screenshots, style studies, rejected variants and comparison frames out of the video request. Bind the roles explicitly. The sample uses a four-second excerpt and three already authorized file IDs. CAP is the approved remaining ceiling.

```sh
PROMPT="EXT. STONE ARCADE – DUSK
Hand-drawn cel animation. Image 1 defines the white-coated runner on the left. Image 2 defines the indigo-coated defender on the right. Keep the drawings' faces, proportions, brushwork, shadows and cloth. Video 1 guides only the low tracking arc, closing distance and timing of the parry.

As we arc past a pillar, the runner steps in to strike. The defender plants a foot, turns through the hips and brushes the strike aside with a forearm. Their sleeves trail their wrists. Both recover their balance as the pillar clears."
halleyfy video "$PROMPT" --ref "$RUNNER_ID" --ref "$DEFENDER_ID" --ref-video "$GUIDE_ID" --aspect 16:9 --seconds 4 --resolution 480p --no-audio --dry-run --max-cost "$CAP" --json
```

Check the proposed request before transfer and again against the submitted job when available. For this example, `references` contains just the two image IDs in order, `reference_videos` contains the one guide ID, and `video`, `image`, `end_image` and `extend` are absent. An image used to design a still has no automatic role in the video. If only a camera move was requested, omit pose instructions. A reference expresses intent. The current video interface offers no separate controls for camera, pose or style strength.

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

### Decide whether to use the take

View the take next to the motion guide at matched times and next to the design stills at full size. Compare the first readable pose, fastest movement, contact and recovery. Check identity through crossings and style through camera changes. Record the moment and the mismatch. A matching path with the wrong drawing style is a rejected take.

| Observation | Next decision |
| --- | --- |
| The guide's faces, faceted hands or materials survive | Check whether the approved stills were sent in the right order. Reduce detail in a separate blocking pass if permitted. If staging can vary, consider animating a finished start frame as a separate method. |
| Right look, wrong mechanics | Locate the first divergence. Repair a bad guide at source. For a good guide, isolate the difficult beat or retain authored animation where exact contact matters. |
| A character changes across a cut | Compare both sides with the same design and check left/right assignments. Repair just the affected shot with its neighboring poses visible. |
| The provider reports a block or no output | There is no visual result to judge. Record the actual status, category if available, charge and any outstanding hold. A missed deadline can leave a live job. Recover it by ID before considering another take. |

Change one suspected cause at a time when diagnosing a failure. A new route plus a rewritten prompt cannot establish which change mattered. Stop when the approved attempts run out or the available controls cannot deliver the required result.

## Bring an image into Blender

An approved generated image can supply an intentional height map for relief, or a silhouette for a turned form. The `endpoints` mode above can isolate a PNG from a take. With mesh protocol 1 and the local renderer tools, supply this request to `halleyfy prism blender mesh - --json` or wrap it under `request` for local `prism_mesh`. Replace the digest with the file's lowercase SHA-256.

```json
{"version":1,"id":"panel","source":{"path":"assets/panel.png","sha256":"SOURCE_SHA256"},"mode":"relief","channel":"luma","detail":32,"smooth":true}
```

- **Relief** makes bright areas high. Painted highlights will become bumps. Use a designed grayscale map for deliberate embossing.
- **Lathe** revolves the occupied width of each row. Use alpha on an upright cutout or luma on a white profile against black. Remove perspective, shadows and detached parts. Handles, holes and asymmetric faces need other geometry.

Use an integer detail of 8–64. Put the returned object in `scene.objects`, set its scale and surface, then inspect the side view, rim and contact. Retain the source rights and geometry digest. A plausible mesh cannot certify hidden geometry. Keep exact graphics separate. On a settled view, compare aligned lossless frames against the approved art and check edges again after compression.
