# Writing the scene for the model

Write the prompt itself as a compact screenplay extended with the production details this generation needs. It should read like an event unfolding in real time. If the user only wants a prompt, give them the text they can submit. Keep settings, filenames and editorial notes outside it.

## Choose a point of view

Take “a tense rescue at a closed station.” From inside a carriage we discover a stranger through steamed glass. From the platform we wait with the stranger to see whether the driver has spotted her. Those films need different first images, camera positions and cuts. Pick one according to whose uncertainty matters.

- **Information.** Decide what to withhold, what first gives it away and when to confirm it. If a silhouette should arrive late, keep it out of the opening image. A wide shot can make a person look stranded or prove a feat. A close-up can hide both.
- **Performance.** Give the actor a task and an obstacle. Pick an involuntary response before the deliberate choice. “Her thumb stops on the latch when she hears the knock. She checks the empty platform in the mirror before opening it.” Let posture, gaze or grip reveal the change. Use [performance direction](performance.md) for dialogue and human detail.
- **Camera.** Place the viewer relative to someone or something, set height, distance, framing and the first plane in focus. Move for a reason. A lateral track past a pillar reveals depth. A push toward the hand makes its choice important. A rack of focus can reveal the same clue without moving the camera. Say what ends the move. Reserve lens numbers for a useful difference in field of view or perspective at a stated position.
- **Light and air.** Give the scene a source, direction, hardness and a place where the light falls off. Specify what a moving subject occludes or reflects. Pick a particle only if its movement tells us something. Backlit flour falling through still air is different from rain blowing sideways. Show the puff at contact, the drift after it and the face that must stay clear.
- **Rhythm and sound.** Establish a pulse, interrupt it and leave time to register the result. Decide which sound leads or crosses a cut. With silent generation, retain those cues for the edit. If silence motivates a look, give the image a visible stimulus or a timed pause.

## From board to screenplay

Read across the panels for a cause and its consequences. A hand approaching a lever, a frozen hand and eyes in a mirror might all belong to one uninterrupted action. What stops the hand? Write the knock. What changes where we look? Follow the driver's glance. Remove the panel labels, frame indices, numbered shots and repeated descriptions of the set.

Open with a brief `INT.` or `EXT.` heading, place and time of day when helpful. Use short present-tense action paragraphs. Name a character consistently and put any delivery cue beside their name, outside the spoken line. Use a new heading for a real change of scene. A glance, a shift of focus or a new paragraph can happen within the same take.

**Extend the screenplay only where the image or sound depends on it.** Put style, light, spatial relationships and any shared constraints near the opening. Put a push, a focus change, a line or an effect next to the event that cues it. Finish on a visible state or movement the edit can use. Leave out backstory the audience cannot perceive.

**Control pace without carving up the action.** For a deliberate cut, say what motivates it and what carries over. If a cue must happen at a given moment, place it in the action using seconds from the start of this clip. Check hard sync against the returned footage and lock it in the edit. For example, at 24 fps a cut at 2.5 seconds starts zero-based frame 60. That frame belongs in the timeline.

**Bind real inputs.** Identify what each asset contributes in upload order. Choose one source for any disputed face, outfit, position or light. Say where its influence ends. Use the labels the active interface accepts. Halleyfy takes Image 1, Video 1 and Audio 1 where supported. See [binding examples](edits-and-references.md). Check [Kling's reference inputs](https://fal.ai/models/kling/v4.5-preview/reference-to-video/api) or [HappyWan's prompting guidance](https://www.alibabacloud.com/help/en/model-studio/happywan-video-generation-prompt-guide) for the corresponding route. The screenplay is an authoring convention. Keep the model's actual controls separate.

## Worked prompt • a reveal in eight seconds

Two approved images establish the driver and cab. The passenger should be a discovery. Keep the audience inside with the driver.

```text
INT. STATIONARY TRAIN CAB – NIGHT

Naturalistic live action. Image 1 defines Mara's face and work jacket. Image 2 fixes the cab layout. Amber instrument light skims her cheek. Cold platform light seeps through the fogged side window. Rain ticks on the roof.

In one unbroken take from just behind Mara's right shoulder, stay tight on her gloved hand reaching for the door lever. Two muffled knocks stop her fingers a breath away.

Mara looks up. Follow her glance with a slow tilt and pull focus to the round mirror above the lever. Only now does a wet sleeve wave in the reflection.

MARA (softly, in English)
“I see you.”

Her right hand pulls the lever. The door hisses open and cold light spreads across her cheek. Hold on her exhale as a wet boot lands on metal offscreen. No score or subtitles.
```

If the cut is essential, replace the continuous camera direction. “Stay tight on the approaching glove. On the second knock, about two seconds in, cut to Mara's profile. The knock trails off as her eyes lift toward the mirror.” Preserve the late reveal. A cut does not require a separate generation.

If separate clips are needed for coverage, duration or independent control, break at a natural handoff. Carry the last movement, light, screen direction and prop state into the next opening. Restate any needed references for that request and reset its clock. A fresh request has no memory of the first.

With a fixed start frame, keep only the changes and continuity risks. With an approved performance needing one change, target its time and region. “From the first knock until the door opens, make rain bead on the outside of the glass. Keep the reflected sleeve legible and preserve Mara's timing.” A narrow change can use local compositing if the plate permits it.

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
