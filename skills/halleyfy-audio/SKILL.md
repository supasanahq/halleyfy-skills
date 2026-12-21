---
name: halleyfy-audio
description: Direct natural speech, emotion and timing in Halleyfy. Choose recorded audio, preset voices or Fish Audio reference speech with consent. Design, mix and review effects, music and dialogue.
---

# halleyfy audio

**Choose what the listener should understand before opening a tool.** Direct a line toward someone, hear an effect from a particular place and give music a job in the scene. Write the actual spoken text, effect description or musical brief separately from editor instructions. For an original performance, effects, song or score use [Write for the listener](references/sound-direction.md) for contrasting reads, prompts and a worked cue map.

For a scored launch, sound design across shots or a music-driven edit, use [Score, sync and silence](references/score.md). For a specific sound, follow the relevant guide below.

## Choose the performance

Decide who is speaking to whom, what just happened and what should change in the listener. Translate that into audible choices. Someone reassuring a friend across a table might start gently, leave space for a reply and lower their voice on the final word. Someone trying to reach the same friend across a platform needs projection and a clear attack. Leave room for the scene to do some of the work.

| What the scene needs | Options |
|---|---|
| An approved performance already exists | Keep the recording. Edit timing and mix locally in Prism. Consider `isolate` for noise or `revoice` for an authorized change of voice that should keep the words and timing. |
| Original narration with a stock voice | `halleyfy speak` offers 21 ElevenLabs presets. Choose for the character and register. See [preset delivery](#write-a-preset-line) and [voice editing](references/voice.md). |
| A new line from a cleared speaker, a pinned voice or a directed Fish Audio performance | Read [Direct a Fish Audio performance](references/fish.md). For a permitted one-off sample, consider Cast `reference`. Use plain words with separate phrase-level `emotion` and `cue` fields. Cast `speak` is a distinct, gated saved-voice operation. |
| A physical event, room sound or musical phrase | Choose [effects](references/sound-effects.md), [music](references/music.md) or an existing stem by what must land on the cut. |

When the performance carries the story, listen to the exposed line first. Keep breaths that explain effort or hesitation. Check the word that turns the scene against the picture and the quieter parts against the mix. A transcript alone cannot tell you whether the actor sounds convinced.

## Check voice availability and rights

For Cast, check `halleyfy cast discover --json` on a compatible build. With network permission use `halleyfy cast discover --hosted --json` to check the required operation, transfer fields, recipient and schema. Voice enrollment needs its own permission. Verify the release, exact samples, recipients, usage, locale and expiry with the owner. Never silently substitute a voice.

Keep plain captions timed to the recording. For an enabled transcription, choose locale, key terms, written or spoken numbers and verbatim treatment. Preserve turn labels, events and chunk offsets. Reopen existing transcripts without new charges.

If a requested effect route is unavailable, state the gap. Offer a separate quote for original generated sound. Verify duration and loop boundaries before use. Never search stock or borrow personal credits. Use the existing recording-to-recording operation for timed voice replacement.

## Choose the local path first

Check `command -v halleyfy` and `halleyfy capabilities --offline --json` on a compatible build. If the CLI or component is missing, report the platform and approved setup option. Avoid automatic downloads, sign-in or remote fallback. Verify rights to voices, music and territory before processing. Check speaker consent and expiry before every use. For existing material inspect `halleyfy verify ./line.mp3 --audio --json`. Use Prism tracks for local trim, gain, fades and ducking. Measure narration length against its scene. Keep original stems, transcript, mix revision and cue timings. Flag pronunciation for listening review.

For authorized remote work only, check `halleyfy whoami --json`. Let the operator complete any needed login. Consult the current command help and live rates. Examples describe inputs. Obtain permission for the transfer, quote, then cap every new billable attempt, including paid inspection.

Don't pass `--local` or `--live` unless the user asks.

`revoice` and `isolate` take sound from a video with ffmpeg, `sound --video` puts the soundtrack on the clip with it, `music --video` mixes the music into the clip with it, an instrumental's `--seconds` cuts the track with it, and the checks and joins below use it too. If a command stops with `ffmpeg_missing`, tell the user ffmpeg is needed and ask which way they want to get it: `brew install ffmpeg` (macOS), `sudo apt install ffmpeg` (Debian, Ubuntu), or `halleyfy ffmpeg install` (a checked copy for halleyfy only, about 80 MB, in `~/.config/halleyfy/bin`; write `~/.config/halleyfy/bin/ffmpeg` and `~/.config/halleyfy/bin/ffprobe` in the commands below instead of `ffmpeg` and `ffprobe`). Run the one they pick only after a yes. `speak`, `sound` with only a prompt, and `music` with only a prompt or lyrics need no ffmpeg.

## Spending and recovery

- For Cast use the [plan, transfer approval and recovery procedure](references/fish.md#price-and-recover-a-reading). For standard media commands quote the exact inputs with `--dry-run --json`. A quote can upload references, audio or a proxy. Confirm permission to share the source before that step.
- Use the user's approved budget. Without spending authority, report the maximum and wait. A login, a balance or permission to fund the account alone never authorizes generation.
- Cap each standard media job with `--max-cost` at its approved quote. Cast uses `max_cost_usd` in the execute request. Include variants, paid reviews and retries in the total. For several deliverables, use the project workflow in the halleyfy overview or sum every quote before starting. Never give each job the entire budget.
- Keep job and file IDs. Recover an interrupted Cast stage with `cast resume` and the existing plan. For standard media, use the same idempotency key and inputs or recover with `halleyfy jobs --json` and `halleyfy job <id> --wait --out ./assets --json`. Check the files before reporting success. Report paths, actual USD and anything you could not verify.

## Quote a preset voice

```bash
halleyfy speak "<text>" --voice Rachel --dry-run --json --out ./audio
```

- The text is the argument, or `--text-file <path>` for a script in a file; text with a `"`, a `$`, a backtick or a leading `-` goes in a `--text-file`, where the shell can't change it. 1 to 5,000 characters.
- `--voice <name>`: one of the 21 voices below, any case. The default is Rachel.
- `--language <code>` takes a two-letter code like `en`, `de` or `ja`. See [Write a preset line](#write-a-preset-line).
- Files are saved in `--out` as `<job id>-<n>.mp3`. stdout is one absolute path per line; the cost goes to stderr. With `--json`, the paths are in `files` and the price is `cost_usd`. Use those paths in the next command.
- `--dry-run` quotes without starting the job. It can transfer media. Check permission first.

## Work with a recording

`revoice <source> --voice <name>` and `isolate <source>` take a sound file (.mp3, .wav or .m4a), video (.mp4 or .mov) or sound file ID. `isolate` also takes a video file ID. From a local video, only its sound is uploaded. The picture stays on this machine.

- `revoice` saves `<job id>-0.mp3`. When the source is a local video it also saves `<job id>-0.mp4` (`.mov` for a .mov): the same picture, with the new voice at the video's length. Sound up to 5 minutes. `--clean` takes background noise out before the voice is changed; music and effects under the voice go with it.
- `isolate` saves one `<job id>-0.mp3`, never a video: a clean voice usually goes into an edit. Sound up to 60 minutes.
- The new sound replaces the clip's old sound track whole. When the music or effects are their own file, mix them back in with ffmpeg (example 2 in `references/voice.md`). `revoice` without `--clean` may or may not keep the sound under the voice as it was: that isn't measured, so check the result with `watch`, against the original's summary (its loudest moments and quiet gaps), and tell the user what you found.
- `revoice` gives the whole recording the one voice you pick.

## Preset voices

The following table covers stock voices for `halleyfy speak`. Say which voice you chose. Narration and explainers might suit Rachel, Brian, Bill, George or Lily. Try Aria, Will, Jessica or Eric for a conversation and Sarah, Alice or Daniel for news.

| Voice | Sounds like |
|---|---|
| Rachel | woman, American, calm, young: narration |
| Aria | woman, American, expressive: social media |
| Sarah | woman, American, soft: news |
| Laura | woman, American, upbeat, young |
| Jessica | woman, American, expressive, young: conversational |
| Matilda | woman, American, friendly: narration |
| Alice | woman, British, confident: news |
| Lily | woman, British, warm: narration |
| Charlotte | woman, Swedish, breathy, young: characters |
| Roger | man, American, confident |
| Liam | man, American, articulate, young: narration |
| Will | man, American, friendly, young: social media |
| Eric | man, American, friendly: conversational |
| Chris | man, American, casual |
| Brian | man, American, deep: narration |
| Bill | man, American, trustworthy, older: narration |
| George | man, British, warm: narration |
| Daniel | man, British, authoritative: news |
| Callum | man, transatlantic, intense: characters |
| Charlie | man, Australian, natural: conversational |
| River | non-binary, American, calm |

Say it is a stock voice, not the user's own, when it matters (an ad, a testimonial). Keep the words the user gave you, and add no claims they didn't give (prices, results, guarantees).

## Write a preset line

The voice says what you write, and writing for the ear is different from writing for the eye.

1. **Punctuation suggests pauses.** Break an unlocked line where the speaker would breathe. Listen to the result before placing it against a cut.
2. **Write numbers, dates and symbols as they are said.** "Twenty twenty-six", "March third", "fifty dollars", "three point five percent", "nine a.m.". Spell out abbreviations and symbols: "versus", "and", "percent".
3. **Tags in square brackets set the delivery:** `[whispering]`, `[laughs]`, `[sighs]`. Put one right before the words it changes: `[whispering] Don't wake the baby.` A tag counts toward the 5,000 characters and the price.
4. **For a mispronounced name, try IPA between slashes** as in `Our new lamp, /ˈluːmən/, is here.` Check the pronunciation by ear. Keep the written name in captions.
5. **`--language` only when the text is short or mixed.** The text sets the language. A single word like "Gracias." or a line that mixes two languages may come out in the wrong one: add `--language es`.
6. **Fit the length.** A voice reads about 2.5 words a second. For a clip, count the seconds it has, leave a second at the end, and write to that. Check the real length of the result with `ffprobe -v error -show_entries format=duration -of csv=p=0 line.mp3`.

## Long preset scripts

One run takes up to 5,000 characters (count them with `--dry-run`, which prints the characters it bills: `Cost: $0.0312 (300 characters)`). For a longer script, split it at paragraph breaks into parts of at most 5,000 characters, so every join falls on a pause. Run each part with the same voice and language, then join them in order:

```bash
halleyfy speak --text-file part1.txt --voice Brian --dry-run --json --out ./vo
halleyfy speak --text-file part2.txt --voice Brian --dry-run --json --out ./vo
printf "file '%s'\n" /abs/path/vo/<job1>-0.mp3 /abs/path/vo/<job2>-0.mp3 > parts.txt && ffmpeg -f concat -safe 0 -i parts.txt -c copy voiceover.mp3
```

Each run is a new take, so a re-run of one part gives it a slightly different delivery. After approval, regenerate only the incorrect part and recheck the join.

A recording longer than 5 minutes for `revoice`: cut its sound into pieces (`ffmpeg -i long.mp3 -f segment -segment_time 290 -c copy part%02d.mp3`), revoice each with the same voice, and join them the same way.

## Sound effects

`halleyfy sound` makes sound that isn't a voice:

- `halleyfy sound "<what it sounds like>" --seconds <0.5-30>` gives one sound to drop in at a moment: a door, rain, footsteps. `--loop` makes it repeat without a seam, for ambience under a scene.
- `halleyfy sound --video <clip>` gives a whole soundtrack that matches the picture and keeps the speech. It saves the soundtrack (.mp3) and, for a local clip, the clip with it on (.mp4).

Describe one sound by what a microphone would pick up: its source, action, material, space and distance. "A heavy oak door slams shut in a stone hallway, short echo, close" is a sound; "epic" is a feeling. For several sounds, make one effect each and place each in at its moment with ffmpeg. `references/sound-effects.md` has the prompts and the commands.

After a voice swap with `revoice --clean`, restore any approved ambience stems locally. If new room sound or effects would help, consider a separate `sound --video` quote.

## Music

`halleyfy music` makes music from a style you write:

- **A bed under a video:** `halleyfy music "<style>"` is an instrumental. `--seconds <n>` keeps its first n seconds.
- **A short intro, sting or ad bed:** a track comes back 2 to 4 minutes long, and a song is at least 120 seconds. Tell the user that up front, make a full track, find its best bars by listening with `watch` (they are rarely the first seconds, and you know where they are only after the run), and cut them with ffmpeg.
- **A song with words, for a reel:** `--lyrics-file song.txt` sings the user's words. The prompt sets the style, and `--vocals female` or `male` picks the voice.
- **A song when the user has no words:** `--vocals any`. The model writes the words. Quote with `--dry-run` first. Only proceed within an approved budget for this work, even for a single low-cost song. Set `--max-cost` to the approved quote and count it toward the batch total.
- **A score fitted to a clip:** `halleyfy music --video clip.mp4 "<style>"`. It saves the music (.mp3) and the clip with the music mixed 12 dB under its own sound. `--replace` makes the music the clip's only sound: use it only when the clip has no speech worth keeping.

Describe the music the way a producer would: genre, mood, tempo in bpm, instruments, era and how it builds. For an older style, name the era, the band and the instruments that lead ("classic 1950s big band, a loud saxophone section and blaring trumpets"). For a sung genre, write the lyrics in its language (K-pop: Korean, with an English hook). The bpm is a hint: measure the track when the tempo matters. To start on the chorus, put `[Chorus]` first in the lyrics. `sound --video` is the other way to a soundtrack: it makes room sound and effects that match the picture, and `music --video` makes music. `references/music.md` has the prompts, the lyrics format and the prices.

## Use-case guides

Read the guide when the job matches.

| Making | Read |
|---|---|
| Fish Audio delivery, approved samples, auditions and phrase controls | [Direct a Fish Audio performance](references/fish.md) |
| Mixing a voiceover, swapping the voice of a clip, one preset in several languages, cleaning a noisy recording | [Voice editing](references/voice.md) |
| Sound effects, ambience loops, a soundtrack for a silent or generated clip | `references/sound-effects.md` |
| Music: a short bed, intro or sting, a song from lyrics or a prompt, a style that needs its band or its language, a score fitted to a clip, a quieter or louder mix, cutting a track | `references/music.md` |

## Check the result

Start locally with `halleyfy verify ./line.mp3 --audio --json`. The full watch and --ask examples below upload media and require a separate quote and budget. Skip those when outside scope and disclose any unchecked dialogue.

- A revoiced `.mp4`, or a clip with a soundtrack, effects or music: `halleyfy watch <file>` (for effects, `references/sound-effects.md` says how to check where they land). With music mixed in, the clip's speech should still be in the transcript.
- A sound effect `.mp3` has no words, so there is no transcript to read: check its length with `ffprobe` and that it isn't silent with `volumedetect`, both free (the commands are in `references/sound-effects.md`).
- An instrumental `.mp3` has no words either: check its length with `ffprobe` and that it isn't silent with `volumedetect`, both free, and when it matters ask what only an ear can tell (which instrument leads, clipping, with times) with `watch --ask` (paid; the commands are in `references/music.md`). A song has words: see the next bullet.
- A voice `.mp3` (`speak`, `isolate`, a revoiced sound) or a song `.mp3` (`music` with lyrics or `--vocals any`): watch the file itself. `watch` takes an `.mp3`, `.wav` or `.m4a`, or the id of a `speak`, `music` or `sound` job:

```bash
halleyfy watch line.mp3 --dry-run --json
```

A sound file gets `transcript.md`, its loudness and `summary.md`, with no sheets or shots. Read `transcript.md` against the script (for a song, the lyrics): every word there, in order; a name said the way you meant; a tag showing as a laugh or a sigh (a line like `(laughter)` or `([chuckles])`) and not as spoken text; the end not cut off. Add `--language <code>` to `watch` for a line that is not English. The summary also shows the length, the loudest moments and the quiet gaps: a voice with long gaps where the text has none, or one that is nearly silent, needs another take. A song transcript that shows only tags like `(music)` and no words is inconclusive, not a fail: say so to the user, and don't take it again on that alone.

To look closer at a sound file:

```bash
halleyfy watch song.mp3 --at 0:40-0:55
halleyfy watch song.mp3 --ask "Where does the chorus start, and does it clip anywhere?" --dry-run --json
```

- `--at` takes a span, for free: that span's transcript lines (from the overview, so run `halleyfy watch song.mp3` first) and its loudest seconds. Give it a span: one time like `--at 0:40` saves a video frame, so it is refused for a sound.
- `--ask` has a listening model answer about the whole file, with times: where the chorus starts, when a word is said, which instrument leads, whether it clips. Ask about concrete things like these, not a score. It is paid: about $0.004 a minute of sound, at least $0.008, and `--dry-run` shows the price.

Tell the user what you checked.

## Finding past results

- Find a job: `halleyfy jobs --recipe speak --since 7d` (or `--recipe revoice`, `--recipe isolate`, `--recipe music`), with `--search "<words>"` for words from the text.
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

Review every deliverable within the authorized scope. Report what you heard separately from stream, timing and transcript checks. If a repair needs a new transfer or take, check the permissions and budget first.

If `watch` can't run, don't skip the check without a word:

- Insufficient funds (exit 4) still allow local listening where supported, `ffprobe` for length and `ffmpeg -i line.mp3 -af volumedetect -f null - 2>&1 | grep -E 'mean_volume|max_volume'` for level. Report the shortfall and any unchecked parts. Leave funding to the operator.
- `ffmpeg_missing`: ask how to get ffmpeg (see "Choose the local path first"). Until then, say the sound wasn't checked.

## Common mistakes

- `revoice` of a video with `--no-wait`: refused, because the new voice is put on the video when the job is done. Leave `--no-wait` off.
- `revoice` ends with a `video_failed` error that says the job is done and charged and names the saved .mp3: the new voice is in that .mp3. Put it on the clip with ffmpeg and don't run `revoice` again (it would pay twice): `ffmpeg -i clip.mp4 -i <job id>-0.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -af apad -shortest out.mp4`. Give `out` the clip's own extension: `out.mov` for a `.mov` clip, since not every `.mov` picture fits in an `.mp4`.
- Expecting music or effects to survive `--clean`: they go with the noise. Mix them back in afterward from the music's own file, or leave `--clean` off when the sound under the voice matters and then check the result: whether it stays as it was isn't measured.
- More than 5,000 characters in one `speak` run: split at a paragraph and join the parts.
- Numbers, dates and symbols written as digits and signs ("3.5%", "03/04"): the voice may read them in a way you didn't mean. Write them as they are said.
- For a mispronounced name, check the route. Presets accept IPA between slashes. Cast supports English ARPAbet on a single word.
- A short or mixed-language line with no `--language`: it may come out in the wrong language.
- A voiceover longer than the clip it goes on: measure the .mp3 with `ffprobe` before mixing, and shorten the text, not the speed.
- Treating a correct transcript as proof of tone. Listen for intent, breath, emphasis and timing or say what remains unassessed.
- `--at 0:40` on a sound file: refused, since one time saves a video frame. Give a span: `--at 0:40-0:55`.
- `--vocals female` or `male` with no lyrics: refused. Use `--vocals any` and describe the voice in the prompt, or write lyrics.
- Expecting `--seconds` to give a song its exact length: it is the length the model aims for, and songs often run longer. Measure the file. For an instrumental, `--seconds` is a real cut.
- `--replace` on a clip with someone talking: it removes the speech. Leave it off, and the music goes 12 dB under the clip's sound.
- `music` ends with `ffmpeg_failed` after the job is done: the job is charged, and the message names the saved files. Don't run it again (it pays twice). Mix or cut the saved .mp3 with the ffmpeg commands in `references/music.md`.
- Treat a new song as a new expense. Quote the requested vocal mode with the actual duration before seeking approval.
