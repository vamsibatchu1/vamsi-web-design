# Immersive product experiences

Use this guide when visitors need to examine an object, understand its construction or make choices about it. Decide what they should discover before sourcing imagery or selecting a rendering method. For commerce, carry the [product and transaction rules](ecommerce.md) through the experience.

## 29 — Design signature experiences

Plan a connected set of memorable moments for immersive briefs. Start with a question the visitor is likely to ask. Let the opening raise it, an interaction answer it and a later decision use that answer.

For a grand tourer, a line of light can reveal the roof profile. A change of viewpoint can expose the relationship between that roofline and the cabin. A finish comparison can then show how the same light travels across two paints. Each moment adds a different piece of information.

Try transplanting the sequence to another industry. If swapping the copy and hero photo is enough, anchor the interaction in a distinctive material, movement, constraint or decision. Use [rule 25](motion.md#25--signature-interactions) to choose the strongest execution of each moment. Leave the main action directly accessible to returning visitors.

## 31 — Make the product itself interactive

During planning, identify what a visitor would do with the object in person. Specify the action, the visible result and the media needed to support it. Select only interactions that help with the brief.

| Subject | Visitor action | Asset or behavior to prepare |
| --- | --- | --- |
| Vehicle | Rotate the body, switch on lamps or inspect the cabin | Aligned views and lighting states, with a clear path back outside |
| Watch | Turn the crown and inspect the movement | Verified mechanical relationships and macro views |
| Fashion | Compare drape or styling | Matched poses, movement studies and weave details |
| Furniture | Switch upholstery or inspect a joint | Registered finishes, scale references and construction details |
| Architecture | Move from plan to room or explore daylight | Linked viewpoints and a consistent spatial reference |
| Audio | Inspect components or compare listening samples | Annotated views and user-triggered, level-matched audio where available |
| Cosmetics | Compare finish and texture | Controlled lighting and a common surface for comparable samples |
| Footwear | Examine the sole or change components | Aligned upper, outsole and cutaway views |

Make the first action discoverable on touch. Offer labeled buttons or discrete steps alongside gestures. Preserve the current choice when switching between detail and overview.

## 32 — Strict visual continuity across product states

Start from one approved reference for each product. Record fixed features such as silhouette, proportions, marks, seams, lighting geometry and material boundaries. Separately record what a visitor can change and which views can show each change.

- Plan matched camera position, lens, scale and light for like-for-like comparisons. Vary perspectives in editorial scenes while preserving recognizable details and interior-to-exterior relationships.
- Review a contact sheet spanning campaign shots, intermediate animation frames, angle changes, thumbnails, saved items, confirmation and exports. Check asymmetric details, mirrored lettering, wheel designs, shadows, reflections and mask edges at viewing size.
- Toggle two contrasting builds rapidly. Look for accidental changes to unselected parts, jumps in framing and stale views. Inspect the narrow crop as well as the full image.
- When a view cannot show an option accurately, switch to a verified angle, offer a material detail or identify the preview limitation. Describe nonvisual options in the summary. Keep imagery claims faithful to the available assets.

## 33 — Build configurators as complete applications

Design the studio and its return journey with the same care as the campaign. Establish a single configuration with stable option IDs and compatibility rules. Derive the preview, selected controls, itemized prices, totals, saved snapshots and transaction details from that configuration. Keep camera, zoom and environment independent of purchase choices.

1. **Choose.** Show included equipment, price differences and unavailable combinations. Explain conflicts before replacing a choice. When an option changes, bring the affected part into view and keep the latest selection authoritative if assets load out of order.
2. **Inspect.** Offer useful angles, close-ups and a route back to the whole object. For comparisons, hold camera and lighting constant and label both states. Keep the current build intact when inspecting an alternative.
3. **Save and return.** Where saving is in scope, distinguish the working build from a saved snapshot. Support revisiting, editing and removing saves. Explain storage limits, handle unavailable options and provide a recovery path for failed saves.
4. **Complete.** Keep a reachable summary and a direct route to the requested purchase, reservation or inquiry. Carry the exact selections into review, confirmation and any downloadable summary. Identify simulated steps and distinguish the full price, amount due now and remaining balance.

**Test a round trip.** Create two visibly different builds with different totals. Save A, change to B, compare, reopen A, reload and edit one option. Verify the expected price independently and check every displayed or exported selection. Test rapid changes, an incompatible pair where applicable, unavailable storage, navigation back from review and rotation with a panel open. Repeat the primary path with touch and keyboard.

## 34 — Use technology according to the creative opportunity

Prototype the most demanding moment with representative assets early. Compare the result on a phone and a large display. Choose the approach that preserves fidelity, accessibility and responsiveness within the project’s maintenance and media budget.

| Creative need | Candidate approach | Deciding check |
| --- | --- | --- |
| Free camera or changing reflections | Original geometry with WebGL or Three.js, custom shaders where justified | Materials, frame pacing, device support and a still fallback |
| Photographic rotation at controlled angles | Coordinated image sequence with nearby frames preloaded | Registration, gaps, memory use and rapid direction changes |
| Technical layers, hotspots or data | SVG with accessible HTML controls, Canvas for dense or procedural drawing | Legibility, equivalent text and input alternatives |
| Timed scene or chapter transition | CSS, Web Animations API or a timeline such as GSAP with ScrollTrigger | Interruption, navigation, native scroll and reduced motion |
| Recorded movement or audible feedback | Interactive video with poster frames or optional sound | Playback control, captions where relevant, muted entry and loading cost |

Load the usable opening first. Defer heavy media until it is likely to be needed. Check slow loading, missing frames, unsupported rendering and reduced motion. Keep core decisions available in each fallback. Describe stepped photographic views and real-time 3D accurately.

## 36 — Make technical information visually experiential

Choose one relationship the visitor should understand. Connect a control to a visible change and explain its consequence in plain language. A battery cutaway can separate into layers, highlight a cooling plate and explain its role. A range estimator can connect temperature and charge level to an updated distance with units.

Use exploded views for construction, cross-sections for hidden parts, adjustable comparisons for tradeoffs and progressive diagrams for sequences. Keep labels attached to the right component while resizing. Supply keyboard access and an equivalent explanation when movement is disabled.

Check the baseline, extremes, units and reset behavior against the underlying data. Identify fictional specifications, illustrative animation and simplified estimates beside the relevant claim. Reserve claims of measured performance or physical simulation for verified evidence.
