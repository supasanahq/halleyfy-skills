# Render the camera study locally

Use a CLI reporting `contract.protocols.blender` version 1 via `halleyfy prism capabilities --json`. For a minimal request take `contract.blender.example` and replace scene.camera with one of the supplied rigs. The first and last keys must cover the scene. The example uses zero-based frame numbers.

For a more demanding original subject use the bundled rotor generator. It creates a curved triangle mesh, a rotating fluted disc, a reflective jewel and a macro-to-wide camera path. Set SKILL to the trusted halleyfy-cinematography directory. Use a fresh project workspace. No additional Node packages are required.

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

Inspect the returned scene.blend, camera poses and frame files in each batch. Preview requests publish the first selected PNG. For a full movement set clip to true and omit frames. With the rotor use --draft for 640 × 360 motion or omit flags for 960 × 540. Replan each change. The supplied rotor is 60 frames. Adapting a 48-frame rig requires changing its last key to 59.

Use the returned asset record as a Director board, preserving local-only rights. Match the shot's fps, dimensions and duration. For an existing project import the record against the current revision, then change only a compatible, unlocked layer using the returned revision. Check the original and revised outputs. Keep handoff rights separate. Include the MIT notice with copies of this example.
