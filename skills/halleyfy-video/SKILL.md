---
name: halleyfy-video
description: Write screenplay-style prompts for Halleyfy video generation. Direct a take, timed sequence, action animation, realistic performance or guided camera move. Generate from text or references, edit footage or continue a scene.
---

# halleyfy video

**Write the actual video prompt as a short screenplay.** Put us in a place, let something happen and show how it changes what happens next. Weave the camera, light, performance and sound into the action. Give the user or the model one self-contained screenplay per generation. A storyboard can help plan the film. Leave panel numbers, frame lists and shot tables on the board.

- For dialogue, references, deliberate cuts or several story beats, read [Writing the scene for the model](references/directing.md). For one simple action, a line of present-tense action can carry the scene.
- For a fight, chase, sports move, stylized animation or stiff proxy motion, read [Direct action and animated performance](references/action.md). Decide whether a video supplies camera travel, spatial blocking or a finished performance. Leave the rest free.
- On a motion proof, evaluate the acting, physical cause, weight and recovery at playback speed alongside the artwork. Check the actual prompt and reference list against the brief before extending a technique to more shots.

For a complete commercial consult `halleyfy-commercial`, for a film `halleyfy-director` and for a rollout `halleyfy-social`. In a sequence, carry the purpose, screen direction and protected details across takes. Check the result against both neighbors before requesting more footage.

`halleyfy video` generates new clips, edits an existing clip or returns a continuation. The inputs select the mode. Check `halleyfy video --help` and the live recipe schema before using new flags on an older install.

## Decide what the model can invent

