---
name: halleyfy-cinematography
description: Direct camera, focus, lighting and physical continuity. Choose between footage, Blender, AI edits and motion references for precise reveals, parallax, product orbits or scene travel. Assess local and cloud GPU rendering.
---

# Choose what the camera must prove

**Block the viewer as carefully as the subject.** Choose what the audience can see from a specific place, which object hides or reveals information, and where focus must land. Set camera height and distance first. Choose the field of view to include the necessary context. [Nikon's focal length guide](https://www.nikonusa.com/learn-and-explore/c/products-and-innovation/understanding-focal-length) explains coverage. A physical [push-in](https://www.studiobinder.com/camera-shots/camera-movements/push-in-shot/) changes near and far relationships, while a tighter crop leaves the viewpoint in place.

### Translate the setup into a shot

For “make the gallery feel imposing,” give the space a human scale.

> Begin knee-high behind a visitor, wide enough to see the polished floor and the top of a dark arch. Track left past the near jamb until a tiny figure stands beneath the entire vaulted roof. Keep the verticals upright. Stop moving when the figure stops. Hard afternoon light from the high right window catches dust in one band across the nave. The visitor stays in silhouette.

If the story is about the visitor's reaction, turn around. Hold at eye height as reflected light travels across the face. Keep the arch soft. The first shot needs a near occluder and distant scale reference. The second needs an eyeline and a measured change in exposure. Put those choices in the actual prompt or camera keys.

Inspect the first clear view after the jamb passes. Did the bright window steal the reveal? Dim or reframe that source before adding camera motion. Check the [framing and focus questions](https://learnaboutfilm.com/check-your-shot-with-abcdef/) and preserve the intended screen side across the cut.

What should the viewer discover, and when? Decide which parts must repeat exactly and where a new take can surprise you. A fixed camera with a traveling reflection can describe a curve. A moving camera earns its place when it reveals depth, a hidden surface or a change in relationship.

## Which parts need control?

- **A moment or mood.** For a loose handheld observation or an atmospheric insert, existing footage or direct generation can suffice. Give `halleyfy-image` or `halleyfy-video` the viewpoint, motivated light, action and intended finish. If an approved shot already works, preserve it.
- **A path or interaction.** When timing, perspective, contact, occlusion or a repeatable move drives the shot, favor [blocking in Prism Blender](references/render.md). Start with simple geometry, physical dimensions and keyed camera poses. Inspect clearances, projected scale and the moment of reveal. Direction notes alone never move the camera.
- **Blender staging for AI video.** Read [hybrid shots and comparison](references/guidance.md) before choosing what to render. For a new look on a route that accepts video references, separate simple camera and action blocking (`--ref-video`) from finished visual references (`--ref`). Test a difficult beat and judge both movement and appearance. For a selective change to a finished shot, use `--video`. Keep exact elements in the original layers.
- **An exact product.** Consult `halleyfy-product` for approved views. A front photo can anchor a settled hero. An orbit needs reliable coverage of every exposed face. Use matched plates or an accurately textured source for the protected object. A flat label floating over a turning proxy will slide.

## Choose where to render

Check `halleyfy capabilities --offline --json` for `contract.protocols`, `contract.blender.example` and the selected local image. Planning a scene works even without a renderer. For a treatment alone, explain feasibility without starting setup.

- **Local Cycles CPU** suits private work, iteration, editable scene files and render passes. Check `halleyfy prism compute --json` where Docker is available. See [local rendering](references/render.md) for preview cost, emulation and recovery.
- **Halleyfy cloud GPU** can make sense for costly frames, slow local previews, tight deadlines or a missing local worker. Weigh potential time savings against transfer rights, the USD ceiling and the need to assemble PNGs locally. See [GPU planning, quotes and assembly](references/gpu.md). A missing local worker says nothing about hosted availability. Only the completed frame and receipt confirm execution.

Never install components, switch to paid compute or send a scene on the strength of a local limitation. Verify rights, transfer scope, current quote, approved total and enforced cap for paid work. A separate generation using the render needs its own permissions and price.

## Direct the shot

For macro detail, entrances, focus pulls or uninterrupted travel, use [perspective and travel](references/travel.md) and adapt the [camera studies](assets/rigs.json) to the subject. For portraits, reflective surfaces or matching a real plate, see [lighting and photographic continuity](references/lighting.md).

Choose preview frames around the riskiest change, then watch the movement at normal speed when available. Compare fixed landmarks at different depths, check the tightest crop and inspect protected details at delivery size. Keep the scene, camera evidence, source permissions and selected take with the edit. If the generated picture breaks the move, preserve the original and fix only the affected layer.
