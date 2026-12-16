# Halleyfy for agents

Give the agent a deliverable, approved sources and a spending limit. Keep the work in its existing harness. Use the web account for permissions, review and payment. Halleyfy charges in USD per paid job, with no subscription or credits.

Try this brief with an approved product photo and an installed local renderer.

> Make an editable poster and a matching 15-second vertical commercial. Keep the bottle and label intact. Show me the poster and three key frames. No uploads or spending. Report anything you cannot verify.

Start with the [main skill](skills/halleyfy/SKILL.md) to choose guidance for a brief. When `halleyfy skills --help` includes `read`, the CLI can open its matching guides offline without installation. Try `halleyfy skills read halleyfy` or follow a reference with `halleyfy skills read halleyfy-cinematography references/guidance.md`.

## Check compatibility first

| Environment | Available path |
| --- | --- |
| CLI 0.2 | Use `halleyfy doctor --json`, local `verify` and frame sampling with `watch --at`. The unversioned project planner requests remote quotes. |
| Prism 0.1 with CLI 0.4 | Run `halleyfy capabilities --offline --json`. Portable project setup needs no downloads. macOS, glibc Linux and Windows have native media kits. Docker runs rendering in a networkless Linux container. |
| CLI 0.5 | Check the Director, editing, graphics, Blender and GPU protocols separately. Start with [cinematography](skills/halleyfy-cinematography/SKILL.md) and use the [GPU guide](skills/halleyfy-cinematography/references/gpu.md) only for authorized remote renders. |
| Generic shell agent | Load the [overview](skills/halleyfy/SKILL.md) and selected guides, then use the same CLI and JSON results. |
| No CLI or missing operation | Return an edit plan, setup requirements and outstanding approvals. Preserve the source. Never download a tool in response to a creative brief alone. |

Confirm support before use. A quote cannot enable disabled execution. [Try both example briefs](skills/halleyfy/references/projects.md). Local editing needs no account. Remote generation or inspection requires permission to transmit the inputs, a quote and an approved cap. Only an operator may fund the account.

## Edit a photograph from your harness

> Keep the printed label exactly as photographed. Isolate the bottle, show me the edges on light and dark backgrounds, then make the background warmer. Reuse the mask for a second crop. Quote any new work before spending.

Follow the [photo editing walkthrough](skills/halleyfy-image/references/stills.md) with a compatible build. Check for `image.still` in offline discovery and the `photo` command for hosted work. Prism can refine existing masks, adjust colors and compare protected pixels offline. Halleyfy handles AI isolation, selection, removal, fill and relighting through separately authorized jobs. A missing route leaves existing assets usable. No local AI model is needed or offered.

## Choose one installation method

Install the CLI separately with `npm install -g halleyfy` or the [documented installer](https://halleyfy.com/docs/quickstart). The installer defaults to CLI only. On Alpine install libstdc++ first. On Windows use the npm CLI and check platform support. Never assume a native component is available.

### One skill in one project

On a compatible CLI, inspect the bundled catalog first. For Codex use the following commands in the project directory. Use `claude` for Claude Code or `agents` for a harness that reads .agents/skills.

```sh
halleyfy skills list --json
halleyfy skills install --project --harness codex --skill halleyfy-design
halleyfy skills install --project --if-installed
halleyfy skills remove --project --harness codex --skill halleyfy-design
```

Omit `--project` for the home directory. Repeat `--skill` to select several. Without filters, explicit installation selects all bundled skills in both roots. Refresh only existing selections with `--if-installed`. A modified or foreign copy must be reconciled by its owner. Removal leaves projects, accounts and unrelated integrations intact.

From a verified checkout, `sh scripts/install.sh --with-skills --harness claude --skill halleyfy-image` installs the CLI and the selected bundled skill. Use the selector flags only with a CLI supporting them. Plain `--with-skills` selects the whole bundle in both roots. The installer never runs an external skills manager. For separately managed copies use the [Skills CLI](https://skills.sh) interactively, for example `npx skills add supasanahq/halleyfy-skills --skill halleyfy-video`. Update and remove those copies with their original manager.

### Entire plugin in one harness

Use a reviewed local checkout for candidate testing. Run the relevant commands from its root. Start a fresh session to reload skills. The launcher reports a missing CLI without downloading it. The plugin configures no remote account, MCP server or shell hook.

**[Codex](https://developers.openai.com/plugins/build/plugins)**

```sh
codex plugin marketplace add "$PWD"
codex plugin add halleyfy@halleyfy
codex plugin list --marketplace halleyfy --json
```

Remove with `codex plugin remove halleyfy@halleyfy`. For a Git-backed marketplace use `codex plugin marketplace upgrade halleyfy` to refresh it. For local candidate changes remove and add the plugin again after verifying the new checkout.

**[Claude Code](https://code.claude.com/docs/en/plugins-reference)**

```sh
claude plugin marketplace add "$PWD"
claude plugin install halleyfy@halleyfy
claude plugin list --json
```

Use `claude plugin update halleyfy@halleyfy` after refreshing the source. Remove with `claude plugin uninstall halleyfy@halleyfy --keep-data`. Keep just one copy per harness. To roll back, reinstall from the previous verified checkout with its matching CLI. Never overwrite manual changes or project files.

## Skill catalog

| Skill | When to use it |
| --- | --- |
| [halleyfy](skills/halleyfy/SKILL.md) | Choose specialists, check available tools and account for spend |
| [halleyfy-image](skills/halleyfy-image/SKILL.md) | Isolate, select, retouch and grade a photo or generate a new image |
| [halleyfy-video](skills/halleyfy-video/SKILL.md) | Generate footage with reference continuity |
| [halleyfy-audio](skills/halleyfy-audio/SKILL.md) | Direct speech, sound effects, music and dubbing |
| [halleyfy-brand](skills/halleyfy-brand/SKILL.md) | Record rights, protected marks and approved identity |
| [halleyfy-product](skills/halleyfy-product/SKILL.md) | Photograph or recompose a product without changing its label |
| [halleyfy-design](skills/halleyfy-design/SKILL.md) | Lay out posters, thumbnails and responsive variants |
| [halleyfy-motion](skills/halleyfy-motion/SKILL.md) | Choreograph kinetic type, shape changes and joins between 2D, 3D and live footage |
| [halleyfy-director](skills/halleyfy-director/SKILL.md) | Choose a launch concept, demonstrate real software and critique the cut through delivery |
| [halleyfy-cinematography](skills/halleyfy-cinematography/SKILL.md) | Control camera and light, compare rendering options and guide generated takes |
| [halleyfy-storyboard](skills/halleyfy-storyboard/SKILL.md) | Plan shots, transitions and reusable references |
| [halleyfy-commercial](skills/halleyfy-commercial/SKILL.md) | Direct a finished spot with a matching poster |
| [halleyfy-ugc](skills/halleyfy-ugc/SKILL.md) | Prepare a creator ad with consent and truthful claims |
| [halleyfy-prism](skills/halleyfy-prism/SKILL.md) | Assemble, edit, restore and transfer source projects |
| [halleyfy-review](skills/halleyfy-review/SKILL.md) | Critique story, motion, design, sound and campaign cohesion and bound repairs |
| [halleyfy-social](skills/halleyfy-social/SKILL.md) | Plan weekly Instagram content, campaign arcs, placement copy and selective variants |
| [halleyfy-localization](skills/halleyfy-localization/SKILL.md) | Review translations, speech timing and pronunciation |

[Agent guide](https://halleyfy.com/docs/for-agents) · [Pricing](https://halleyfy.com/docs/pricing) · [License](LICENSE)
