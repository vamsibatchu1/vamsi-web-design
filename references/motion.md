# Motion direction

## 10 — Full-page motion choreography

**Motion should be planned across the entire experience.**

Plan how each major page opens. A still opening can give the visitor immediate access to a strong image or a reading task.

For ambitious builds, map motion before implementation from entry and navigation through scroll chapters, photography changes, product interaction, state feedback and the closing action. Give each moment a mobile treatment, an interruption behavior and a reduced-motion equivalent. After the functional build, run the motion review below as part of the [second creative pass](creative-audit.md#28--mandatory-second-creative-pass).

Consider choreographing:

- Navigation
- Wordmarks
- Headlines
- Paragraphs
- Individual lines of typography
- Photographs
- Product grids
- Captions
- Buttons
- Editorial sections
- Footer elements
- Dialogs and drawers

Use Framer Motion, GSAP or another suitable animation system when the project benefits from coordinated sequencing.

### Motion hierarchy

| Element | Suggested behavior |
|---|---|
| Loader | Brand-specific opening |
| Wordmark | Scale or mask reveal |
| Navigation | Subtle staggered entrance |
| Headlines | Line-by-line reveal |
| Paragraphs | Short staggered rise |
| Photography | Directional masking |
| Image rows | Coordinated stagger |
| Product grids | Row-based entrance |
| Editorial sections | Viewport-triggered reveals |
| Footer | Closing typographic reveal |

Each element should participate in a coherent motion system. Some elements may intentionally remain still to provide contrast.

Coordinate first entry with the [branded loading experience](loading-experiences.md) when used.

## Define behavior before effects

Choose a single quality such as crisp mechanical indexing, a slow photographic dissolve or an elastic paper fold. Map it to the subject. Write down what changes, what initiated it, what the visitor learns, what can interrupt it and what happens with reduced motion. Three well-related moments usually say more than twelve visual tricks.

| Moment | Purpose | Implementation starting point | Reduced motion |
| --- | --- | --- | --- |
| First visit | Introduce the mark while assets arrive | Draw or reveal a short wordmark over the actual opening | Show the usable opening immediately |
| Route change | Keep orientation across pages | Carry a thumbnail to its detail or use one directional mask | Immediate navigation |
| Scrolling | Connect a detail with its explanation | Sticky image and visible text chapters with active marker | Normal document flow |
| Selection | Show which option changed | Crossfade colorway, update text and pressed state together | Instant replacement |
| Hover or focus | Identify a link, preview an item | Underline, small crop change or adjacent preview | Static emphasis |
| Direct manipulation | Inspect a gallery or comparison | Native snap and labeled buttons, optional drag | Buttons and discrete steps |
| Add or save | Confirm the exact item and quantity | Brief feedback plus a live status message | Immediate text confirmation |
| Menu or drawer | Expose a layer without losing context | Short mask or slide, focus management, Escape | Instant accessible panel |

## Timing and implementation

- Start around 120–200 ms for feedback, 220–400 ms for panels, and 400–750 ms for an editorial reveal. Tune by distance. Pick one easing family such as `cubic-bezier(.22,.72,.2,1)` and vary duration. Keep essential feedback immediate.
- For a requested loading experience use a brief first-visit mark, asset-aware progress or a transition into the real opening. Show percentages only for measurable work. Skip on repeated navigation, back/forward, errors and reduced motion. Provide a fail-open state if JS, storage, or media loading fails. No artificial wait for decoration.
- Start with CSS transitions and keyframes, SVG, the Web Animations API, IntersectionObserver or native View Transitions when supported. Add GSAP/ScrollTrigger or Motion for timelines that earn the dependency. If the stack uses Lenis, preserve native keyboard behavior, anchors and scrolling inside panels.
- Let normal links navigate even if transitions fail. Keep focus and history predictable. Cancel stale animation when a new selection wins. Test repeated clicks, deep links, back navigation and returning from the browser cache.
- Preserve native scroll. Avoid compulsory sideways scrolling, slow wheel interception, hidden scrollbars and pinning that consumes multiple screens without revealing information. On phones unpin compositions that obscure the next step.
- Animate transforms and opacity first. Profile large filters, masks, blend modes and video. Read layout outside frame loops. Avoid layout changes on every pointer move. Clean up observers, listeners and route-specific timelines.
- Use custom cursors and magnetic effects only when they clarify a task. Keep the hit target still. Restrict hover behavior to fine pointers and provide equivalent controls for keyboard and touch.
- For meaningful 3D, use original geometry, accurate materials, lighting, believable camera scale, efficient assets and a static fallback. A still photograph stretched on a plane cannot demonstrate a true product rotation.
- Respect reduced motion from the first paint. Keep the semantic text intact when splitting visible lines. Do not make content visibility depend on completing an animation. Provide pause controls for extended automatic movement and avoid flashing.

## Inspect in motion

Record or watch a normal-speed run and a rapid interrupted run. Look for typography jumping after fonts resolve, visual layers covering controls, sticky traps, accidental empty frames and slideshow contrast changes. Test with touch, keyboard, motion disabled and a slow connection. Check that the final still is beautiful even with all motion removed.

## 25 — Signature interactions

For each substantial page, consider one action that helps visitors experience the subject. Name what they will discover by using it. Keep the interaction only when it adds value.

Compare three levels of execution before committing. For a vehicle, a gallery shows the available angles, a turntable lets visitors inspect proportions and an interactive studio can reveal how finishes respond to lighting or surroundings. Choose the most expressive version supported by the brief, assets, performance and accessibility. An accurate gallery can be the right choice when intermediate views are unavailable.

| Subject | Action | What it reveals |
| --- | --- | --- |
| Sports campaign | Move a headline between tested positions | Where the lettering obscures play |
| Publication | Turn a spread or switch between paper proofs | How sequencing or stock changes the image |
| Packaging | Rotate an accurate model or step through real views | How the label wraps around the object |
| Type design | Set a phrase at different widths | How letterforms respond to space |
| Biography | Browse a personal photo diary with annotations | How everyday observations shape the practice |

Keep shared navigation predictable. Test the result with touch, keyboard, repeated input and reduced motion. A quiet essay or straightforward contact action can stand on its own. Avoid assigning the same carousel to every story.

## 30 — Treat scrolling as storytelling

Plan each scene around a discovery. Sketch its opening frame, what changes with scroll, what becomes clear and how the visitor exits. Compose a separate narrow-screen sequence. Let the subject determine the pace.

- Move from the whole object to an intimate detail through a coordinated image sequence, a perspective change or a shift in type scale. Use light and dark environments to mark a meaningful change of setting.
- Pin a view when a stable frame helps explain a changing layer, assembly or annotation. Release it once the relationship is clear. Remove dead scroll distance and allow direct navigation to chapters.
- Preserve native scroll and meaningful reading order. Check reverse scrolling, jumping past a scene, deep links, interrupted loading and orientation changes. Offer a static sequence or direct controls when motion is reduced or a short viewport cannot support the scene.

## 35 — Create depth through multiple levels of interaction

Trace one important journey from the smallest feedback to its lasting result. On immersive builds, look for gaps where visitors get polished entrances but little opportunity to explore.

| Level | Example | Review question |
| --- | --- | --- |
| Micro-interaction | A swatch gains a selected mark and visible focus | Is input acknowledged immediately? |
| Component | A comparison slider reveals a second finish | Can visitors inspect the difference by touch and keyboard? |
| Section | A cutaway highlights the part being explained | Does the action connect evidence to the text? |
| Signature experience | A studio combines angles, lighting and materials | What discovery belongs specifically to this subject? |
| Journey | The saved build reappears in the confirmation | Does the result reflect the visitor’s earlier decisions? |

Use the levels that serve the task. Give one change visual priority at a time and leave room for quiet reading, comparison and decision-making.
