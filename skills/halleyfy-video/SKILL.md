---
name: halleyfy-video
description: Generate from text, first or last frames or mixed references, edit a video or extend it. Direct motion, dialogue, sound and continuity.
---

# halleyfy video

For a complete launch, use halleyfy-director if installed. For a week of assets start with halleyfy-social. In a sequence, take the shot's purpose, first and last image, cut direction and protected details from the board. Translate only this take into the prompt below. Check the return against both neighboring shots before requesting more footage. Keep exact UI and typography in the editable composition.

`halleyfy video` generates 2–45 seconds, edits an existing clip or returns a continuation. The inputs select the mode. Check `halleyfy video --help` and the live recipe schema before using new flags on an older install.

The model fills in whatever the prompt leaves open. "A woman" becomes whoever it likes. "The wave turns into glass" becomes new glass shapes next to a wave that keeps moving. A clip with nothing named after its main event stands still to the end. So the prompt's job is to state, plainly and completely, everything that has to be true. The model takes care of physics, in-between frames and the sounds of what it shows.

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
- **Draft at 480p, finish at 1080p.** 480p costs a quarter of 1080p and shows the motion, timing and sound just as well. Quote each take. A higher resolution is a separate generation and may change the result.
- No aspect or length from the user: pick from where the clip will be used (9:16 for reels, stories and TikTok; 16:9 for web, YouTube and decks), else 16:9. Length: 5 s for one beat or one spoken line, 8 s for setup, action and payoff, 10-30 s for a scene with several lines or several events. No placement known: 9:16 for tall subjects (full body, a standing product), 16:9 for wide scenes. 4:3, 1:1 and 3:4 for feeds and frames that ask for them. Resolution: 480p for drafts, 1080p for the final. Say what you picked.
- Sound is on by default. Choose `--no-audio` for a silent deliverable.
- Files are saved in `--out` as `<job id>-<n>.<ext>`; the paths are in `files` of the JSON. Use those paths (or rename the files) in the next command.
- `--dry-run` uploads any files and prints the price without running. A clip from a prompt or images costs by seconds and resolution only, so you can quote it before the frames exist.
- In MCP use `generate_video`. Use `image`, `end_image`, `references`, `reference_videos`, `reference_audios`, `video` or `extend` as appropriate. Set `audio` to false for silence. Upload video and audio first and quote the identical recipe input before spending.

## Pick the mode

| The job | Use |
|---|---|
| A scene that words describe well | Prompt only |
| The opening shot must look exactly right (most ads) | `--image` start frame |
| The last frame must be exact too: an orbit to a set side, a push into a detail, a loop | `--image` + `--end-image` |
| The same person, product or place across clips, framing left to the model | `--ref` |
| A dance, a move or a camera move copied from a clip | `--ref-video`, with `--ref` for who does it |
| Reach a specific ending | `--end-image` |
| Follow a sound | `--ref-audio` and identify Audio 1 in the prompt |
| Change something in an existing clip | `--video` with optional references |
| Continue beyond the last frame | `--extend` and the number of new seconds |
| Several shots that must each look exact | One clip per shot, each from its own start frame, joined in editing. One multi-shot clip keeps in-camera transitions but only its first shot is pinned. Offer the user the choice. |

**An end frame is a constraint.** The model spends the clip getting there: motion slows as it arrives, and an effect morphs toward the picture instead of happening its own way. Use one when the final picture matters more than the energy on the way. Make it by editing the start frame with `halleyfy image` (same shape), changing only what differs at the end. Two frames made separately differ in small ways, and the model morphs between them. The same image as start and end gives a loop.

## Write the prompt

Write it in labelled parts, the shape the model's makers use to hand it a request. Leave out a part you have nothing for.

```text
[Core Task]
Generate a <kind of video> of <who or what, specifically> <doing what, where>. The whole film adopts <the look: light, palette, lens or film stock, mood>.

[Plot Summary]
1. <The first thing that happens: what moves, and how.>
2. <The next event.>
3. <What keeps moving at the end.>

[Audio Style]
<Each sound tied to what makes it; music or "no music"; the dialogue, or "she stays silent".>

[Camera & Core Constraints]
<Shot size, lens, one camera move; "one continuous shot" if there should be no cuts; what must not change.>
```

1. **Decide every fact that shows on screen, and write it down.** Who (age, ethnicity, hair, outfit with colors and fabrics), where, when, the light and the palette. Keep the user's words for everything they gave you. Where they left a gap that will show, choose something concrete that fits the brief and tell them what you chose. Write the look in real terms (a lens, a light source, a palette); "cinematic" and "epic" give the model nothing.
2. **Tell the events in order, as numbered steps.** One visible event per step, with strong verbs and real materials: "the wind lifts the silk train and her hair streams with it", not "elegant movement". Most clips have one main event; two to four steps fill 5-10 seconds. A change that happens during an action belongs in that action's step ("she spins once in place; mid-spin her jacket itself ..."): split into two steps, the action can happen twice.
3. **Write a change as a visible process.** Name the one thing that changes and say it stays the same thing ("the wave itself: same shape, same size, same place"). Say where the change starts and how it spreads ("from the crest down through the whole wave"), the end state in physical terms ("clear, solid glass catching the pale light"), and what carries on around it ("the sea at its base keeps moving"). "The wave turns into glass" on its own reads as "add glass near the wave".
4. **Give the last step something that moves.** The camera still drifting, hair and fabric in the wind, light sliding across a surface, a second small action. A clip that ends on a finished state with nothing named holds a still picture for its last seconds.
5. **Tie each sound to what makes it.** "The roar of the rising wave; the instant it turns to glass the roar cuts out, leaving one high glass ring and faint wind." Choose the music on purpose: name its style and tempo when the piece would normally have music (fashion films, lookbooks, reels, hype edits), and write "no music" when a voice or the sound effects carry the clip. Then the dialogue, or "she stays silent" (silence is not the default). The model adds the ambience of whatever is on screen by itself.
6. **One camera move per shot, in film terms.** Push in, dolly back, orbit, crane up, tracking, handheld, locked off; name a lens when the look depends on it. Write "one continuous shot" unless you want cuts: otherwise the model may cut on its own.
7. **Constraints are for what is at risk.** The client's product or garment, by its defining features ("her strapless crimson gown keeps its long train"), or a background an effect could drag along. Say it once, positively. Generic bans (no blur, no distortion, no watermark) add nothing. If the user wants something kept out, add a last part, `[Negative Prompts]`, listing just that.
8. **Length, aspect and resolution are flags, not prompt text.** Fit the number of steps to the length.
9. **Add times only for exact timing.** When a moment must land at a given second, or the clip has several shots, start the step with its time: `2. Shot 2 3-6 sec: ...`. Keep the times back to back and inside the clip's length. Otherwise the numbered order is enough.

