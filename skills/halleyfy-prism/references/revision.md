# Revise a commercial without regenerating the product

Example only. The project has a 1080 × 1920 reel, a 1080 × 1350 poster and an approved foreground. The bed starts at −6 dB and the operator asked for 6 dB less. Inspect the document and adapt layer IDs, geometry and output variants to the real project. Copy the full variants list when editing that field. Include every mark that needs resizing. Keep centers and aspect ratios stable.

```json
[
  {"id":"close-title","set":{"text":"À la nuit tombée"}},
  {"id":"bed","set":{"gainDb":-12}},
  {"id":"close-mark","set":{"box":{"x":495,"y":129,"width":90,"height":72},"variants":[{"output":"poster","box":{"x":500,"y":81,"width":80,"height":64}}]}}
]
```

Pipe the reviewed array to `halleyfy prism edit --base REV --edits - --json` with the inspected revision. Verify the new document still references the approved source digests and the same locked layers. Render the declared outputs and check title fit, clear space, narration and music levels. Compare the poster to the corresponding frame at matched geometry. Keep an original-language voice labeled as such.

For interrupted campaign execution read `halleyfy project launch.json --status PLAN --json` using the saved brief and ID. Check successful work and outstanding holds. A local-only resume requires the identical plan and zero maximum. Never reissue a paid take to repair a missing download.
