# Reference images, reference videos and edits

## What should survive the generation?

An approved render can serve two different purposes. Choose based on what you want to keep. Preserve the source and verify the resulting movement, duration and framing at matching times.

| Intent | Example |
|---|---|
| Reuse movement while inventing the scene | With `--ref-video` and `--ref`, “Follow the low camera flight in Video 1, clearing the arch before rising. Image 1 supplies the rain-dark stone and pale sky. Keep the courtyard opening clear.” |
| Keep the existing composition and change a surface | With `--video`, “Give the courtyard stones a thin film of rain. Retain the arch, the timing of the rise and the original sky.” |
| Keep the path and lettering exact | Retain approved moving artwork or footage in the edit. Use generated material only where it matches. If it slips at the crossing, preserve the original there. |

Use `halleyfy-cinematography` for motion guides from Blender, optional cloud rendering and drift checks. The model sees pixels, so even a direct edit can change the camera move.

## References: who, what and how it moves

Check which inputs the active route accepts before writing around them. For Kling 4.5 generation, use up to nine images (`--ref`). For HappyWan mixed references use up to 50 images, 10 MP4/MOVs (`--ref-video`) and 10 MP3/WAVs (`--ref-audio`). Keep inputs to 45 seconds total per medium. Separate references from first and last frame controls. Name Audio 1 only when supplied and state whether it guides rhythm, voice or mood. Obtain consent before using a voice.

Each kind is numbered in flag order: `--ref a.png --ref b.png --ref-video dance.mp4` gives Image 1, Image 2 and Video 1. Set a clear scope for each reference. For loose animation separate camera and travel from acting. See [the worked duel](action.md).

| Reference | Binding line |
|---|---|
| A person | "The woman corresponds to Image 1, adopting her face, hair and clothing." |
| A person, face only (new outfit) | "The woman corresponds to Image 1, adopting her face and hair; she wears a red raincoat." |
| A product | "The bottle corresponds to Image 2, adopting its shape, label and colors." |
| A place | "The cafe references Image 3, adopting its layout, furniture and light; the people in it are ignored." |
| A style | "The whole film adopts the color grade and film grain of Image 4." |
| Movement | "The woman performs the dance from Video 1." |
| A camera move | "The camera repeats the move in Video 1: a fast push-in that ends in a slow orbit." |

- Identify the subject and intended use precisely. If a design supplies identity and linework, name both. If a clip controls only the camera, omit requests to repeat its poses. For groups distinguish people by starting position and a stable visual feature.
- Two references of the same person or product (front and side, two outfits of the same model): "Image 1 and Image 2 show the same woman from the front and in profile; she appears once."
- After the bindings, use the subject names consistently in the action.
- "Put the person from Image 1 into Video 1" is written as who does what: "The man from Image 1 performs the skateboard trick from Video 1, in the skatepark from Video 1."

### Motion transfer in eight seconds

For a route accepting `--ref ./dancer.png --ref-video ./routine.mp4`, give the scene the movement the references support.

```text
EXT. ROOFTOP BASKETBALL COURT – LATE AFTERNOON

Long shadows stretch across the painted lines. Image 1 supplies the dancer's face, hair and clothes. Video 1 supplies her routine, including the final spin.

Stay wide enough to see both feet in one smooth waist-high arc. Her sneakers squeak against the court as she dances in time with a hip-hop beat. She spins out on the last beat and lands facing us. The camera comes to rest with her. She catches her breath and laughs. No dialogue.
```

## Editing a video

Use `--video` to edit a clip in place. Check the returned duration and audio sync before joining clips. An edit can differ by a few frames. Omit `--seconds` and `--aspect`. At 480p, 720p or 1080p you can add reference images, video and audio. For 360p and 4K use only the source up to 15 seconds. The source counts as Video 1 and is billed alongside the output.

Write one short instruction, then what stays. No labelled parts.

| Edit | Say it as |
|---|---|
| Replace an object | "Replace the red car with a vintage green convertible. Keep everything else the same." |
| Remove an object | "Remove the man in the background. Keep everything else the same." |
| Change the setting | "Change the background to a snowy mountain pass at dawn. Keep the woman and her movement the same." |
| Weather, season, time of day | "Make it a heavy snowfall at night, with snow settling on the street." |
| Restyle the whole clip | "Turn the whole video into stop-motion clay animation." |
| Match a product reference | "Replace the jacket in Video 1 with the one in Image 1. Preserve pose, framing and light." |

- One change per run. For two, edit, look, then edit the result.
- Say what must not change when it is at risk: "Keep his face and the camera move the same."
- The original sound may be regenerated; if the clip's own sound matters, keep it in editing: `ffmpeg -i edited.mp4 -i original.mp4 -map 0:v -map 1:a -c:v copy -shortest out.mp4`.
- Editing can't add length, cut out the middle of a clip or change what happens. To change the action, make a new clip from a start frame instead.

## Continue a shot

Write the next piece of action as a continuation of the screenplay. Start where the source leaves off, including the direction of travel and any ongoing sounds. After transfer approval, quote the continuation separately.

```sh
halleyfy video "EXT. HARBOR – DAWN. Continue Video 1 moving right past the pier. As the last piling clears, stay low beside the boat. Its wake brightens in the sunrise and the engine recedes." --extend ./boat.mp4 --seconds 6 --dry-run --json
```

Only six new seconds come back. A ten-second source plus six generated seconds means sixteen video seconds before any extra video references. Add only `--ref-video` guides, numbered from Video 2. Keep the source and guides within 45 seconds total. Review the cut, movement and audio at the join. Assemble the two parts locally when the deliverable includes the original.