**From a start image (`--image`).** The picture already fixes the person, outfit, set and light. Make [Core Task] one sentence about what happens ("Animate the image: steam rises from the coffee as the morning light moves across the table"), refer to things briefly (she, the cup, the wave), and spend the steps on what moves and the camera. Describe only what is new or changes; put what must stay exact in the constraints.

**With references (`--ref`, `--ref-video`, `--ref-audio`).** Each kind is numbered in flag order: the first `--ref` is Image 1, the first audio is Audio 1. Video 1 is the source when present, otherwise the first video reference. In [Core Task], bind each reference to one thing and say what to take from it:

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

[Plot Summary]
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

Run (a 480p test take for anything ambitious), look, then change one thing:

- Something drifted (the outfit, the face, the label, the sky): add a constraint for it by its defining features.
- The clip goes still at the end: name what keeps moving in the last step, or make the clip shorter.
- A change came out as new objects: say "the X itself", same shape and place, where the change starts and how it spreads.
- The moment came out weak: describe that one step more concretely (its energy, material, light), not the whole clip in more detail.
- A moment lands at the wrong time and the time matters: add times to the steps.
- The wrong person or look: describe them fully, or give a `--ref`.
- An unwanted cut: "one continuous shot".
- The final picture must be exact and keeps missing: add an end frame.

Each run is a new take, so ambitious effects (transformations, spins, freezes, transitions) can take two or three takes for a great one. Tell the user, offer the 480p test and include it in the price you quote. The final is a new take at the size the user wants, so review it too; if a test take is already good and its size is enough, deliver it.

## Dialogue

- Speaker, verb, colon, the line in double quotes: `She looks into the lens and says: "Day three, and my skin is glowing."`
- Keep the user's words. Give the language when it isn't English, and the voice and delivery: "warm, late twenties, casual, a small laugh, close phone-mic sound".
- One speaker per clip is safest. With two, name the speaker of every line.
- Clean, complete sentences, about 2.5 words per second: at most 12 words in 5 seconds, 20 in 8. Finish a second before the end.
- Add "no subtitles" to the constraints, or the line may be burned into the picture.
- No speech wanted: say so ("she stays silent"), or the model may invent some.

## Text and logos

Big shapes hold; small text warps. Keep headlines out of the video and add them in editing.

## Use-case guides

Read every guide that matches the job before you write the prompt (a vertical UGC ad matches two).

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
| 3 | Job failed | Check settlement. Requote and obtain approval before a new take. |
| 4 | Insufficient funds | Report the shortfall. Leave funding to the operator. A deposit cannot authorize a job. |

## Before you hand it over

Watch every video you made before handing it over: run `halleyfy watch <file>`, look at its sheet and read its transcript. If the picture or the speech is wrong, fix it before showing it.

If `watch` can't run, don't skip the check without a word:

- Not enough balance (exit 4): look at the picture for free with `halleyfy watch <file> --at 0-<its length in seconds>`, and tell the user the speech wasn't checked and why. Offer a top-up as in the exit-code table.
- `ffmpeg_missing`: tell the user ffmpeg is needed and ask how to get it (see ffmpeg in `references/watching-and-editing.md`). Until then, say the video wasn't watched.

## Common mistakes

- A person, product or place with no description in a prompt-only clip: the model invents one.
- "X turns into Y" without saying it is X itself that changes, and how: new objects appear next to X.
- Nothing named after the main event: the last seconds stand still.
- No line about music or speech: the model picks its own.
- An action and the change during it split into two steps: the action happens twice.
- "Cinematic", "epic", "stunning" instead of the actual light, lens and palette.
- Generic bans and long lists of what stays the same: they add nothing, and "everything stays still" freezes the clip.
- Times on every step when the order is enough, or frame-by-frame choreography.
- Describing the start image again instead of what moves.
- References with no binding lines: the model guesses which image is what.
- Several edits in one `--video` instruction.
- Length, aspect or resolution written in the prompt instead of the flags.
- An end frame generated separately instead of edited from the start frame.
- Starting a vertical video from a 16:9 image, or the reverse: it gets cropped.

## Use a Prism render

When contract.protocols.guide is available, prepare a Blender or procedural MP4 with `halleyfy prism guide - --json` before upload. The command rebuilds streaming movie headers, strips audio and verifies every picture. Keep the original soundtrack separately. The halleyfy-cinematography skill covers motion, edit, endpoint preparation and local trajectory checks. Permission to render locally never authorizes transfer. Quote only authorized inputs and cap the job at the approved price.
