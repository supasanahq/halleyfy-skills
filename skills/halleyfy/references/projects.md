# A product campaign from one photo

Use CLI 0.2 or newer. Save the original photo and approved copy locally. After permission to upload, run `halleyfy asset ./product.png --json`. Replace FILE below with its file_id in both steps. Keep the expiry time and use an immutable project slug per campaign. Save this as launch.json.

```json
{
  "project": "serum-launch-v1",
  "steps": [
    {"name":"still","recipe":"image","input":{"prompt":"Keep the exact bottle and label from image 1 on wet stone in morning light.","images":["FILE"],"aspect":"4:5"}},
    {"name":"reel","recipe":"video","input":{"prompt":"Slow push toward the product from Image 1 on wet stone. Keep the label still and readable.","references":["FILE"],"aspect":"9:16","seconds":6,"resolution":"480p"}},
    {"name":"voice","recipe":"speak","input":{"text":"A fresh start to your morning.","voice":"George"}}
  ]
}
```

1. Run `halleyfy project launch.json --json` and review every maximum and the total. The outputs are separate files. Budget any extra assembly or paid review separately.
2. After approval substitute the returned plan_id and approved USD total in `halleyfy project launch.json --execute PLAN --max-cost USD --out ./launch --json`. The same key, project and step names resume the same jobs. A different key can charge again. A changed plan requires a fresh review. Keep unchanged inputs and step names to reuse successful work. Give only a deliberate replacement a new name.
3. Read the receipt. Stop on failure and recover by job ID. Use `halleyfy verify ./clip.mp4 --seconds 6 --aspect 9:16 --audio --json` and `halleyfy watch ./clip.mp4 --at 0-6 --json` with the returned file path. Compare the frames and still with the source. Report drift or missing audio, paths and actual project charges including resumed jobs. Keep the delivered files locally.
