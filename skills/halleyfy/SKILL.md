---
name: halleyfy
description: Navigate Halleyfy for an open brief, choose creative skills and CLI or MCP tools, check availability and USD costs, or recover existing work. Start here for multi-part productions or an unfamiliar task.
---

# Start from the requested deliverable

**Take responsibility for the creative result.** For a new piece decide what the audience should notice or feel, how the medium can make it happen and what evidence would persuade you the idea worked. For a narrow edit keep the chosen direction. Use the smallest useful proof available within scope. The [Design Council framework](https://www.designcouncil.org.uk/resources/framework-for-innovation/) is useful when an open brief needs alternatives before production.

Carry the idea into the actual prompt, performance direction or edit. For “make this library feel welcoming after dark,” a still might show a lit desk reflected across a wet pavement, with one empty chair nearest the door. A film can stay outside until a librarian looks up and pulls that chair out. In sound the chair slides forward as the rain recedes. A producer would protect the gesture and the chair sound before spending on a complex street shot.

Read the proposed request as if it were the only note the artist received. If a faithful result could omit the central idea, change the request or the inputs. Keep the thinking proportional. Planning and prompt-only work can end with the actual creative material without generating anything.

Find out what the viewer should notice, which source material is approved and what must survive unchanged. Work from the current revision when one exists. Let audience, placement, rights, budget and timing shape the idea. State reasonable assumptions. Ask only where a missing fact changes the work, permission or spend.

Use this guide to find the smallest useful set of skills. An agent directing a finished film owns the cut. A video command produces a take. For a treatment, critique or calendar alone, stay with creative guidance unless feasibility or pricing matters. A production request belongs in the authorized workspace. Leave account setup, permissions and publishing decisions with the operator.

## Find the lead skill

Choose by the requested result. If one skill covers the job, stay there. For mixed work, consult the relevant specialist at the decision it can improve. Share the same approved sources, constraints and budget across them.

| The user wants | Start with | What it helps decide |
| --- | --- | --- |
| A finished ad | `halleyfy-commercial` | Which product detail earns attention and how to prove it |
| A film, launch, explainer or story | `halleyfy-director` | Concept, continuity, edit and sound across shots |
| A video generation prompt | `halleyfy-video` | A playable screenplay with camera, light, sound and reference directions |
| A board or shot list | `halleyfy-storyboard` | Opening and closing states, timing and dependencies for planning |
| A campaign or local adaptation | `halleyfy-social` or `halleyfy-localization` | Editorial variation, language, reading time and reuse |
| A creator-led demonstration | `halleyfy-ugc` | Performance, evidence, disclosures and consent |
| A poster, carousel or animated graphic | `halleyfy-design` or `halleyfy-motion` | Hierarchy, layout, typography and choreography |
| One photograph, clip or sound | `halleyfy-image`, `halleyfy-video` or `halleyfy-audio` | Make, edit or direct that source |
| A revision, export or handoff | `halleyfy-prism` | Preserve approved layers and change only what was asked |
| A second opinion or a weak result | `halleyfy-review` | Locate the issue in the real proof and weigh possible repairs |

Open an installed skill by name and follow its relevant references. A compatible CLI can also display bundled guides, examples and script source offline. Paths are relative to the skill root. Reading a file never executes it. Use `halleyfy skills list --json` for names and revision, `halleyfy skills read halleyfy-commercial` for a guide, or `halleyfy skills read halleyfy-commercial references/advertising.md` for a linked file. The bundle can differ from installed copies. If a guide is missing, use available guidance and check the actual tools. Never bootstrap an integration or download software on the strength of a media request.

## Where does the shot need control?

- **Identity and proof.** Consult `halleyfy-brand` for rights and reusable identity, `halleyfy-product` for real packaging, materials and unseen surfaces. Preserve exact type, UI and marks in registered sources or editable layers. A new setting may need only a background behind a protected photograph.
- **Physical movement.** If the idea depends on a timed reveal, an orbit, contact, parallax or repeating the same perspective across variants, consider Blender in `halleyfy-cinematography` even if the brief never names 3D. A simple cut or existing shot may already establish the fact. On routes that accept a Blender motion guide, pair simple blocking (`--ref-video`) with the approved look (`--ref`). Read `halleyfy-cinematography` references/guidance.md before rendering. Use `--video` for a targeted change to footage worth keeping. Endpoints leave the path open. Compare movement, contact and labels to the original. Keep the render wherever precision is essential.
- **Photographic credibility.** Use `halleyfy-cinematography` for vantage point, lens, light and focus. Combine `halleyfy-image` for believable materials, skin and a consistent starting frame with `halleyfy-video` for purposeful gestures and reactions. Where timing and identity are flexible a single generated clip may be enough.
- **Performance and sound.** Use `halleyfy-audio` for intent, delivery, music, effects and listening checks. Distinguish preset speech from a permitted one-time Fish Audio reference reading. Check Cast availability and use its phrase controls for directed speech. A speaking portrait also needs `halleyfy-video` and separate likeness rights.

Judge the weakest assumption while changes are cheap. A still can test a material, a rough cut can test timing and a short moving proof can expose drift. Inspect the finished export at speed and in its intended crop. Listen to the mix and check the muted cut where relevant. Reuse successful work. Describe anything you could not verify.

## Match the tools to the task

- **CLI.** Check `command -v halleyfy` and `halleyfy capabilities --offline --json`. Look at the relevant `contract.protocols`, `components` and `operations`. General readiness says little about an optional worker. Use command help for exact inputs. For missing components preview `halleyfy prism setup --dry-run --json` or the specialist setup plan and report platform, license and download size when known.
- **Rendering.** For a costly shot compare local capacity (`halleyfy prism compute --json`) with optional cloud GPU frame rendering. `halleyfy prism gpu plan - --json` is offline. A missing local worker still allows planning. The cinematography skill covers preview strategy, remote quotes, PNG assembly and separate transfer and cost approvals. Never switch to paid rendering automatically.
- **MCP.** Local stdio offers `prism_capabilities`, `prism_project` and specialist tools. A hosted connection sees permitted service operations and cannot read host files. Use `project_handoff` at that boundary. Respect narrower delegated permissions and paused routes.
- **Hosted work.** With network permission confirm the workspace using `halleyfy whoami --json`. Use `halleyfy capabilities --json` for recipes, `halleyfy capabilities --creative --json` for creative operations, and authenticated `halleyfy cast discover --hosted --json` for enabled presenter and voice routes. Offline Cast discovery only describes the client.

## Protect the work and budget

Check permission **before** sending any reference, proxy, sample or plan metadata. Even a dry run can upload files. Quote the actual inputs, include variants and paid review in one total, and enforce each approved USD ceiling. A login, balance or quote never grants spending authority. Never add funds. Recover uncertain jobs by ID before considering another take.

For production details see [authorization, quotes, delivery and recovery](references/operations.md). For a group of deliverables read [campaign planning and recovery](references/projects.md). Keep revisions, permissions, job IDs, costs, holds and remaining review notes with the work.
