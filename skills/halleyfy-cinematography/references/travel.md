# Direct scale and camera travel

Choose the view that proves the action. Draw the route through foreground, subject and destination. Use the actual subject scale, lens and sensor together. A camera moving close changes perspective. A focal length change from a stationary position changes framing. Compare projected shapes and screen speed, especially near the lens.

## Match the viewpoint

When matching a photograph, infer the camera height from the horizon and visible top surfaces. Check convergence of straight edges, the apparent shape of circles and the ratio of near to far elements. Match distance and angle before fine-tuning framing. If lens or sensor data is missing, record the assumption and judge the projected overlay. A focal length alone leaves the field of view uncertain. Prism's scene request takes lens, target, orbit and aperture. Keep sensor and shutter observations as reference notes.

Moving in with a wider view exaggerates the foreground and can make a short passage feel fast. Moving back with a longer lens for the same subject size makes distant planes appear closer together. Watch for swollen hands near the lens or a flattened product profile. To hold the viewer's attention through a cut, match both the subject's frame position and travel direction. Preserve the eyeline or show the axis crossing.

## Pick the move by what it reveals

- **Macro to hero.** Begin on a recognizable manufacturing detail. Follow the seam until it joins the silhouette. Let the wider view reveal what the detail does. Hold focus where the viewer needs to inspect it. If shallow focus hides the defining edge, reduce blur or use a clean cut to a matching wider view.
- **Arc around a product.** Place the camera at the height of the useful feature. Use an arc only as far as the silhouette acquires a new fact. Keep a visible base or contact shadow as a reference. A full orbit needs evidence for every exposed face.
- **Move through a space.** Pick a foreground edge, a middle landmark and a destination. Pass the edge to reveal depth, keep the landmark long enough to orient the viewer and ease into the destination after the opening clears. Preserve vertical cues and consistent apparent scale. Inspect the path for collisions and unexpected clipping.
- **Impossible passage.** For a trip through a seam into another world, decide exactly when ordinary scale gives way. Cover the splice with a surface, preserve travel direction and continue a light or sound across it. Present imagined interiors as a metaphor. Never imply a fictional mechanism is product evidence.

## Translate timing into a physical move

Use the camera objects in [rigs.json](../assets/rigs.json) as studies. They span frames 0–47 at 24 fps with metre-scale subjects near Z=1. Adapt the target to the feature of interest. Angle and roll are in degrees. Radius is horizontal distance from the target and height is relative to it. Lens is in millimetres. Hold radius, lens and target steady for a simple orbit. Move the target with the camera to track alongside a subject.

Map times to integer frames relative to the shot's start. A frame's start time equals its index divided by fps. At 30 fps a move starting at frame 6 and lasting one second arrives at frame 36. A settled hold needs the arrival pose repeated through the last key. The first and last keys cover zero and `scene.frames - 1`. Rescale intermediate keys to distinct increasing integers when changing the duration.

- **Flyby** banks while climbing. Use `camera.interpolation` set to `continuous` for a sweep through intermediate keys. Use unwrapped angles, such as 350 to 370 for a short increasing turn through zero. Reversals settle and repeated values hold that channel. Default `ease` rests at every key.
- **Landing** moves from high and wide to a low arc. Keep contact, shadow and rebound legible. If contact timing matters, inspect the frames just before and after the impact.
- **Threshold** passes through an opening. Place the jambs between camera and subject and check clearance at the narrowest point. Near edges should move faster across the frame than distant ones during sideways travel.
- **Handoff** keeps the viewpoint while switching attention. Omit focus to follow the target, or key focal distance explicitly. Offset details so the near object leaves the far subject visible. Move focus when the viewer has a reason to look elsewhere.

## Diagnose the preview

Follow a landmark through the turn. If the shot feels like a flat zoom, add meaningful separation between depth planes or change the camera position. If the viewer loses orientation, simplify simultaneous roll, focus and translation. If the arrival feels weightless, compare the distance traveled per frame and where the subject comes to rest. A strong alternative is often a locked frame with the action crossing it.

Review low-cost poses and a short continuous preview where authorized. Check framing, focus, occlusion, contact and the transition into the neighboring shot at actual speed. Preserve the camera choices that passed. Spend additional samples only on rendering defects that sampling can address.
