# Render the camera study locally

Use a CLI reporting `contract.protocols.blender` version 1 via `halleyfy prism capabilities --json`. For a minimal request take `contract.blender.example` and replace scene.camera with one of the supplied rigs. The first and last keys must cover the scene. The example uses zero-based frame numbers.

## Decide what belongs in the scene

Model what creates the shot. A path around an object needs its silhouette, contact surface and visible landmarks. A corridor needs enough near and far geometry to show parallax. A camera move destined for [AI guidance](guidance.md) may need only these volumes and a readable key light. Increase detail where it affects reflections, edges or interactions that will survive the cut.

Prism accepts a scene description under 1 MiB. Build from cubes, cylinders, spheres or triangle meshes with linear RGB color, roughness, metallic and bevel where supported. Position and aim area lights. Give meshes a scale and primitives their full dimensions. The interface has no texture map input, arbitrary script, imported `.blend` scene or fluid solver. Keep a convincing material study separate from evidence of real refraction, liquid behavior or printed artwork.

For an object in motion, each `motion` key specifies frame, position and rotation in degrees. Use a separate light track for power and color. Begin at the static values on frame zero and end at the last frame. Avoid combining object motion with spin or drop. A sphere's drop models a vertical bounce on a floor. For more complex interactions, block the contact poses deliberately or use source footage.

## Check capacity and plan

On compute protocol 1, use `halleyfy prism compute --json` or local `prism_compute`. Check the selected image, engine, memory and CPU allocation. Slot counts are separate theoretical ceilings for each worker on an otherwise empty engine. Allow for competing work and emulation. A software WebGPU adapter gives no evidence of local hardware acceleration. A missing worker still allows offline planning or a separately authorized [cloud render](gpu.md) for eligible frames.

For a more demanding original subject use the bundled [rotor generator](../scripts/rotor.mjs). It creates a curved triangle mesh, a rotating fluted disc, a reflective jewel and a macro-to-wide camera path. Set SKILL to the trusted halleyfy-cinematography directory. Use a fresh project workspace. No additional Node packages are required.

```sh
node "$SKILL/scripts/rotor.mjs" --preview > shot.json
halleyfy prism blender plan - --json < shot.json > plan.json
```

Check the samples, pixel_samples, batches, output limits, local image and CPU time available. Pixel samples measure work and do not predict exact render time. Check local Docker with Linux x64 support. A missing image requires a separate authorized setup. Inspect `halleyfy prism blender setup --dry-run --json` first. Actual setup downloads software, uses disk and can require emulation on ARM. Never treat a film request or an MCP tool call as setup approval.

With the image installed and the plan reviewed, set PLAN to plan_id.

```sh
halleyfy prism blender render - --plan "$PLAN" --progress --json < shot.json > take.json
```

For local MCP use prism_blender with `{request}` to plan and `{request,execute:plan_id}` to render. For a long take supply a zero-based batch index to prepare selected work, then omit it to finish and publish the local asset. Preserve verified directories. After interruption repeat the identical plan. If bytes have changed, preserve the affected folder before rebuilding.

For previews select distinct ascending indices in the top-level `frames` array with `clip` false. Test one frame on an emulated host before scheduling a long render. Inspect each batch's scene.blend, camera poses in receipt.json and frame files. The published preview points to the first selected PNG. Use `passes: true` for local multilayer EXRs if compositing needs depth, normals or object IDs. Inspect antialiased edges separately.

For full motion set `clip` true and omit the top-level `frames` selection. Keep the scene's frame count. With the rotor use --draft for 640 × 360 motion or omit flags for 960 × 540. Replan each change. The supplied rotor is 60 frames. A rescaled rig needs its last key at 59. Keep the silent H.264 movie and the editable scene.

Use the returned asset record as a Director board, preserving local-only rights. Match the shot's fps, dimensions and duration. For an existing project import the record against the current revision, then change only a compatible, unlocked layer using the returned revision. Check the original and revised outputs. Keep handoff rights separate. Include the [MIT notice](../assets/LICENSE) with copies of this example.
