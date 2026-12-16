# Direct a Fish Audio performance

Start with what the listener should hear. For “You waited,” surprise might lift the first syllable and leave the second word hanging. Relief might let the pitch fall as the speaker exhales. Decide which reading fits the preceding action. A close, confidential delivery can stay fully voiced. Reserve a whisper for a character who has a reason to hide the words.

## Choose the source

Keep a finished, cleared reading when its timing and delivery work. To synthesize new speech, inspect `halleyfy cast discover --json` for local support and limits. Offline flags cannot confirm hosted availability. With authorization, check `halleyfy cast discover --hosted --json` for the relevant `features` entry, recipient and request schema. A supported schema can still have `available: false`. Name the gap and preserve the selected speaker.

- **One reading in a real voice.** Use `action.kind` of `reference` with speaker 0. Choose a clean excerpt with a similar register, distance and energy. [Fish recommends](https://docs.fish.audio/developer-guide/sdk-guide/cookbook/instant-voice-cloning) 10–30 seconds and an exact transcript. Halleyfy accepts one to three 5–30 second excerpts from the same speaker under one grant. Check `voices.oneOff`. Each sample carries its uploaded `file` ID, SHA-256 `digest`, `grant` and verbatim `transcript`. Keep source transcripts separate from the new script.
- **Saved voice or dialogue.** When Cast `speak` is enabled, supply approved `voices` by ID and revision. Number speakers from zero in that order. For an `audition`, use one voice per plan and the same revealing line across candidates. A single-use reference grant covers just one transfer, including a test take.
- **New identity.** Where enabled, search by language and title, preview the licensed sample, verify usage and select explicitly. A custom reading costs extra. Voice design can offer one to four candidates per plan. Save only an authorized choice. Private enrollment needs separate permission, free capacity and a ready status before reuse.

## Shape a line

Fish [S3 Pro](https://docs.fish.audio/developer-guide/models-pricing/models/s3-pro) understands natural-language emotion directions and scoped delivery tags. **Halleyfy creates that markup.** Use plain phrase text. Brackets and angle brackets in `text` or `emotion` are rejected. This example is the `turns` field inside a speech action.

```json
{
  "turns": [
    {
      "speaker": 0,
      "phrases": [
        { "text": "I thought you'd left. ", "emotion": "still catching my breath" },
        { "text": "You waited.", "emotion": "quiet relief", "cue": "soft" }
      ]
    }
  ]
}
```

The trailing space joins the caption as “I thought you'd left. You waited.” Phrases concatenate exactly. Preserve the approved punctuation and language-specific spacing.

Follow [Fish emotion guidance](https://docs.fish.audio/developer-guide/core-features/emotions). Place a concise `emotion` where the feeling begins. Give a sentence one dominant intention and leave stable passages alone. A phrase may have one `cue` from `soft`, `whisper`, `emphasis`, `stress`, `forceful`, `fast` or `slow`. Split out the word carrying the contrast if only that word needs stress. Action-level `speed` and `volume` affect the entire reading. For a difficult English word, isolate it in a phrase with `arpabet` such as `R EH1 D` for past-tense “read”. Keep punctuation outside that phrase. The encoded speech, including controls, must fit 5,000 UTF-8 bytes.

## Price and recover a reading

Verify project, use, locale, expiry and speaker permission. For reference speech, the owner approves the release, exact sample digests, `reference` operation and Fish Audio recipient in Projects. Obtain permission before uploading even an excerpt or transmitting a script for a plan. Keep all other recordings private.

Send `halleyfy cast plan line.json --json` a `request` containing `project`, `step`, `take`, `locale`, `use` and `action`. Review the transfer, expiry, grants, owner decision and `price_usd`. After transfer and spending approval, `halleyfy cast execute approved.json --json` takes the unchanged `request`, returned `plan`, reviewed `payloadHash` in `approved_transfer` and approved quote in `max_cost_usd`. On interruption use `halleyfy cast resume resume.json --json` with `project` and `plan`. Reconcile any hold before another take.

## Judge the read

Listen without picture for the moment the intention changes. Check for spoken instructions, wrong stress, swallowed endings or an abrupt change of accent. Compare takes at equal perceived level. If a consonant disappears only with music, make space in the mix. If a pause must land on an exact frame, edit the measured recording around a natural gap. Time captions and any visible performance to the chosen audio. Price a new take only if the delivery itself needs to change and permissions still cover it.
