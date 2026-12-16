# Engineering and responsive behavior

## Choose a proportionate stack

Follow existing repository instructions, package manager, architecture and design conventions. Inspect scripts before running them and preserve unrelated edits. Use static HTML, CSS and small JavaScript modules for straightforward sites. Astro can suit content-heavy pages. React, Next.js and TypeScript can suit stateful stores or integrations. Tailwind, CSS Modules or plain CSS are implementation choices. A framework does not determine art direction.

For a full build, deliver working routes, content and assets. A source file containing only a design description does not fulfill a website request. When a platform is specified, follow it. Use local development by default. Keep review images, test recordings and environment secrets out of the shipped site unless explicitly part of delivery.

## Implementation sequence

1. Inventory routes, deep links, data, actions, integration dependencies and success criteria. Choose one source of truth for products, projects or features.
2. Define tokens for typography, spacing, color roles, motion, breakpoints and image crops. Build header, navigation, footer, text links, focus treatment and buttons in the chosen brand language.
3. Implement the smallest complete journey with actual content. Prove a visitor can reach the destination and return. Repeat for supporting routes.
4. Add semantic metadata, titles, descriptions, favicon and share artwork. Use actual canonical URLs if known. Keep invented domains out of production metadata. Only use supported structured data backed by the site.
5. Build genuine form, filter, gallery and transaction behavior. Design empty, loading, invalid, disabled, pending, failed, successful and retry states where relevant. Maintain browser back/forward, refresh and direct-link access.
6. Ensure local fonts and images resolve both on direct navigation and from subpaths. Use the deployment base specified by the user. Handle capitalization on case-sensitive systems.
7. Run the project's build, tests, lint and relevant type checks. Review actual screens using [the quality guide](quality.md).

## Adapt composition by available space

| Range | What to decide |
| --- | --- |
| 320–430 px | First visible subject, legible mark, largest viable type, safe navigation, short paths to actions, one-handed control reach |
| 431–767 px | Avoid excessive line lengths and tiny two-column cards. Check landscape safe areas and short heights. |
| 768–1023 px | Decide which grids retain two columns, what stays sticky and when to collapse the menu. Check touch even if the layout resembles desktop. |
| 1024–1439 px | Maintain side-by-side relationships, baseline rhythm, text measure and clear controls on short laptops. |
| 1440–1920 px and up | Cap reading widths, compose wide imagery deliberately, and prevent oversized blank areas or a tiny island in the middle. |

Use content-driven breakpoints, container queries when helpful, `minmax(0,1fr)`, `min-width:0` for flexible children, responsive images, and appropriate viewport units. Prefer a flexible minimum height over forcing all copy into a fixed viewport. Account for browser chrome, keyboard, landscape, notch insets and zoom. Do not hide layout errors with global overflow clipping. Check a long name, localized price or wrapped CTA.

## Inclusive controls

- Use landmarks, descriptive page titles, ordered headings, real links for destinations, buttons for actions, labeled fields, alt text, and a logical tab sequence. Provide a skip link when navigation is substantial.
- Keep focus visible and uncovered by sticky elements. Open dialogs with a useful accessible name, move focus inside, support Escape, prevent interaction behind the panel, and restore focus to the trigger.
- Give icon controls descriptive names. Announce meaningful changes with a restrained status region. Do not announce a ticking clock every second.
- Aim for roughly 44 CSS pixel touch targets. Prevent nearby small controls from colliding. Never require hover, dragging, precision pointing, color alone, or motion to finish a task.
- Avoid raw HTML injection from user data. Validate at trusted boundaries and protect secrets. Keep sensitive information out of analytics and local storage.

## Performance

Budget for media and scripts before choosing visual effects. Reserve image space, use modern formats and sized variants, prioritize the main image, and keep initial JavaScript small. Load distant assets in time for a fast scroll. Verify fonts, video fallback and image failures. When measured, target LCP at or below 2.5 s, CLS at or below 0.1 and INP at or below 200 ms at the 75th percentile. A local lab check is not field performance evidence.
