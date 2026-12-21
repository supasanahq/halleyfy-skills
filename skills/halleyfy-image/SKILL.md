---
name: halleyfy-image
description: Art-direct and prompt Halleyfy illustrations, characters, posters, realistic people, products, photographs and video start frames. Isolate, retouch, fill, relight, grade or restore an existing photo in Prism.
---

# Image editing and generation

**Decide what the viewer should see first and why.** Translate that choice into a viewpoint, a specific moment, light on a surface and a crop. Write the actual prompt in the form suited to the job. A simple correction can be one precise sentence. Carry creative decisions into the request even when the user only wants the resulting image.

- For an open brief, editorial image, portrait or hero, read [Art-direct the picture](references/picture-direction.md).
- For character art, anime, concept art, a key visual or a still destined for animation, read [Illustration and character keys](references/illustration.md).
- For mixed references, model choices, exact text, directed changes or a result that missed, use [Prompt for the kind of image work](references/image-prompts.md). Assign each input a purpose and distinguish a new view from a revision of an approved frame.

For an **existing photo**, start with [Edit a photograph](references/stills.md). Follow the examples for mask previews, selection refinement, regional color changes, protected edits, undo and handoff. Inspect the result in your harness. All AI operations go through Halleyfy. Use Prism offline for deterministic changes and approved assets.

For a **new rendition**, `halleyfy image` turns a brief and up to 16 references into finished images. Reference generation may alter the original colors, lettering or geometry. For exact preservation isolate the subject and reuse the original pixels.

For **photographic realism**, use [Direct a believable photograph](references/photography.md) to choose perspective, skin detail, reflections and tonality, or to diagnose a synthetic look. For a person in motion, choose the moment *before* the decisive gesture with `halleyfy-video`. For repeatable camera positions, occlusion or a product turn, consult `halleyfy-cinematography` about building the view in Blender. A single photograph only establishes the visible surfaces.

## Choose the local path first

Check `command -v halleyfy` and `halleyfy capabilities --offline --json` on a compatible build. If the CLI or component is missing, report the platform and approved setup option. Avoid automatic downloads, sign-in or remote fallback. Use existing pixels for crop, grade, masks and typography. On a Prism build check for image.inspect and image.edit. For a registered, editable photo run `halleyfy prism image inspect photo --base REV --json` with its actual revision. Keep locked marks and printed labels above the edited plate. Compare aligned source and output at full size. Return the original, edit recipe and checked derivative.

For authorized remote work only, check `halleyfy whoami --json`. Let the operator complete any needed login. Consult the current command help and live rates. Examples describe inputs. Obtain permission for the transfer, quote, then cap every new billable attempt, including paid inspection.

Don't pass `--local` or `--live` unless the user asks.

## Spending and recovery for generation

- For `halleyfy image`, quote the exact inputs with `--dry-run --json`. For hosted photo edits follow the separate plan and quote workflow above. A quote can upload references, audio or a proxy. Confirm permission to share the source before that step.
- Use the user's approved budget. Without spending authority, report the maximum and wait. A login, a balance or permission to fund the account alone never authorizes generation.
- Cap each job with `--max-cost` at its approved quote. Include variants, paid reviews and retries in the total. For several deliverables, use the project workflow in the halleyfy overview or sum every quote before starting. Never give each job the entire budget.
- Keep the job ID and any uploaded file IDs. For an interrupted generation, reuse the same idempotency key and inputs or recover with `halleyfy jobs --json` and `halleyfy job <id> --wait --out ./assets --json`. Check the files before reporting success. Report paths, actual USD and anything you could not verify.

## Quote a new rendition

```bash
halleyfy image "<brief>" --aspect 4:5 --resolution 2K --dry-run --json --out ./assets
```

