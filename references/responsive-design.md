# 12 — Mobile must receive an independent design pass

Every major page requires individual mobile art direction.

- Recompose editorial grids for smaller screens.
- Preserve meaningful multi-column photography where appropriate.
- Avoid automatically stacking every image into a single column.
- Maintain typographic hierarchy.
- Reconsider image crops independently.
- Adapt paragraph widths and line breaks.
- Review portrait and landscape orientations.
- Maintain accessible touch targets.
- Support swiping for appropriate galleries.
- Ensure essential controls remain comfortably accessible.
- Account for safe-area insets and dynamic browser heights.

## Test complex states while they are active

- Use touch-enabled browser emulation or a physical device for taps, swipes, dragging and zoom. Check that hover-only previews have a usable touch equivalent. Verify the result of the gesture, including selected state and visible content.
- Rotate a phone and tablet while a form, comparison or build is in progress. Preserve choices, entered values, price and the current task. Check the tablet after it crosses the desktop layout breakpoint.
- Scroll each long menu, viewer, summary and booking panel to the end. Verify the close control remains reachable and accepts a tap there. Check the return focus and scroll position. Test the longest labels on the smallest supported screen.
- Open a configuration group and choose its last option. Keep enough of the product visible to judge the result. Check that fixed totals, navigation, toolbars and the next action remain separate and usable.
- Where an on-screen keyboard is available, focus the lowest field, trigger validation and reach the next action. Record any keyboard behavior that viewport emulation could not verify.

Check every route in scope, including each case study with its own content. In large catalogs, cover each template and representative data extremes. Test drawers, search, checkout and empty states where present.

On a short landscape screen such as 640×300, cycle through all gallery slides. Watch for collisions between long titles, metadata, thumbnails, navigation and the main action. Open the viewer, rotate, change images and close it. Verify focus and scroll position. For interactive reading grids, select the longest entry and check the result stays discoverable. A page can pass a horizontal overflow check while controls overlap.

Pair the [responsive audit](../scripts/responsive-audit.cjs) with [visual review](quality.md). Sweep 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px, plus short landscape sizes such as 568×320, 667×375 and 844×390. Include breakpoints on either side of layout changes. Open drawers, enter text, sort results, change variants, swipe photos, use the keyboard, zoom and rotate. Confirm that the initial gallery controls and the last checkout action remain reachable. Keep equivalent buttons for gestures. Record which checks used emulation.
