# Edit an existing photograph in the agent harness

Start with the exact source, protected details and delivery size. Use `halleyfy capabilities --offline --json` and check for `image.still` in operations, or inspect `prism_capabilities` in local MCP. Check `halleyfy photo --help` for the separate hosted workflow. A command in help does not guarantee a current route or permission to spend. If a capability is missing, keep the original and continue supported work. Never install local AI weights or send files to a provider directly.

## Inspect the original

Work inside one approved Prism project. Inspect it with `halleyfy prism inspect --json`. For a new empty workspace, `halleyfy prism init --id study --json` creates an example document. Its poster is a geometric test pattern. A newly imported image becomes an asset and does not automatically replace that poster.

For a new source, copy the approved file directly under `assets/`. Register it with `halleyfy prism import --base REV --asset - --json` using the current revision and this record with a real lowercase SHA-256 digest.

```json
{"id":"photo","path":"assets/photo.png","sha256":"DIGEST","rights":"local-only","redistribute":false}
```

Local-only inputs stay on the device. Use owned or licensed rights and redistribution only when explicitly supported by the source permissions. Confirm separate transfer authority for any upload. Never upgrade permissions just to unblock a job.

## Select, preview and adjust locally

Send **one** JSON request at a time to `halleyfy prism still - --json` on standard input. In local MCP call `prism_still` with that object under `request`. Replace REV with the current project revision on **every** call. Save the previous revision before any write. Read the new revision from the result or inspect again. Use fresh IDs for new assets. On a stale revision, inspect and check the conflict first.

The following example warms a rectangular area and leaves the surrounding image untouched. The coordinates match the 1080 × 1350 built-in poster. For a real photograph use the oriented source dimensions, measured from the top left. Inspect the returned PNG in the harness, or view the MCP preview image. Use a smaller region for fine details.

```jsonl
{"base":"REV","asset":"photo","action":"preview","view":"original","maxSide":720}
{"base":"REV","asset":"photo","action":"select","shape":{"kind":"rect","x":240,"y":375,"width":600,"height":600},"save":"patch"}
{"base":"REV","asset":"photo","action":"preview","view":"overlay","mask":"patch","maxSide":720}
```

Inspect the overlay. If the selection reaches too far, bring the edge in and soften it. Keep the prior mask. Review the revised edge at actual size before recording acceptance. Follow any human review milestone in the brief.

```jsonl
{"base":"REV","asset":"photo","action":"select","mask":"patch","contract":4,"feather":2,"save":"inset"}
{"base":"REV","asset":"photo","action":"preview","view":"overlay","mask":"inset","region":{"x":220,"y":355,"width":128,"height":128}}
{"base":"REV","asset":"inset","action":"accept"}
```

For a strap, handle or opening, combine a mask with a second mask in `other` or a rectangle or ellipse in `shape`. Use `combine` with `add`, `subtract` or `intersect`. Use `invert` for the complement. Nonzero alpha in a `lock` excludes protected pixels from edits. Recheck alignment after any crop or source change.

Apply the adjustment to the immutable source. Check the finished pixels against the original. Inspect the saved recipe before revising it.

```jsonl
{"base":"REV","asset":"photo","action":"adjust","stack":[{"id":"warm","mask":"inset","temperature":0.2,"opacity":0.8}],"save":"warmer"}
{"base":"REV","asset":"warmer","action":"preview","view":"original","maxSide":720}
{"base":"REV","asset":"photo","action":"compare","candidate":"warmer","mask":"inset"}
{"base":"REV","asset":"warmer","action":"inspect"}
```

Require zero `changed_protected_pixels` and verify the requested change is visible. Check the actual seam. A technical pass cannot establish attractive lighting. If you cannot see a preview, report what you measured and leave visual quality unassessed. For a revision, run the edited stack on the original with a new save ID. Set a step's `enabled` to false to bypass it. For undo use `halleyfy prism restore PREVIOUS --base CURRENT --json` with the actual prior and current revisions. A restore affects the whole project. Do not roll back someone else's edits.

## Request a hosted edit through Halleyfy

Reuse an approved mask, source or candidate locally when it meets the request. When AI is needed, choose one operation per request. For authorized online discovery use `halleyfy whoami --json` for the workspace ID and `halleyfy photo projects --json` for a permitted project slug, dispatch status and current routes. Check that the selected operation is quotable. Supply the actual asset ID and current revision. Use the approved source with transferable rights, separate from the local-only sample above.

