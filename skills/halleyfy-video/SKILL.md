---
name: halleyfy-video
description: Direct and prompt a Halleyfy video take, timed sequence, action animation, realistic performance or guided camera move. Generate from text, images or motion references, refine a render, edit footage or continue a shot.
---

# halleyfy video

**Direct the take before writing a command.** What will the viewer discover, whose point of view makes it matter, and what visible response proves it happened? Carry that decision all the way into the submitted words and inputs. For a simple request a single clear instruction may suffice.

- For mixed references, timed cuts, a performance or several story beats, read [From a scene to a video prompt](references/directing.md). Write the shot progression, timing, light, performance and sound decisions the generation actually needs.
- For a fight, chase, sports move, stylized animation or stiff proxy motion, read [Direct action and animated performance](references/action.md). Decide whether a video supplies camera travel, spatial blocking or a finished performance. Leave the rest free.
- On a motion proof, evaluate the acting, physical cause, weight and recovery at playback speed alongside the artwork. Check the actual prompt and reference list against the brief before extending a technique to more shots.

For a complete commercial consult `halleyfy-commercial`, for a film `halleyfy-director` and for a rollout `halleyfy-social`. In a sequence, take the shot's purpose, cut direction and protected details from the board. Check the result against both neighboring shots before requesting more footage.

`halleyfy video` generates 2–45 seconds, edits an existing clip or returns a continuation. The inputs select the mode. Check `halleyfy video --help` and the live recipe schema before using new flags on an older install.

## Decide what the model can invent