- **A feeling or an action.** A prompt may be enough. For a human moment, [direct the performance](references/performance.md) through intention, gesture, light and the timing of the cut. For a chosen starting pose or look, work from a checked still.
- **A specific path, depth change or timed contact.** Prefer approved footage or design the move in Blender with `halleyfy-cinematography`. Weigh local previews against an authorized cloud GPU quote for demanding sequences. On routes that accept motion references, use `--ref` for each approved design and `--ref-video` for selected camera and spatial cues. Ask for a performance match only when that is the brief. Reserve `--video` for a selective edit. See [using a render](#use-a-prism-render) and [binding references](references/edits-and-references.md).
- **An exact result.** Generated movement can drift even between correct endpoints. Preserve the measured render or footage wherever the path or contact must hold. Use generated surroundings where they match. Keep exact [product views](references/product.md), UI and lettering in verified source layers.

## Direct a photo presenter

For a recurring speaking host use `halleyfy cast discover --json`. A permitted local recording can supply a still through `cast prepare`. Review the subject and framing first. Keep the full recording local. The photo route accepts one approved portrait and finished speech. It cannot learn mannerisms or train a twin. Direct a small smile or one open palm against a phrase. Check the exact tier, resolution, movement, transfer and measured seconds before approving each shot.

Run `cast check` with clip and audio. For the edit, request a silent picture copy at the timeline frame rate. Listen once to the speech track alone and check it against the lips at the first and last words. Inspect identity, wardrobe and fingers at cuts. Record uncertain gestures separately from measured defects. A motion retake reuses the speech digest and requires its own quote.

## Choose the local path first

Check `command -v halleyfy` and `halleyfy capabilities --offline --json` on a compatible build. If the CLI or component is missing, report the platform and approved setup option. Avoid automatic downloads, sign-in or remote fallback. For existing clips inspect local frames with `halleyfy watch ./clip.mp4 --at 0-3 --json`. Use Prism for cuts, typography, captions and assembly. Keep approved source layers intact. Require permission for any identifiable person, performance, likeness and voice. Verify the first and last frame, both sides of each cut, any face and all protected text. Return shot IDs, timings, editable source and review notes.

For authorized remote work only, check `halleyfy whoami --json`. Let the operator complete any needed login. Consult the current command help and live rates. Examples describe inputs. Obtain permission for the transfer, quote, then cap every new billable attempt, including paid inspection.

Don't pass `--local` or `--live` unless the user asks.

## Spending and recovery

- Quote the exact inputs with `--dry-run --json`. A quote can upload references, audio or a proxy. Confirm permission to share the source before that step.
- Use the user's approved budget. Without spending authority, report the maximum and wait. A login, a balance or permission to fund the account alone never authorizes generation.
- Cap each job with `--max-cost` at its approved quote. Include variants, paid reviews and retries in the total. For several deliverables, use the project workflow in the halleyfy overview or sum every quote before starting. Never give each job the entire budget.
- Keep the job ID and any uploaded file IDs. For an interrupted generation, reuse the same idempotency key and inputs or recover with `halleyfy jobs --json` and `halleyfy job <id> --wait --out ./assets --json`. Check the files before reporting success. Report paths, actual USD and anything you could not verify.

## Quote the requested inputs

```bash
halleyfy video "<prompt>" --seconds 8 --aspect 16:9 --resolution 1080p --dry-run --json --out ./assets
```

- **New clips.** On Kling 4.5 use 3–45 seconds, 480p or 1080p with sound. Choose text, frame constraints or up to nine `--ref` images. Video and audio references are unavailable for new Kling clips. Check the active recipe before planning around a guide.
- **Frame constraints.** Use `--image` for a start, `--end-image` for a finish or both for a path between them. Match the intended shape in the supplied images. Omit `--aspect` for Kling frame animation. Keep endpoints separate from references.
- **Mixed references where supported.** HappyWan can take up to 50 `--ref` images, 10 `--ref-video` clips and 10 `--ref-audio` clips. Supply MP4/MOV at 24–60 fps up to 100 MB each and MP3/WAV up to 15 MB each, as local files or uploaded IDs. Each clip must be 2–45 seconds. Allow at most 45 seconds of video and separately 45 seconds of audio.
- `--video` edits the original using its timing and shape. The result can differ by a few frames. Check frame count and audio sync before assembly. Omit `--seconds` and `--aspect`. You may guide edits with image, audio and video references. At 360p or 4K use a single source up to 15 seconds without references or `--no-audio`.
- `--extend` generates only the continuation. Set `--seconds` to the new footage length and omit `--aspect`. Only extra video references are supported. Keep the original and inspect the join before assembly.
- For both edit and extension, the source is Video 1 and counts toward the ten clips and 45 seconds. Extra clips start at Video 2. Quote the source, additional input video and generated seconds together. Images and audio add no video seconds.
- Set `--seconds` for new clips (default 5) and extensions (2–45 new seconds). For text or reference generation use `--aspect 16:9|9:16|4:3|1:1|3:4|21:9|adaptive` (default 16:9). Choose `--resolution` from the active mode (default 1080p).
- An authorized 480p draft can answer a motion question cheaply. Fine detail or lettering needs inspection at delivery size. A higher resolution is a separate generation and may change the result. Quote each take.
- No aspect or length from the user: pick from where the clip will be used (9:16 for reels, stories and TikTok; 16:9 for web, YouTube and decks), else 16:9. Length: 5 s for one beat or one spoken line, 8 s for setup, action and payoff, 10-30 s for a scene with several lines or several events. No placement known: 9:16 for tall subjects (full body, a standing product), 16:9 for wide scenes. 4:3, 1:1 and 3:4 for feeds and frames that ask for them. Resolution: 480p for drafts, 1080p for the final. Say what you picked.
- Sound is on by default. For a silent deliverable use `--no-audio` only where supported, otherwise remove the track in the edit.
- Files are saved in `--out` as `<job id>-<n>.<ext>`; the paths are in `files` of the JSON. Use those paths (or rename the files) in the next command.
- `--dry-run` uploads any files and prints the price without running. A clip from a prompt or images costs by seconds and resolution only, so you can quote it before the frames exist.
- In MCP use `generate_video`. Use `image`, `end_image`, `references`, `reference_videos`, `reference_audios`, `video` or `extend` as appropriate. Set `audio` to false only where supported. Upload video and audio first and quote the identical recipe input before spending.

## Pick the mode

| The job | Use |
|---|---|
| A scene that words describe well | Prompt only |
| An approved starting composition | `--image` start frame |
| Known start and finish with freedom between them | `--image` + `--end-image` |
| The same person, product or place across clips, framing left to the model | `--ref` |
| A dance or camera move copied from a clip | On a motion-reference route, `--ref-video` for movement and `--ref` for who performs it |
| Reach a specific ending | `--end-image` |
| Follow a sound | Where supported, `--ref-audio` and identify Audio 1 in the prompt |
| Reimagine a rough animatic in a finished style | Where supported, `--ref-video` for staging and `--ref` for the approved designs. Test the change in appearance during motion. |
| Preserve existing footage and change a specific element | `--video` with optional references |
| Continue beyond the last frame | `--extend` and the number of new seconds |
| Independent control of several shots | Plan separate takes with their own sources, joined in editing. A single multi-shot take gives the model more freedom over transitions. |

An end frame may slow a landing or cause a morph. Match aspect, perspective and lighting where appropriate. For a loop, matching endpoints can help, but also check speed and direction across the join.

## Write the prompt

Use a compact scene heading such as `INT. TRAIN CAB – NIGHT` when it helps place us. Write what we can see and hear in present tense. Give the subject something to do, let a cue interrupt or change the action, and stay long enough to see the consequence. A paragraph break gives the reader room. Call a cut only when you want a visible edit.

- **Stage the scene.** Establish the medium, where people and objects are relative to one another, the source of light and any detail that must survive motion. Give each supplied reference a specific job. Keep internal notes and unused assets out of the prompt.
- **Direct attention.** Set framing, height and focus. Let the action motivate a move or a held view. Say where the camera settles. For uninterrupted evidence ask for one continuous take and give the camera a path that can actually see it.
- **Direct the performance and mix.** Put a look, weight shift or hesitation where it affects the next action. Give each speaker a name and a delivery cue, quoting only the words spoken. Place effects, ambience and intended silence against their causes. Keep separate mix notes in the edit.
- **Give it time.** Read the scene at playback speed, including pauses. Use natural order first. Anchor a required reveal, cut or sync point in local seconds right where it happens. Keep exact frame numbers in the edit. Set duration, aspect and resolution through supported controls.

**With a start or end image.** Spend words on the motion that leaves or reaches the supplied pose. “Steam rises from the cup. She turns toward the door. Hold close until the steam clears her eyes.” Preserve any detail at risk through the turn.

**With references.** Number each kind in flag order. The first `--ref` is Image 1. A source clip is Video 1, otherwise the first supported video reference is Video 1. The first sound guide is Audio 1. Bind each once, then use consistent names in the scene. “Image 1 defines Ana's face and jacket. Image 2 and Image 3 show opposite sides of her single red flask.” Use only inputs the selected mode accepts.

**Continuing a video (`--extend`).** Pick up the movement, light, eyeline and sound already in progress. Write just the new action. Avoid replaying the lead-in.

**Editing a video (`--video`).** Keep a targeted change short. “Replace the jacket in Video 1 with the jacket from Image 1. Preserve the pose and lighting.” See [edits and references](references/edits-and-references.md).

### Example • a material change in eight seconds

```text
INT. PRODUCT STUDIO – NIGHT

A white leather low-top sits on raw concrete against black. A hard strip of light from the left catches the toe. In one continuous take we arc slowly at shoe height from the side toward the front.

Where the light touches, the leather itself turns to mirror chrome. A bright metallic shimmer travels with the change from toe to heel. The stitching stays in place, the laces stay white and the rubber sole stays matte.

The camera settles at a three-quarter view as the last patch of leather gives way. One low ring fades into the studio hum. A ribbon of haze keeps drifting behind the shoe. No music or speech.
```

### Run, look, change one thing

Identify the smallest useful repair before considering a new take.

- Identity drifted. Compare the first affected frame with the approved reference. For exact marks, restore matched artwork or the original shot.
- The clip goes still at the end: name what keeps moving after the action, or make the clip shorter.
- A change came out as new objects: say "the X itself", same shape and place, where the change starts and how it spreads.
- The moment came out weak: make the cause, force or visible consequence more specific.
- A moment lands late. See if the trim or cue placement can move without breaking the adjacent cut.
- The wrong person or look: describe them fully, or give a `--ref`.
- An unwanted cut: "one continuous shot".
- The final picture must be exact. Finish on the approved original and check the transition.

If the existing take meets the brief and delivery size, keep it. Requote and cap any new generation within the approved budget.

## Dialogue

- Give a speaker cue with delivery, then the line on its own. Quote only the spoken words. See the [selfie scene](references/ugc-ads.md). For a controlled read or recurring voice, consult `halleyfy-audio` and keep the approved speech separate.
- Keep the user's words. Give the language when it isn't English, and the voice and delivery: "warm, late twenties, casual, a small laugh, close phone-mic sound".
- One speaker per clip is safest. With two, name the speaker of every line.
- Clean, complete sentences, about 2.5 words per second: at most 12 words in 5 seconds, 20 in 8. Finish a second before the end.
- Add "no subtitles" to the constraints, or the line may be burned into the picture.
- No speech wanted: say so ("she stays silent"), or the model may invent some.

## Text and logos

Generated marks of any size can change. Keep headlines and exact logos editable and check their placement through motion.

## Use-case guides

Load the guide that resolves the current question.

| Making | Read |
|---|---|
| Product videos, packshots in motion, food and drink, app promos | `references/product.md` |
| UGC ads, talking heads, testimonials, spokesperson lines | `references/ugc-ads.md` |
| Fashion films, lookbooks, beauty, models | `references/fashion.md` |
| Transformations, reveals, freezes, transitions, loops | `references/effects-and-transitions.md` |
| Reels, TikToks, Shorts, vertical hooks | `references/social-vertical.md` |
| Mixed references, motion transfer, editing or extending a clip | `references/edits-and-references.md` |
| Watching a video, finding a moment, checking a clip, cutting with ffmpeg | `references/watching-and-editing.md` |
| Making a person in a clip say new words, fixing a clip's dialogue, dubbing into other languages | `references/lipsync-and-dubbing.md` |
| Voices, sound effects and music | the `halleyfy-audio` skill |

## Check the clip

Use `halleyfy verify clip.mp4 --seconds 8 --aspect 16:9 --audio --json` with the brief's values. Omit `--audio` for a silent request and check for silence. For extensions, verify only the new duration. Inspect contact sheets with `halleyfy watch clip.mp4 --at 0-8 --json`, covering the actual duration in spans. Both commands are local and free. Check the first and last frame, motion, label fidelity and timing. For spoken words, quote and cap a full watch separately. See `references/watching-and-editing.md`.

## Finding past results

- Find a job: `halleyfy jobs --search "<words>" --since 7d`.
- Download it again: `halleyfy job <id> -o <dir>`.
- Results are kept 30 days, then deleted.

## Exit codes

| Code | Meaning | Do this |
|---|---|---|
| 0 | Done | Use `files`. |
| 1 | Error | Inspect the receipt and job ID before retrying. Reuse an existing idempotency key only for the identical approved intent. |
| 2 | Over a cost limit | Tell the user the price and the limit. Don't raise `--max-cost` yourself. |
| 3 | Job failed | Check the error and settlement. A content block ends that attempt. Report the returned category without guessing a cause or automatically resubmitting. Requote and obtain approval before a new take. |
| 4 | Insufficient funds | Report the shortfall. Leave funding to the operator. A deposit cannot authorize a job. |

## Before you hand it over

Review the actual export at speed with sound where possible. Inspect local frames around difficult cuts and compare speech to the approved script. Full `watch` can transfer media and incur charges. Use it only within approved scope. Identify any unchecked aspect.

If `watch` can't run, don't skip the check without a word:

- Not enough balance (exit 4): look at the picture for free with `halleyfy watch <file> --at 0-<its length in seconds>`, and tell the user the speech wasn't checked and why. Offer a top-up as in the exit-code table.
- `ffmpeg_missing`: tell the user ffmpeg is needed and ask how to get it (see ffmpeg in `references/watching-and-editing.md`). Until then, say the video wasn't watched.

## Common mistakes

- A person, product or place with no description in a prompt-only clip: the model invents one.
- "X turns into Y" without saying it is X itself that changes, and how: new objects appear next to X.
- Unintended stillness after the main event.
- No line about music or speech: the model picks its own.
- Describing the same move twice when the change should happen during it.
- "Cinematic", "epic", "stunning" instead of the actual light, lens and palette.
- Generic bans and long lists of what stays the same: they add nothing, and "everything stays still" freezes the clip.
- Timing trivial gestures while leaving important shot boundaries or reactions ambiguous. Keep exact frame numbers in the edit or a controllable source.
- Describing the start image again instead of what moves.
- References with no binding lines: the model guesses which image is what.
- Several edits in one `--video` instruction.
- Length, aspect or resolution written in the prompt instead of the flags.
- Endpoints that disagree on identity, geometry or light.
- Supplying a start frame in a different shape from the intended delivery.

## Use a Prism render

For Blender-guided generation, read `halleyfy-cinematography` references/guidance.md. For rough movement or action see [how to choose what transfers](references/action.md). Decide which cues can cross over from the render. A colorful stand-in can survive a request to redraw it. Check the actual reference list against the brief before quoting, especially if draft art, character sources and approved stills all share a folder.

When contract.protocols.guide is available, prepare a Blender or procedural MP4 with `halleyfy prism guide - --json` before upload. It rebuilds streaming movie headers, strips audio and verifies every picture. Keep the original soundtrack separately. Choose motion for `--ref-video`, edit for `--video` or endpoints for frame inputs. The first two let the model see the whole move. Check landmarks at matching times with `prism trajectory` where supported, then inspect contact, occlusion and identity yourself. See `halleyfy-cinematography` for preparation and comparison. Quote only approved transfers and cap the job at the approved price.