### Check the working size before selecting

Inspect the oriented pixels with `halleyfy prism image inspect photo --base REV --json`. For `isolate`, `remove`, `fill` and `relight`, check `contract.photo.edit_sizes` in `halleyfy capabilities --offline --json`. The verified canvases are **1248×832, 832×1248 and 1024×1024**. This list does not restrict `select`, general `halleyfy image --image` reference edits or local Prism tools.

If the original already fits, keep it. Otherwise, when the requested output allows a resized copy, match its aspect ratio. For a 1600×2400 photo, send this deterministic recipe to `halleyfy prism image edit photo --base REV --recipe - --json`.

```json
{"resize":{"width":832,"height":1248,"fit":"contain"},"export":{"format":"png"}}
```

- Keep the original unchanged. `contain` preserves framing and adds transparent padding if ratios differ. Use padding only when approved. Never crop or stretch automatically. If the required dimensions or framing rule out a working copy, keep the full-size source and use local tools or propose a change for approval.
- Copy the receipt's file to a fresh path such as `assets/working.png`. Register its SHA-256 with `prism import` under a new ID such as `working`, preserving source rights. Inspect the new dimensions. Use this ID and the new revision in every following request.
- Recreate selections and locks at the working size. Review their overlays there and accept each before use. Compare the result against the working copy. Reject any shifted or resized candidate. Protected pixels are verified at the working size only.

### Plan and authorize

Save the exact request as photo.json. This example keeps the bag and its strap. Omit the prompt for plain foreground isolation.

```json
{"workspace":"WORKSPACE","project":"catalog","base":"REV","asset":"photo","op":"isolate","prompt":"Keep only the bag and its strap."}
```

1. Plan locally with `halleyfy photo plan - --json < photo.json`. Check the proposed files, exact prompt and scope. Even a small removal can transmit the full photo. With no upload authority, stop the remote portion here.
2. With transfer authority and a signed-in workspace, run `halleyfy photo quote - --allow-upload PLAN_ID --json < photo.json` with the returned plan ID. Quoting can upload. Check the quote ID, expiry, maximum USD and remaining project allowance. Selection has a fixed price per image. Other hosted photo operations use token billing capped per image. Keep the approved ceiling separate from the actual charge in the receipt.
3. For an authorized take only, run `halleyfy photo execute QUOTE_ID --max-cost USD --json` using the approved quote and exact maximum. Honor narrower scopes, spending limits and pending approvals. If the route is disabled, leave the original intact. A replacement route needs its own plan.
4. On interruption, use `halleyfy photo status QUOTE_ID --json` first. Continue the same approved take with `halleyfy photo resume QUOTE_ID --max-cost USD --json` when allowed. To request cancellation use `halleyfy photo cancel QUOTE_ID --json`, then confirm settlement. Do not launch a new job to recover an existing result.
5. Check every returned file and digest. Register the returned asset record with `prism import` if needed. Default to the recorded local-only rights. Only when independently authorized, declare the actual owned or licensed rights and redistribution decision when importing the returned mask and saving its derived selection. Bind it to the original and inspect the overlay before acceptance. A changed input, new take or dependent AI operation needs another plan and cap.

### Isolate and reuse

With a registered transparent result named `isolated` (substitute the actual returned asset ID), use its alpha on the original RGB. Review on black, white and the intended backdrop. Inspect holes, fine hair, clear glass and reflective edges. Only accept the reviewed selection. Apply coverage once.

```jsonl
{"base":"REV","asset":"photo","action":"select","mask":"isolated","mode":"alpha","save":"subject"}
{"base":"REV","asset":"photo","action":"preview","mask":"subject","view":"dark","maxSide":720}
{"base":"REV","asset":"photo","action":"preview","mask":"subject","view":"light","maxSide":720}
{"base":"REV","asset":"subject","action":"accept"}
{"base":"REV","asset":"photo","action":"cutout","mask":"subject","save":"foreground"}
```

Use the original and mask as separate elements in a layered layout, or the transparent foreground alone. Keep the product locked and the copy editable. For another background generate only the empty scene when text alone suffices.

### Select, remove, fill or relight

Replace the operation and its settings in the photo request, keeping the real workspace, project, revision and source. Each line is a separate choice.