- Defaults when you pass nothing: `--aspect 1:1`, `--resolution 1K`, one image, standard processing. Pick the aspect and resolution from the use instead, and say what you picked.
- `--aspect`: the shape of the place it will be used. 1:1 or 4:5 for feeds, 9:16 for stories, reels and vertical video frames, 16:9 for web heroes, thumbnails and video frames, 21:9 for banners. Make it at the final shape; cropping later loses the composition.
- `--resolution`: the size the image will be used at. 1K (about 1 megapixel) for chat, feeds and thumbnails; 2K (about 4) for product pages, ads, web heroes and video start frames; 4K (about 8) only when the user asks (print, big screens). Use the requested size on the first run and verify the actual returned dimensions.
- For new finals, prefer the standard route unless the user chose another. Verify text, labels and faces independently. For a product that must match the photograph, preserve the original layer in Prism.
- Use `--fast` for requested drafts. Reuse an approved draft if it is the requested reference. For a separate higher-quality final, requote the chosen inputs and check remaining authority.
- `--image <path|file id|url>` supplies a reference. Use the fewest useful references, up to 16. The standard edit route accepts up to 14 with a prompt of at least three characters. Shorter prompts or 15–16 references use a compatibility route by default. Standard reference edits use token billing capped per image. Quote the exact request and read the billed USD from the receipt.
- `--count 2-4` gives small variations of one brief. For a new alternative, change the brief and obtain a fresh quote and approval.
- `--transparent`: a PNG with no background, for logos, icons, stickers, cutouts and anything laid over other content. Confirm the quote for the actual inputs. The brief decides whether the cutout is clean. A brief that sets a scene (studio light, a product render, a still life, a surface) gets that scene drawn and then cut out badly, which leaves a cloudy haze that shows on any page that isn't white. So:
  - Describe the object alone, and light it by direction only: "soft light from the upper right".
  - Ask for it "completely visible and generously padded on every side".
  - End the brief with this line: `Transparency: an isolated object on actual, fully transparent alpha. No backdrop, no floor, no rectangle, no plinth and no cast shadow.` Glass or water can add "the clear water droplets keep their natural transparency".
  - When the object needs a shadow, add it in the layout (for example CSS `filter: drop-shadow(...)`), not in the image.
- The saved paths are in `files` of the JSON. Look at every result before you hand it over, and read any text in it letter by letter.

## Write the brief

The model fills what the brief leaves open with a default: a generic backdrop, flat light, a centered stock composition, a made-up label. Spend your words on what makes this image this one: the subject and what it is made of, where it sits, the light, the one striking element, the exact text. Concrete, visible words beat adjectives, and no two lines may conflict.

Choose the details that resolve ambiguity. A simple change may need only a sentence. For a new composition, consider these questions in any order.

1. **Use:** what it is for. "Hero image for a skincare launch ad."
2. **Subject and scene:** concrete, visible things: materials, surfaces, props, place, time of day.
3. **Composition:** where the subject sits, the camera height and lens feel, the empty space you need for copy.
4. **Light:** the source and its direction. "Soft window light from the left, thin rim light from behind."
5. **Look:** "photorealistic commercial photograph", "an ordinary phone photo", "flat vector icon".
6. **Text:** the exact words in quotes, where they go, the type style, "exactly once", then "no other text".
7. **Exclude:** "no logos, no watermark, no extra props", whatever must not appear.

For people, give framing, a point of attention and how the body meets its surroundings. “The weight of the bowl presses into her thumb” tells the model more than “hyper-detailed.” When a result misses, identify the cause and check the new quote and spending authority before another take.

## Generate a variation from references

- The order of `--image` flags is Image 1, Image 2 and so on. Name each one's role in the brief: "Image 1 is the product: keep its shape, cap, colors and label exactly. Image 2 is the lighting reference."
- Say what changes, then what stays: "Change only the background to a sunlit kitchen. Keep the bottle, its label, the camera angle and the framing." New camera angles of the same product or scene turn this around: the camera changes and the rest stays (`references/angles.md`).
- For one bounded revision use the approved image being changed. For a new composition in a series, anchor identity to the original approved references to reduce cumulative drift. Restate the constants and change only what serves this view. For exact preservation use the original layer.
- A real person from a photo (usually the user themselves): "Image 1 is the person: keep their face, identity, skin tone and hair exactly." Only with the person's own photo or their clear permission; never public figures or strangers.

## Use-case guides

Open the guide that resolves the decision in front of you.

| Making | Read |
|---|---|
| Product shots, packshots, lifestyle scenes, cutouts | `references/product.md` |
| UGC, creator or phone-photo style pictures | `references/ugc.md` |
| Fashion, beauty, models, outfit try-on | `references/fashion-beauty.md` |
| Ads, posters, social posts or thumbnails with a headline | `references/ads-and-text.md` |
| A frame that `halleyfy video --image` will animate | `references/start-frames.md` |
| The same product or character across a set | `references/consistency.md` |
| Other angles of one product or scene: product page views, storyboard shots | `references/angles.md` |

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

## Common mistakes

- Making a square image for a 9:16 story or a 16:9 hero, then cropping it.
- A brief made of style words with no concrete subject, place or light.
- Putting text into an image that will be animated: text warps in video.
- Trusting the spelling of a headline without reading it in the result.
- Feeding each new view of a series from the last generation until the subject drifts. A bounded revision to one approved picture can start from that picture.
- Assuming a fast reference proves final detail, or replacing a chosen reference without a reason.
- Making a cheap test version first (lower resolution or `--fast`) when the user didn't ask for drafts: make the real image on the first run.
