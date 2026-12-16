---
name: halleyfy-cinematography
description: Direct camera, focus, lighting and physical continuity. Choose between footage, Blender, AI edits and motion references for precise reveals, parallax, product orbits or scene travel. Assess local and cloud GPU rendering.
---

# Choose what the camera must prove

What should the viewer discover, and when? Decide which parts must repeat exactly and where a new take can surprise you. A fixed camera with a traveling reflection can describe a curve. A moving camera earns its place when it reveals depth, a hidden surface or a change in relationship.

## Which parts need control?

- **A moment or mood.** For a loose handheld observation or an atmospheric insert, existing footage or direct generation can suffice. Give `halleyfy-image` or `halleyfy-video` the viewpoint, motivated light, action and intended finish. If an approved shot already works, preserve it.
- **A path or interaction.** When timing, perspective, contact, occlusion or a repeatable move drives the shot, favor [blocking in Prism Blender](references/render.md). Start with simple geometry, physical dimensions and keyed camera poses. Inspect clearances, projected scale and the moment of reveal. Direction notes alone never move the camera.
- **A precise move through a believable world.** Use the rendered motion to guide an AI take (`--ref-video`) when the world can change. If the existing render is close, a focused edit (`--video`) can change the finish. Preserve exact movement and identity in the original layers wherever drift would break the brief. See [hybrid shots and comparison](references/guidance.md) for both routes, endpoint limits and bringing generated images into 3D.
- **An exact product.** Consult `halleyfy-product` for approved views. A front photo can anchor a settled hero. An orbit needs reliable coverage of every exposed face. Use matched plates or an accurately textured source for the protected object. A flat label floating over a turning proxy will slide.

## Choose where to render

Check `halleyfy capabilities --offline --json` for `contract.protocols`, `contract.blender.example` and the selected local image. Planning a scene works even without a renderer. For a treatment alone, explain feasibility without starting setup.

- **Local Cycles CPU** suits private work, iteration, editable scene files and render passes. Check `halleyfy prism compute --json` where Docker is available. See [local rendering](references/render.md) for preview cost, emulation and recovery.
- **Halleyfy cloud GPU** can make sense for costly frames, slow local previews, tight deadlines or a missing local worker. Weigh potential time savings against transfer rights, the USD ceiling and the need to assemble PNGs locally. See [GPU planning, quotes and assembly](references/gpu.md). A missing local worker says nothing about hosted availability. Only the completed frame and receipt confirm execution.

Never install components, switch to paid compute or send a scene on the strength of a local limitation. Verify rights, transfer scope, current quote, approved total and enforced cap for paid work. A separate generation using the render needs its own permissions and price.

## Direct the shot

For macro detail, entrances, focus pulls or uninterrupted travel, use [perspective and travel](references/travel.md) and adapt the [camera studies](assets/rigs.json) to the subject. For portraits, reflective surfaces or matching a real plate, see [lighting and photographic continuity](references/lighting.md).

Choose preview frames around the riskiest change, then watch the movement at normal speed when available. Compare fixed landmarks at different depths, check the tightest crop and inspect protected details at delivery size. Keep the scene, camera evidence, source permissions and selected take with the edit. If the generated picture breaks the move, preserve the original and fix only the affected layer.