```jsonl
{"op":"select","prompt":"price sticker on the table"}
{"op":"remove","mask":"sticker","lock":"label"}
{"op":"fill","mask":"sticker","lock":"label","prompt":"A sprig of rosemary on the table"}
{"op":"relight","mask":"surroundings","lock":"label","direction":"side","lighting":"soft overcast daylight lighting"}
```

For selection, use a text description, source-pixel points such as `"points":[{"x":224,"y":165,"label":1}]` or boxes such as `"boxes":[{"x_min":200,"y_min":120,"x_max":250,"y_max":180}]`. Adapt the coordinates to the oriented image. Label 1 includes a point and 0 excludes it. Inspect returned masks individually, especially if multiple objects match. Use `mode:"gray"` for white-on-black coverage and `mode:"alpha"` for transparency. In a still selection opaque means **edit this area**. A legacy retouch keep mask has the opposite purpose. Review the overlay before committing. For masked removal or fill, the source, selection and any lock used to produce the transfer mask need permission to transfer. If authorized, set `rights` and `redistribute` explicitly on the saved selection. Derived assets cannot exceed their inputs’ rights. Relighting sends the source and uses the mask locally. For a local alternative, adjust exposure or temperature. A full redraw requires explicit scope with no protected pixels. Use `redraw:true` instead of a mask and lock only for that case.

For removal and fill, Halleyfy receives a matching white-on-black edit mask. Returned images may still change pixels outside the region. Check the framing before use. With the approved selection and an aligned result registered as `replacement`, composite from the original, then compare the finished edit with that same mask and lock.

```jsonl
{"base":"REV","asset":"photo","action":"composite","mask":"sticker","lock":"label","candidate":"replacement","save":"clean"}
{"base":"REV","asset":"photo","action":"compare","mask":"sticker","lock":"label","candidate":"clean"}
{"base":"REV","asset":"photo","action":"preview","view":"seam","mask":"sticker","candidate":"clean","region":{"x":220,"y":355,"width":128,"height":128}}
```

## Use MCP without shell access

Discover the tools in each server. Use hosted `photo_projects` to find an authorized project. Local preview images fit 768 pixels per side. Hosted previews fit 512. Request smaller full-size regions to inspect edges. Local MCP can inspect, apply, preview and restore without network access. Hosted MCP has no implicit access to a local path. For example, the following local `prism_still` call asks for the actual pixels near the selection edge.

```json
{"request":{"base":"REV","asset":"photo","action":"preview","view":"overlay","mask":"inset","region":{"x":220,"y":355,"width":128,"height":128}}}
```

For a hosted step use the provisioned project ID, local project slug, exact revision and approved workspace files. If the file exists only locally, use an authorized harness that can pass binary chunks. Prepare a stripped PNG with `prepare` or a white edit region with `provider-mask` and save it under a new ID with the actual redistribution rights. After permission, give local `prism_asset` action `export` the base, prepared asset ID, sha256 and matching `approve_transfer`. Pass each chunk's sha256, content_type, bytes, offset and data_base64 to hosted `photo_upload` with project_id and matching approve_transfer. Follow next_offset from zero until complete with 256 KiB chunks except the last, up to 16 MiB per PNG. Use the resulting file_id and digest. Keep raw chunks and tokens out of conversation. If transfer tools are unavailable, request a scoped handoff.

Example hosted `photo_plan` input for an existing authorized image follows. Substitute the actual values.

```json
{"project_id":"PROJECT_ID","project":"catalog","parent":"REV","step":"bag","image":{"file_id":"FILE_ID","sha256":"DIGEST"},"params":{"op":"isolate","prompt":"Keep only the bag and its strap."}}
```

Check the exact maximum and authority. If approved, send the same fields plus `plan_id` and `max_cost_usd` to `photo_execute`. Check `photo_status` by project_id and plan_id. Inspect images with `photo_preview` by file_id. For import, transfer `photo_download` chunks by file_id, sha256 and offset to local `prism_asset` action `import` with the current base, new asset ID, matching `approve_import` digest and declared rights. Confirm the final registration. Continue with the local preview and review steps. File transfer alone never authorizes inference.

## Hand off a verified revision

Run `halleyfy prism validate --json`. Give the next agent the current revision, source and accepted mask IDs, saved recipe, output paths and digests, review findings, unresolved decisions and job receipts with charges. Exclude credentials and private links. With redistribution authority use `halleyfy prism export --base REV --json` then validate the copy. Otherwise resume in the original authorized workspace. Reopen with `prism inspect`, verify the source and inspect the saved derivative before making changes.