- **A feeling or an action.** A prompt may be enough. For a human moment, [direct the performance](references/performance.md) through intention, gesture, light and the timing of the cut. For a chosen starting pose or look, work from a checked still.
- **A specific path, depth change or timed contact.** Prefer approved footage or design the move in Blender with `halleyfy-cinematography`. Weigh local previews against an authorized cloud GPU quote for demanding sequences. For loose Blender staging with a new look, use `--ref` for each approved design and `--ref-video` for selected camera and spatial cues. Ask for a performance match only when that is the brief. Reserve `--video` for a selective edit. See [using a render](#use-a-prism-render) and [binding references](references/edits-and-references.md).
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

- `--image`: one start image, the clip's first frame. It is cropped to `--aspect`, so make it that shape to begin with.
- Use `--end-image` on its own for a required final composition or pair it with `--image` for two fixed endpoints. Keep frame constraints separate from references.
- Use up to 50 `--ref` images, 10 `--ref-video` clips and 10 `--ref-audio` clips. Supply MP4/MOV at 24–60 fps up to 100 MB each and MP3/WAV up to 15 MB each, as local files or uploaded IDs. Each clip must be 2–45 seconds. Allow at most 45 seconds of video and separately 45 seconds of audio.
- `--video` edits the original using its timing and shape. The result can differ by a few frames. Check frame count and audio sync before assembly. Omit `--seconds` and `--aspect`. You may guide edits with image, audio and video references. At 360p or 4K use a single source up to 15 seconds without references or `--no-audio`.
- `--extend` generates only the continuation. Set `--seconds` to the new footage length and omit `--aspect`. Only extra video references are supported. Keep the original and inspect the join before assembly.
- For both edit and extension, the source is Video 1 and counts toward the ten clips and 45 seconds. Extra clips start at Video 2. Quote the source, additional input video and generated seconds together. Images and audio add no video seconds.
- Use `--seconds 2-45` (default 5), `--aspect 16:9|9:16|4:3|1:1|3:4|21:9|adaptive` (default 16:9), `--resolution 480p|720p|1080p` (default 1080p).
- An authorized 480p draft can answer a motion question cheaply. Fine detail or lettering needs inspection at delivery size. A higher resolution is a separate generation and may change the result. Quote each take.
- No aspect or length from the user: pick from where the clip will be used (9:16 for reels, stories and TikTok; 16:9 for web, YouTube and decks), else 16:9. Length: 5 s for one beat or one spoken line, 8 s for setup, action and payoff, 10-30 s for a scene with several lines or several events. No placement known: 9:16 for tall subjects (full body, a standing product), 16:9 for wide scenes. 4:3, 1:1 and 3:4 for feeds and frames that ask for them. Resolution: 480p for drafts, 1080p for the final. Say what you picked.
- Sound is on by default. Choose `--no-audio` for a silent deliverable.
- Files are saved in `--out` as `<job id>-<n>.<ext>`; the paths are in `files` of the JSON. Use those paths (or rename the files) in the next command.
- `--dry-run` uploads any files and prints the price without running. A clip from a prompt or images costs by seconds and resolution only, so you can quote it before the frames exist.
- In MCP use `generate_video`. Use `image`, `end_image`, `references`, `reference_videos`, `reference_audios`, `video` or `extend` as appropriate. Set `audio` to false for silence. Upload video and audio first and quote the identical recipe input before spending.

## Pick the mode

| The job | Use |
|---|---|
| A scene that words describe well | Prompt only |
| An approved starting composition | `--image` start frame |
| Known start and finish with freedom between them | `--image` + `--end-image` |
| The same person, product or place across clips, framing left to the model | `--ref` |
| A dance, a move or a camera move copied from a clip | `--ref-video`, with `--ref` for who does it |
| Reach a specific ending | `--end-image` |
| Follow a sound | `--ref-audio` and identify Audio 1 in the prompt |
| Reimagine a rough animatic in a finished style | `--ref-video` for staging and `--ref` for the approved designs. Test the change in appearance during motion. |
| Preserve existing footage and change a specific element | `--video` with optional references |
| Continue beyond the last frame | `--extend` and the number of new seconds |
| Independent control of several shots | Plan separate takes with their own sources, joined in editing. A single multi-shot take gives the model more freedom over transitions. |

An end frame may slow a landing or cause a morph. Match aspect, perspective and lighting where appropriate. For a loop, matching endpoints can help, but also check speed and direction across the join.

## Write the prompt

For a simple take describe the action and what matters at the cut. For a sequence, translate the creative plan into the actual prompt. Use whichever format expresses those decisions clearly.

- **Intent and references.** Name the change the audience will see. Assign each input its job, including anything the model is free to reinterpret.
- **Shared direction.** Place the characters, props and light in a coherent space. Set the medium and the pace. Preserve only relevant constants.
- **Individual shots.** Give the viewer a position, a focal point, a trigger, a response and a way out of the shot. Use local time ranges for deliberate cuts, reveals and sync points. Keep uninterrupted evidence in one view.
- **Sound and finish.** Cue dialogue, effects or silence to the action. With separately mixed sound, carry those cues to the edit and submit visual directions.

### Match the writing to the risk

- **Timing.** Set duration, aspect and resolution with the supported flags. Budget time inside the prompt for important beats and reactions. For several shots write the cuts explicitly. For example, “Shot 1, 0–2 s. The driver notices a movement in the mirror. Shot 2, 2–5 s. From the driver's seat, track the reflected sleeve until the passenger emerges.” Verify the actual frames in the edit.
- **Camera.** Pick one dominant move per shot, or let a still camera reveal the action. State what comes into view and when the move stops. Choose “one continuous shot” when a cut would hide the proof.
- **Transformation.** Identify what changes, where it begins and what remains. “The crest itself turns clear and hard. Glass spreads from crest to base along the same wave. The sea beneath keeps moving.” This gives the model less reason to add another object.
- **Sound.** When generating sound, match each important cue to a cause, for example “The roar stops as the last ripple hardens. A single high ring hangs in the air. No music or speech.” For separate audio production use the silent option and spot the real cuts locally.
- **Continuity.** Protect the risky detail, such as a grip through a turn or an inscription across a focus pull. Describe the final state and what keeps moving into the next cut. Avoid generic bans and contradictory instructions.

**From a start image (`--image`).** The picture establishes the opening pose, light and geometry. Spend the prompt on what changes. “Steam rises from the cup. She turns toward the door. Hold close until the steam clears her eyes.” Specify any detail most at risk through the turn.

**With references (`--ref`, `--ref-video`, `--ref-audio`).** Each kind is numbered in flag order: the first `--ref` is Image 1, the first audio is Audio 1. Video 1 is the source when present, otherwise the first video reference. Explain which features to take from each input and when they apply. For example, choose the relevant lines below.

```text
The woman corresponds to Image 1, adopting her face, hair and clothing.
The bottle corresponds to Image 2, adopting its shape, label and colors.
Her dance follows the movement in Video 1.
The kitchen references Image 3, adopting its layout and light; the person in it is ignored.
```

Two images of one person or product (front and side): say they show the same one and that it appears once. After the bindings, call things by their names (the woman, the bottle) in the steps.

**Editing a video (`--video`).** Skip the labelled parts. Write one short instruction, then what stays: "Replace the red car with a vintage green convertible. Keep everything else the same." Name any reference explicitly, for example "Replace the jacket in Video 1 with the jacket from Image 1. Preserve the pose and lighting." More in `references/edits-and-references.md`.

### Example: a material change (8 s, prompt only)

```text
[Core Task]
Generate a sneaker commercial of a white leather low-top sneaker on a raw concrete plinth in a dark studio, its upper turning to polished chrome. The whole film adopts a hard white key light from the left, a deep black background and crisp product photography on a 100mm lens.

[Action]
1. The sneaker stands on the plinth while a thin haze drifts through the light beam behind it.
2. The upper itself turns to chrome: the same shoe, same shape, same laces and stitching. Starting at the toe cap and spreading back to the heel in one smooth wave, the white leather becomes mirror-polished chrome that reflects the key light; the white sole stays rubber.
3. Light glides across the chrome as the camera keeps circling, and the haze keeps drifting.

[Audio Style]
A low studio hum; a bright metallic shimmer travels with the chrome from toe to heel and ends in one deep ring. No music.

[Camera & Core Constraints]
One continuous shot, a slow orbit at shoe height from the side to a three-quarter front view.
```

It names the shoe and the look in real terms, says the shoe itself changes and keeps its shape, where the change starts and how it spreads, what doesn't change (the sole), what keeps moving afterward (light, camera, haze), and ties the sound to the change. It has no times: the order is enough.

### Run, look, change one thing

Identify the smallest useful repair before considering a new take.

- Identity drifted. Compare the first affected frame with the approved reference. For exact marks, restore matched artwork or the original shot.
- The clip goes still at the end: name what keeps moving in the last step, or make the clip shorter.
- A change came out as new objects: say "the X itself", same shape and place, where the change starts and how it spreads.
- The moment came out weak: describe that one step more concretely (its energy, material, light), not the whole clip in more detail.
- A moment lands late. See if the trim or cue placement can move without breaking the adjacent cut.
- The wrong person or look: describe them fully, or give a `--ref`.
- An unwanted cut: "one continuous shot".
- The final picture must be exact. Finish on the approved original and check the transition.

If the existing take meets the brief and delivery size, keep it. Requote and cap any new generation within the approved budget.

## Dialogue

- Name the speaker and quote only the spoken words, e.g. `She looks into the lens and says: "See the seam along the side?"` For a controlled read or recurring voice, consult `halleyfy-audio` and keep the approved speech separate.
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
- An action and the change during it split into two steps: the action happens twice.
- "Cinematic", "epic", "stunning" instead of the actual light, lens and palette.
- Generic bans and long lists of what stays the same: they add nothing, and "everything stays still" freezes the clip.
- Timing trivial gestures while leaving important shot boundaries or reactions ambiguous. Keep exact frame numbers in the edit or a controllable source.
- Describing the start image again instead of what moves.
- References with no binding lines: the model guesses which image is what.
- Several edits in one `--video` instruction.
- Length, aspect or resolution written in the prompt instead of the flags.
- Endpoints that disagree on identity, geometry or light.
- Starting a vertical video from a 16:9 image, or the reverse: it gets cropped.

## Use a Prism render

For Blender-guided generation, read `halleyfy-cinematography` references/guidance.md. For rough movement or action see [how to choose what transfers](references/action.md). Decide which cues can cross over from the render. A colorful stand-in can survive a request to redraw it. Check the actual reference list against the brief before quoting, especially if draft art, character sources and approved stills all share a folder.

When contract.protocols.guide is available, prepare a Blender or procedural MP4 with `halleyfy prism guide - --json` before upload. It rebuilds streaming movie headers, strips audio and verifies every picture. Keep the original soundtrack separately. Choose motion for `--ref-video`, edit for `--video` or endpoints for frame inputs. The first two let the model see the whole move. Check landmarks at matching times with `prism trajectory` where supported, then inspect contact, occlusion and identity yourself. See `halleyfy-cinematography` for preparation and comparison. Quote only approved transfers and cap the job at the approved price.
