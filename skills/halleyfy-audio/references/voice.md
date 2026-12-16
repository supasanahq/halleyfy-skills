# Mix a voiceover or edit a recording

For speech using a cleared sample or a saved Fish voice, see [Direct a Fish Audio performance](fish.md). A finished recording can go straight to the mix. The generation examples below use standard media commands. Confirm transfer permissions first, including for a quote. Replace `--dry-run` with `--max-cost` and the approved quote only when authorized to run that job. Price any full `watch` separately. Listen to the result in context.

## 1. A preset voiceover for a product video

The clip is `clip.mp4`, 8 seconds, and the voice should start 1.5 seconds in.

1. Measure the clip: `ffprobe -v error -show_entries format=duration -of csv=p=0 clip.mp4`. At 2.5 words a second, an 8-second clip with a 1.5-second start and a second left at the end has room for about 13 words.
2. Write the line for the ear, in the user's words: a short sentence or two, numbers as they are said.
3. Quote the reading.

```bash
halleyfy speak "Meet Lumen. Warm light for every room, in one soft glow." --voice Brian --dry-run --json --out ./vo
```

4. Measure the approved .mp3 with `ffprobe`. If it runs long, review the edit or shorten unlocked copy before pricing another take.
5. Put it under the clip at 1.5 seconds. `adelay` takes milliseconds, so 1500 is 1.5 seconds. For a clip with its own sound, mix it with the voice. `normalize=0` keeps each sound at its own level. Check for clipping.

```bash
ffmpeg -i clip.mp4 -i vo.mp3 -filter_complex "[1:a]adelay=1500|1500[v];[0:a][v]amix=inputs=2:duration=first:normalize=0" -c:v copy out.mp4
```

To make the clip's own sound quieter under the voice, turn it down first:

```bash
ffmpeg -i clip.mp4 -i vo.mp3 -filter_complex "[0:a]volume=0.5[bg];[1:a]adelay=1500|1500[v];[bg][v]amix=inputs=2:duration=first:normalize=0" -c:v copy out.mp4
```

A clip with no sound: take the voice alone, delayed, and let it pad with silence so the video keeps its length:

```bash
ffmpeg -i silent.mp4 -i vo.mp3 -map 0:v -map 1:a -c:v copy -af "adelay=1500|1500,apad" -c:a aac -shortest out.mp4
```

6. Listen to the mix. If timed transcription would help, quote `halleyfy watch out.mp4 --dry-run --json` with transfer permission. Check when the first word lands and whether the last clears the end.

A video made with `halleyfy video` can carry its own speech or music. For a voiceover, write "no speech" and "no music" (or the music you want) in that clip's prompt, so the voice has the room.

## 2. Swap the voice of a clip

A generated clip (or a recording) has the right words and timing, and the voice is wrong for the use:

```bash
halleyfy revoice clip.mp4 --voice Brian --dry-run --json --out ./revoiced
```

- It saves `<job id>-0.mp3` (the new voice alone) and `<job id>-0.mp4` (the clip with the new voice, at the clip's length). Check the first and last words against the lips, especially after pauses.
- Leave `--no-wait` off: the new voice is put on the video when the job is done.
- The whole recording gets the one voice, so a clip with two people speaking gets both in the new voice.
- `--clean` first when the recording is noisy (wind, a room, a hum). Music and effects under the voice go with the noise. To bring music back, mix it under the revoiced clip:

```bash
ffmpeg -i <job id>-0.mp4 -i music.mp3 -filter_complex "[1:a]volume=0.3[m];[0:a][m]amix=inputs=2:duration=first:normalize=0" -c:v copy final.mp4
```

- Listen for the same words as the original. Compare available transcripts.

## 3. One narration in three languages

The same voice, a translation for each language, three runs:

```bash
halleyfy speak "Meet Lumen. Warm light for every room." --voice Rachel --language en --dry-run --json --out ./vo
halleyfy speak "Découvrez Lumen. Une lumière chaude pour chaque pièce." --voice Rachel --language fr --dry-run --json --out ./vo
halleyfy speak "Das ist Lumen. Warmes Licht für jeden Raum." --voice Rachel --language de --dry-run --json --out ./vo
```

- Use the user's translations when they gave them. When you translate, say so, and let them check the brand and product names.
- The same voice name keeps it one narrator across the three.
- Other languages run longer or shorter than English. Measure each .mp3 with `ffprobe`, and fit each to the clip (shorten that translation, not the speed).
- Listen for pronunciation and register in each language. For an authorized transcript quote, use the actual filename with `halleyfy watch ./vo/line.mp3 --language fr --dry-run --json`.
- Put each one on a copy of the clip with the ffmpeg line from example 1.

## 4. Clean a noisy recording

An interview recorded in a busy room, `interview.mp4`:

```bash
halleyfy isolate interview.mp4 --dry-run --out ./clean --json
```

- Only the sound of the video is uploaded. Listen to `<job id>-0.mp3` for residual room, wind or music. Compare words, breath and consonants against the original at matched levels.
- Put the clean voice back on the picture, at the video's length:

```bash
ffmpeg -i interview.mp4 -i <job id>-0.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -af apad -shortest interview-clean.mp4
```

- Want the same words in another voice as well? Run `halleyfy revoice` on the clean .mp3 (up to 5 minutes), or on the video with `--clean` to do both in one run.
