# From a scene to a video prompt

For a single simple action, a sentence may do the work. For a scene, decide what the audience should understand a moment later. Write the actual generation prompt while making those choices. A storyboard, a camera key and a line in a producer's notes have no effect unless the selected input carries them.

## Choose a point of view

Take “a tense rescue at a closed station.” From inside a carriage we discover a stranger through steamed glass. From the platform we wait with the stranger to see whether the driver has spotted her. Those films need different first images, camera positions and cuts. Pick one according to whose uncertainty matters.

- **Information.** Decide what to withhold, what first gives it away and when to confirm it. If a silhouette should arrive late, keep it out of the opening image. A wide shot can make a person look stranded or prove a feat. A close-up can hide both.
- **Performance.** Give the actor a task and an obstacle. Pick an involuntary response before the deliberate choice. “Her thumb stops on the latch when she hears the knock. She checks the empty platform in the mirror before opening it.” Let posture, gaze or grip reveal the change. Use [performance direction](performance.md) for dialogue and human detail.
- **Camera.** Place the viewer relative to someone or something, set height, distance, framing and the first plane in focus. Move for a reason. A lateral track past a pillar reveals depth. A push toward the hand makes its choice important. A rack of focus can reveal the same clue without moving the camera. Say what ends the move. Reserve lens numbers for a useful difference in field of view or perspective at a stated position.
- **Light and air.** Give the scene a source, direction, hardness and a place where the light falls off. Specify what a moving subject occludes or reflects. Pick a particle only if its movement tells us something. Backlit flour falling through still air is different from rain blowing sideways. Show the puff at contact, the drift after it and the face that must stay clear.
- **Rhythm and sound.** Establish a pulse, interrupt it and leave time to register the result. Decide which sound leads or crosses a cut. With silent generation, retain those cues for the edit. If silence motivates a look, give the image a visible stimulus or a timed pause.

## Translate the decisions for the selected route

For HappyWan-style multi-shot or mixed-reference work, use a brief overview, assignments for actual inputs, shared scene rules and individual shots. Keep these functions even if the prompt is plain prose. [Alibaba's HappyWan guide](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) covers storyboards, time ranges, performances and selective reference use. The [reference endpoint example](https://fal.ai/models/alibaba/happy-wan/reference-to-video) uses plain numbered image labels. Follow the active interface for spelling and numbering. A recipe name alone cannot establish the running model.

1. **Overview.** Identify the medium and the visible turn. Give a reason an action changes. Cut private backstory, budget and production notes.
2. **Reference assignments.** In upload order identify what each asset contributes, which shots it applies to, and what the model should reinterpret. Protect identity and essential geometry. Avoid rewriting the entire contents of a good still. If two sources disagree about light, outfit or position, choose an owner for that detail. See [binding examples](edits-and-references.md).
3. **Common direction.** Set the physical space, screen axis, palette, key light, style of movement and any restrictions that apply throughout. Begin with the true initial state. If glass shatters later, establish intact glass here.
4. **Shots.** Give each change in viewpoint its own line. Include the starting image, action that motivates the camera, visible reaction and image handed to the next shot. Choose a continuous take explicitly when the audience must witness the whole action. For independent generations restate the necessary opening conditions. Never expect a new job to remember a previous result.
5. **Timing.** Use shot numbers for order. Use contiguous local ranges in seconds for cuts, reversals, sound synchronization or a client-specified beat. Fractions of a second can describe an important cue. Leave time for the eye to travel. Remove a secondary action from a crowded shot before accelerating the actor. A timestamp requests timing. Check the returned frames and lock exact cuts, type and sync in the edit. For example, at 24 fps a cut at 2.5 seconds starts zero-based frame 60. Separate source frames, timeline frames and time in each new prompt.

## Worked prompt • hiding and revealing information

“Cinematic rescue, worried driver, moody rain, exciting camera” leaves the camera free to show the answer at the start. Give the viewer the driver's blind spot.

```text
A grounded night drama. We discover the stranded passenger with the driver. Image 1 supplies the driver's face and work jacket. Image 2 supplies the interior layout. The passenger is a different adult.

Inside a stationary train. Amber dashboard light from below, cold platform lamps outside. The side window is fogged. Rain runs down the exterior. Keep the driver's gloved right hand and the same round mirror across the cut.

Shot 1, 0.0–2.5 s. Tight from behind the driver's right shoulder, level with the door lever. A gloved hand reaches for it. A muted double knock. The fingers stop just short. Hold the empty patch of glass beyond them.

Shot 2, 2.5–5.5 s. Beside the driver's cheek, still inside. The driver's eyes lift. Follow the gaze into the mirror with a slow focus pull. A wet sleeve waves in the reflection. The driver's jaw unclenches.

Shot 3, 5.5–8.0 s. Back at the lever. The hand draws it back decisively. Cool light widens across the driver's face as the door opens. End on a relieved exhale and the first wet footstep on metal. No dialogue or music.
```

With a fixed start frame, keep only the changes and continuity risks. With an approved performance needing one change, target its time and region. For example, “From the first knock until the door opens, make rain bead on the outside of the glass. Keep the reflected sleeve legible and preserve the driver's timing.” A narrow change can use local compositing if the plate permits it.

## Direct the review

Read the prompt without the planning notes. Could a faithful rendering still miss the point? If yes, add the missing visual cause. Watch the returned take muted, then with audio when available. Locate the first wrong moment.

| Observation | Revision to try within scope |
|---|---|
| The passenger appears before the knock | Check the first frame and references for a visible passenger. Frame the lever more tightly and let the mirror own the reveal. |
| The camera shows the mirror but the driver looks elsewhere | Place the mirror relative to the eyes and cue the glance before the focus change. |
| The actor freezes to wait for the next shot | Let one action cross the cut, or trim to the last useful expression. |
| Every beat feels equally urgent | Save the fastest motion for the decision. Let the search play in a held frame. |
| The scene turns into a montage | Check whether the reference contains cuts. For uninterrupted evidence keep one supportable viewpoint and describe a continuing action. |

When an existing take works except for a late knock, move the knock. If the motivated glance is absent, a louder effect cannot supply it. Preserve usable footage and change the smallest input that can repair the failure.
