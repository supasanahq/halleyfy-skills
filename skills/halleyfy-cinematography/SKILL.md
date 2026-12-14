---
name: halleyfy-cinematography
description: Design lens, lighting, focus pulls, physical camera paths and continuity for individual Prism shots, from 3D blocking to generated footage and live-action plates.
---

# Make the camera reveal something

Choose the information revealed by moving and the frame on which it becomes legible. If the audience needs time to read, budget a settled hold. Keep a locked shot when motion obscures the proof.

For material, scale or dramatic lighting, read [Light the subject](references/lighting.md). For macro reveals, architectural depth or a move through an object, read [Perspective and travel](references/travel.md). Treat these as shot design. Check what the installed renderer can express before promising the effect.

Record frame rate, sensor width, focal length, distance, subject height, horizon, focus target and light direction. Plot foreground, subject and background in a top view. Use a near occluder for parallax, then check it clears the action. Dolly to change perspective, change focal length to reframe from one position. Match eyelines and screen direction before crossing the action axis. Show the crossing or cut through a neutral angle.

## Block the move

Use the [editable camera studies](assets/rigs.json) as camera objects for compatible Prism Blender scene data. Each uses 48 frames at 24 fps and metre-scale geometry centered near Z=1. The angle and roll are in degrees. Radius is horizontal distance from the target. Height is relative to that target. Lens is in mm. Omit focus to follow the target, or key focal distance explicitly. When changing length, rescale key times to distinct integers, preserving frame zero and the final frame. Default keys ease to rest. When the installed scene planner accepts continuous interpolation, use it for an uninterrupted sweep through multiple keys. Repeating an angle, distance or target coordinate creates a hold in that channel.

- **Flyby** moves through a low three-quarter view and banks slightly while climbing past the subject. Use continuous interpolation. Check that the middle keys keep moving and the edge light clears the silhouette. Use a motion track on a light to time its power and color to the turn. Use a separate object motion track for full position and rotation keys, without spin or drop. Both tracks begin at the static values and span the whole shot.
- **Landing** moves from a high wide view into a low arc. Keep the shadow and both approach and rebound visible at contact. Use the warm key to describe shape and a cool edge to separate it from the floor.
- **Threshold** moves straight through a foreground opening. Place the jambs between camera and subject. Check the lens clears the wall and the destination never jumps across the frame.
- **Handoff** holds the viewpoint while shifting attention between two planes. Place details at both focus distances, offset laterally to avoid hiding the far subject. Inspect real depth of field before increasing blur.

Render low-sample endpoints, quarter points and contact frames before a full take. Watch at normal speed to catch a pause, roll or focus hunt. Inspect motion blur and silhouettes at the narrowest crop. If framing fails, adjust the camera or blocking before spending on detail.

For a 3D request on a compatible build, [render a scene from the harness](references/render.md). Start from the built-in example or customize the [original mechanical rotor](scripts/rotor.mjs) under the [MIT license](assets/LICENSE). Inspect the framing before requesting every frame.

## Protect the result

Check actual tools and model inputs. A camera description in a Director board is a production note. Only use a compatible renderer or guidance route. Preserve the scene, camera samples and exact product layers. Compare the projected position of three landmarks at the start, turn and end of any generated take. Reject drifting labels or changing geometry. Fix the background separately where possible. Record the selected take, reason and remaining defects.

Keep work local unless upload permission is explicit. Require a current quote, approved USD budget and enforced job cap before a paid render. Preserve rights and locked sources. Never install or pay as a fallback for missing tools.

## Turn approved artwork into a model

If contract.protocols.mesh is 1, use `halleyfy prism blender mesh - --json` or local prism_mesh with a request. Supply version 1, a unique lowercase object id, source with a simple assets/ PNG path and its sha256, detail from 8 to 64, mode and channel. Use the renderer's verified media tools.

For a turned product choose lathe with alpha on an upright transparent cutout, or luma on a white profile against black. Remove perspective, shadows and any detached elements first. The method revolves the full width of each occupied row. Never present the result as a reconstruction of unknown surfaces. For terrain or embossing choose relief with a bright-is-high luma height map. Preserve source permissions and the geometry digest. Add the returned object to scene.objects. Check scale, first contact, side view and label drift before final rendering. Keep exact type and logos separate.

## Guide and check a generated take

Use the [guided shot workflow](references/guidance.md) for a moving render, endpoint pair or precise edit. Prepare the picture offline, inspect it and obtain upload permission before a quote using media. Compare the result to the original at matching timestamps. Track distinct foreground and background landmarks separately. Preserve locked product layers and reject altered marks or invented obstructions.

## Check local capacity

When contract.protocols.compute is 1, use `halleyfy prism compute --json` or prism_compute with no arguments before a costly local render. Check the selected image, engine, reasons, memory and CPU allocation. A missing image or inaccessible engine needs local setup or recovery. On ARM, verify x64 emulation with one preview frame. Maximum slots are theoretical ceilings for one worker type on an otherwise empty engine. Never add them together or assume they are free. Start with a single batch and reuse its receipt. A software WebGPU adapter is not proof of GPU acceleration. Local limitations never authorize a remote job.

## Use optional distributed rendering

Only when authorized for external rendering, follow the [GPU frame procedure](references/gpu.md). Local Blender remains available without a Halleyfy charge. The presence of the planning tool does not guarantee capacity. Never send a local-only mesh, scene, camera move or identifiable subject to a provider without the required rights.
