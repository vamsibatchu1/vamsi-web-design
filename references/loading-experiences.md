# 09 — Branded loading experiences

For highly art-directed websites, consider the loading experience part of the creative direction from the beginning.

Explore:

- Custom loading screens
- Animated brand marks
- Typographic counters
- Rolling numbers
- Mechanical number transitions
- Custom spinners
- Animated monogram construction
- Masked image reveals
- Loading elements transitioning into the actual website

For a playful portfolio opening, pair brief copy in the designer’s voice with dedicated photographic glimpses and a progress bar. Let the last frame lead into the first project. Show measured progress only for known work. Use an indeterminate indicator otherwise. Support tap and keyboard dismissal for a decorative intro and avoid downloading a second gallery just for the loader.

For a noon edition of a newspaper, a clock rolling toward twelve can introduce the publication time.

### Technical requirements

- Implement the loader before the main application becomes visible.
- Prevent flashes of unstyled content.
- Coordinate the transition with essential asset readiness.
- Keep loading concise.
- Avoid fabricated percentage progress.
- Provide a reliable failure fallback.
- Respect reduced-motion preferences.
- Avoid replaying the full loader during ordinary internal navigation.

Use this when a loader fits the brief. Fast pages can enter directly. Keep decorative counters separate from progress announcements. Wait only for essential first-screen assets with a bounded fallback. Test warm and cold starts, broken and stalled assets, route changes, direct links, back/forward and reduced motion toggled during the opening. Restore scrolling and keyboard access on every exit.
