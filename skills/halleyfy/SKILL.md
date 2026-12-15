---
name: halleyfy
description: Start a Halleyfy brief, route a launch or campaign to creative skills, discover local tools, estimate USD costs, inspect clips or recover previous work.
---

# Start from the requested deliverable

Identify the approved sources, protected details, formats, duration, review owner and budget. Work inside the agent's authorized directory. A website link is for account setup, permission or review. Keep production in the harness.

For a creative brief, start with the audience, the change they should notice and the evidence you can show. Use the existing project and approved brand material. State reasonable creative assumptions. Ask only about missing decisions that materially affect the result, rights or spend.

## Direct an editable presenter sequence

Start with `halleyfy cast discover --json` on a compatible build. Keep local work offline. For authorized hosted work, use `halleyfy cast discover --hosted --json` to check schemas, recipients and availability. Match the workspace, project, voice revision, approved look, locale and rights before each use. Never install components, sign up, transfer a recording or make a paid call from discovery.

Plan and approve auditions, final speech and each appearance separately in USD. Use `cast resume` with the project and plan after an interruption. If a submission is unsettled, preserve its hold and original audio. A new take needs a new decision. Use `cast sequence` with measured lines and prior links for each locale. Keep screen capture, speech, captions, music and generated effects editable. An opening and closing of six seconds each around 48 seconds of demo need 12 seconds of presenter video. A change to the German closing line affects that line and its own picture, timing, captions, mix and review.

## Choose the lead skill

Use the installed skill for the **whole request** first. Then bring in a specialist where a shot, post or revision needs it. A video command makes a take. The agent still directs the finished piece.

- **Launch film, explainer or animated story** → `halleyfy-director` for the creative idea, proof and cut. Use motion for type and movement, cinematography for physical shots and audio for the score and mix.
- **Week of Instagram assets or a coordinated rollout** → `halleyfy-social` for the editorial plan. Direct only the films that need it. Keep one calendar, shared sources and one total budget.
- **One finished product ad** → `halleyfy-commercial`. **One poster or carousel** → `halleyfy-design`. **One source clip** → `halleyfy-video`. Keep a specified edit scoped to the requested change.
- **Photo editing** → `halleyfy-image` for selections, background removal, cleanup, relighting, masked color adjustments and previews. Use `halleyfy-product` when original packaging must stay exact. Discover `image.still` for local work. For a new AI edit, check `halleyfy photo --help` and use the photo plan, authorized upload, quote and capped execution sequence. Keep AI work inside Halleyfy.
- **Critique or weak cut** → `halleyfy-review`. Diagnose the existing work before proposing a new take.

Use a lightweight creative review as you work. Try the concept against the evidence, inspect a rough sequence or layout, check the riskiest finished detail before scaling, then revisit the actual exports. Keep what works and repair the weakest point within scope. Fold these judgments into the work you already have permission to do. Follow requested review milestones. For a treatment or calendar alone, stay with the creative guidance. Skip tool discovery and production steps unless feasibility, pricing or execution is part of the request. If a specialist is absent, apply these principles with available tools.

## Discover before acting

- Check `command -v halleyfy`. If missing, ask for a verified CLI or use the tools the harness already exposes. Never bootstrap downloads or integrations from a media request alone.
- Run `halleyfy capabilities --offline --json` on a Prism build. Check `contract.protocols`, `components` and `operations`. A supported brief operation may still need a separate component or a remote quote. For a missing component, report its size, license, platform and setup remedy. On CLI 0.4, preview `halleyfy prism setup --dry-run --json` before requesting downloads. Use `--component runtime` for offline project work. Never substitute hosted execution for a local failure. Keep the existing project intact.
- CLI 0.2 can inspect an existing file without Prism. Use `halleyfy verify ./ad.mp4 --seconds 6 --aspect 9:16 --audio --json` for stream checks and `halleyfy watch ./ad.mp4 --at 0-6 --json` for local frames. Adapt the limits. Inspect the sheet and real-size label. Full watch, transcription and questions can upload media and incur charges.
- Local stdio MCP offers `prism_capabilities`, `prism_project` and the `campaign_*` tools. Remote MCP has no host filesystem. Ask for `project_handoff` at a local boundary. A browser session belongs to the operator.

## Pick the discipline

Load only relevant installed skills. Each name below has the prefix `halleyfy-`. Missing guidance never implies permission to install anything.

| Need | Skill |
| --- | --- |
| New source material | image, video or audio |
| Existing photograph, selection or protected edit | image |
| Layout, type and final-size stills | design |
| Timed movement or software demos | motion |
| Edit, render, restore or transfer source | prism |
| Compare proofs and decide on repairs | review |
| Product accuracy and lighting | product |
| Reusable identity, licenses and restrictions | brand |
| Complete film from brief to delivery | director |
| Camera paths, lens, focus and lighting | cinematography |
| Shot list before generation | storyboard |
| A finished advertisement | commercial |
| Creator-led scripts, releases and claims | ugc |
| Editorial campaigns, multiple formats or languages | social or localization |

## Separate local work from new spend

Read [campaign planning and recovery](references/projects.md) when preparing, pricing or resuming actual production of a set of deliverables. Without transfer or spend authority, finish supported local steps and return the missing inputs or a bounded proposal. A login, prepaid funds, an earlier job and a request for a quote never authorize a new charge.

After explicit network permission, check `halleyfy whoami --json`. For an operator-approved login use `halleyfy login --no-wait --json`, share the verification link and code privately, then `halleyfy login --wait --json`. Keep keys and signed URLs out of briefs, chat, logs and exports. Read `halleyfy capabilities --json` for current recipes. Confirm permission to share each reference **before** a dry run, including audio or a proxy.

For generation commands supporting `--dry-run --json`, quote the exact job with that flag pair. The photo workflow uses its own plan and quote commands. Include variants, retries and paid review in the total. Require approval and enforce each share with `--max-cost` in USD. Never add funds. For a shortfall report required and available USD and leave funding to the operator. For remote MCP use `list_recipes`, `get_quote`, then an authorized `submit_job` with `max_cost_usd` and a stable `idempotency_key` where available. Respect narrower delegated permissions and disabled dispatch.

On uncertain completion recover the existing job by ID or `halleyfy jobs --json`. Use `halleyfy job JOB --wait --out ./assets --json` with the actual ID. Reuse the same inputs and key only for the same intent. A changed input, new take, expired quote or new actor requires a fresh decision. Stop at a failed check or exhausted budget. Return paths, revision, receipt, charges, holds, permissions and unresolved review notes.

## Listening and transcripts

For paid transcription use `halleyfy watch ./meeting.mp4 --dry-run --json` only with transfer permission. After approval pass the exact ceiling using `--max-cost`. Read summary.md, transcript.md and timestamped words in transcript.json. Speaker labels alone do not identify people. Verify quotations at the named times. A separate `--ask` request needs its own quote and cap. Treat cache reuse as confirmed only when reported.
