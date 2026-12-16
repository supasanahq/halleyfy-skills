# Render selected Blender frames on a cloud GPU

Compare how much work will survive the cut. For a rough movement guide, a low-sample local preview may already contain all the detail the model needs. For a noisy final reflection, an extended sequence, a slow emulated CPU or a missing local worker, consider Halleyfy's metered GPU service. It accepts a Prism Blender scene description and produces PNG frames. Keep the scene locally. If you need scene.blend, multilayer EXRs or private-only rendering, consider the [local worker](render.md).

## Assess feasibility

Check `contract.protocols.gpu` for version 1. The offline planner works without local Docker or a selected Blender image. A plan confirms only client support. A current quote checks the configured service without reserving hardware. Verify actual execution from the returned frame and device.

Use the [Blender request](render.md) with `clip` and `passes` false. Place it under `request` alongside `rights` set to `owned` or `licensed` only when every scene element and derived mesh is cleared for provider processing. Keep a record of that permission. The standard selection accepts up to 120 distinct ascending frame numbers, 128 samples and 2,073,600 pixels with even sides. For a longer shot, keep the same scene, frame count and key times. Split only the top-level `frames` selection into non-overlapping ranges and budget all quotes together.

Test framing locally when possible. For an authorized Modal L4 preview, a single frame up to 230,400 pixels at eight samples or fewer qualifies for the short deadline. Preserve the aspect ratio. A low-cost preview tests composition. Use a representative final-quality frame to judge whether a complex shot fits the worker's `seconds_per_frame_limit`. Check the quoted parallelism and allow for transfer and queue time. A new selection requires fresh approval.

## Plan, quote or render within scope

1. Run `halleyfy prism gpu plan - --json` with that JSON or supply it to local prism_gpu. This prepares plan and upload_id offline.
2. With authority to disclose the fingerprint and render metadata, use `halleyfy prism gpu quote - --json` on the same JSON. Confirm workspace, provider, worker, rate, `maximum_usd` and the full selection. The maximum is the ceiling. Sum outstanding ceilings and already incurred charges across rendering, generation and any paid checks. If paused or over budget, stop that route and preserve authorized local work.
3. After separate approvals for the exact scene transfer and spend, use `halleyfy prism gpu render - --approve QUOTE --approve-upload UPLOAD_ID --max-cost USD --json`. Supply the same JSON. Substitute `approval` from the quote, `upload_id` from the local plan and the quoted USD maximum for this selection. The worker receives scene geometry and motion. Retain the receipts and original inputs. Count charges once per job ID.
4. Repeat with the same key and approvals after interruption. Already verified frames return without another charge. A running job needs time. Only add --resume for a failed uncharged frame when the repair is authorized. This permits a single retry. On stale approval, expired output or a second failure, reconcile job IDs before any new authorization. Never change keys or submit a new take as a retry.

With API-key remote MCP, send only plan fields to prism_gpu_quote. Recover with prism_gpu_status using plan, frame and approval. For each missing frame use prism_gpu_frame with those fields plus scene, approve_upload, max_cost_usd and resume. Check one preview before distributing more frames. A project-only OAuth connection cannot grant independent uploads. Never add authorization to a workspace through a prompt.

## Assemble verified frames locally

Inspect `complete`, `remaining_frames` and every entry in `results`. Match frame index, status, device and SHA-256 to each local PNG. Filenames under `gpu/` use digests. Sort by numeric `frame` across selections. Identical images can share a path and still occupy distinct frames. Keep original approved files because another GPU render can round colors differently.

For continuous motion, verify every expected frame exactly once at the intended resolution. Sparse previews cannot establish the intervening movement. In a fresh `frames/` directory, copy the verified files in frame order as `frame-00000.png`, `frame-00001.png` and so on. With an authorized local FFmpeg supporting libx264, set FPS to the original scene rate and COUNT to the complete sequence length. Use an existing assets directory and a new filename.

```sh
ffmpeg -nostdin -n -framerate "$FPS" -start_number 0 -i frames/frame-%05d.png -frames:v "$COUNT" -an -c:v libx264 -pix_fmt yuv420p -crf 15 assets/move.mp4
```

Check the encoded frame count, duration and playback through selection boundaries. Keep sound separate. For a [generated take](guidance.md), prepare the movie locally with `prism guide` and compare its `verified_frames` with COUNT. Rendering permission never authorizes sending footage to a generation provider.
