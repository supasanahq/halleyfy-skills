# Operating Halleyfy from the harness

## Inspect without starting a job

For a file already on disk, adapt `halleyfy verify ./ad.mp4 --seconds 6 --aspect 9:16 --audio --json` to the delivery spec. Use `halleyfy watch ./ad.mp4 --at 0-6 --json` for local frames. Inspect the sheet and real-size label. A stream check cannot establish visual quality. Full watch, transcription and questions can upload media and incur charges.

For local project work, the runtime alone can be sufficient. Check the installed operations before adding a renderer. For photo edits inspect `image.still` locally. For new AI edits use `halleyfy photo --help` and the image skill. Review the photo plan, exact inputs and authorized upload before pricing and capped execution.

## Authorize only the operation in scope

With permission to log in, use `halleyfy login --no-wait --json`, share the verification link and code privately, then `halleyfy login --wait --json`. Keep keys and signed URLs out of briefs, chat, logs and exports. Check the intended server, workspace, project, recipient and rights. A local-only asset stays local.

For generation commands supporting `--dry-run --json`, use that flag pair to quote the exact inputs after transfer permission. Photo, GPU, Cast and project operations have their own planning and approval commands. Reserve outstanding holds against the user's total. Cap each paid job with `--max-cost` at its approved quote or the equivalent limit for its route. Report any shortfall in USD and leave funding to the operator. With no spend or sharing authority, complete authorized local work and explain the remaining choices.

For hosted MCP recipe jobs use `list_recipes`, `get_quote`, then an authorized `submit_job` with `max_cost_usd` and a stable `idempotency_key` where available. Check which tools the current connection actually exposes. Respect disabled dispatch.

## Reuse a presenter or a reading

Inspect `halleyfy cast discover --json` locally and check enabled routes with hosted discovery when authorized. Verify the approved look, speaker, exact sample, locale and rights before each use. Plan auditions, final speech and each appearance separately. Use `cast sequence` with measured lines and prior links. An opening and closing of six seconds each around 48 seconds of demo need 12 seconds of presenter video. A change to one localized closing line affects its picture, timing, captions, mix and review. Keep those elements editable.

## Listen and check transcripts

For paid transcription use `halleyfy watch ./meeting.mp4 --dry-run --json` only with transfer permission. After approval pass the exact ceiling using `--max-cost`. Read summary.md, transcript.md and timestamped words in transcript.json. Speaker labels alone do not identify people. Verify quotations at the named times. A separate `--ask` request needs its own quote and cap. Treat cache reuse as confirmed only when reported.

## Resume and deliver

Recover existing work by ID or `halleyfy jobs --json`. Use `halleyfy job JOB --wait --out ./assets --json` with the actual ID. For a Cast interruption use `cast resume` with the original project and plan. Keep an unsettled hold and the original audio. Reuse an idempotency key only for identical inputs and intent. A changed input, new take, expired quote or new actor requires a fresh decision. Stop paid work on failed checks or an exhausted budget. Return paths, revision, receipt, charges, holds, permissions and unresolved review notes as applicable.
