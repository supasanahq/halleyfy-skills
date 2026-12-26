# Fashion films, lookbooks and beauty

## Start from a frame, or describe everything

Fashion lives on exact styling, so for client work make the start frame with `halleyfy image` first: the model, every garment (fabric, fit, color), hair, makeup, set and light. Leave room for the move: full body with feet for walking, headroom for a push-in, the face on a third when it will turn toward the camera.

Without a frame, the prompt has to carry all of that: who the model is (age, ethnicity, hair), each garment with its fabric, cut and color, the set, the light and the palette. Anything left out is the model's choice.

## Motion

Anything a real model does on set works: a walk toward the camera while it dollies back, a half-turn or a full spin, dancing, a hair flip, a head turn into the light, a slow push-in on a beauty close-up. Name the move and its attitude ("a confident, unhurried walk", "a playful spin"), and say what the fabric and hair do: that is where fashion clips come alive ("the silk ripples and flows behind her in the wind", "the hem flares out on the turn"). Frame full body with room around her for spins and dance. The garment is the product: guard it once in the constraints by its defining features ("the camel coat keeps its wide lapels and belt").

## Changing the outfit

An outfit can transform on the body, appear after a wipe or change on a cut. Describe the trigger, where the change starts, how it spreads, the new fabric and how it settles. If the garment must match exactly, reveal a verified shot of the actual item. See [effects and transitions](effects-and-transitions.md).

## Example: fashion film (8 s, prompt only)

```text
EXT. CONCRETE ROOFTOP – DUSK

Soft backlight outlines a Black man in his late twenties with close-cropped hair. A gust lifts the hem of his long camel wool coat, exposing charcoal trousers. He turns from the skyline toward us, hands in his pockets.

Start full length and glide backward in one take, a little slower than his unhurried walk. The heavy wool swings a moment behind each stride. Footsteps on concrete fall in with a spare electronic beat under the wind.

He stops close. The wide camel lapels stir against his cream roll-neck. Hold chest-up as the first amber windows light up behind him. He stays silent.
```

## Beauty

In close-up, check how the light catches the eyes, lips and skin during a turn. A small movement can reveal texture. See [performance](performance.md) for natural eyelines and changing highlights.

## Series

For a lookbook of several looks, use one look spec (same model, same set, same light) for every start frame, change only the outfit, and give every clip the same camera move so they cut together. Without start frames, give `--ref` the model's photo and one garment photo per clip, and bind them: "The woman corresponds to Image 1, adopting her face and hair. The coat corresponds to Image 2, adopting its cut, fabric and color."
