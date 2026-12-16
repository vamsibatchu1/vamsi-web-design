# Critique, testing and handoff

Use this for both a final review and a standalone audit. For an implementation task, fix problems and rerun tests. For a critique request, report prioritized findings with route, viewport, visible consequence, and specific remedy.

## Pass 1 — inspect the work

Run the actual site. Capture each major page at desktop and phone widths. Include the first viewport, entire scroll, open navigation, one representative interaction, key failure or empty state, and final outcome. Verify tablet and intermediate widths. Start with 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels plus landscape. Emulation does not prove physical device behavior.

Review the first frame in five seconds, then at thumbnail size and in grayscale. What owns the eye? Where does it go next? What action is possible? Does the site still have an identity without its logo? Compare the whole page as a strip. Give the middle, detail pages and footer equal attention.

## Pass 2 — remove generic habits

Treat each symptom as a question. Keep a familiar pattern when it clearly helps the visitor.

| Symptom | Corrective action |
| --- | --- |
| Generic centered pitch, announcement pill and floating dashboard | Open with a real subject, a consequential action or a working example. Change the composition before adding effects. |
| All content in rounded, shadowed cards | Use alignment, scale, grouping and whitespace. Reserve boundaries for content that actually benefits from separation. |
| Repeated three-icon rows, bento filler, little badges everywhere | Combine related claims. Replace one row with a meaningful demonstration, table or photographic spread. |
| Decorative glows, mesh gradients, glass panels, dots, floating shapes or faux technical UI | Remove them and check whether the brand survives. Use real material, a specific illustration or type when visual evidence is needed. |
| Hard-to-read script, gratuitous mixed fonts, random oversized headings | Restore a reading hierarchy, tune optical alignment and assign one clear role per voice. |
| Repeated labels, slash indexes, sparkles, ornamental arrows, meaningless marquees | Keep the few marks that communicate a state, navigation or a recognizable identity. |
| Generic benefits, endless FAQs, fake quotes, urgency or fake activity | Replace with concrete information, demonstrable value and verified evidence. Remove sections with no job. |
| Heavy loader, surprise scrolling, lagging cursor or hero-only polish | Speed up the action, preserve native interaction, and spend the effort on the weakest page. |
| Mobile reduced to a vertical dump | Redesign reading order, image anchors, type scale and controls for the narrow screen. |

Perform one composition pass, one typography and imagery pass, and one interaction and content pass. Preserve already strong work. Rerender changed areas after fixes.

## 13 — Mandatory visual repetition audit

Before delivery, review the entire website as a collection of full-page screenshots.

Ask:

- Are photographs repeated unnecessarily?
- Are multiple pages using the same composition?
- Are the approved type roles consistent while the hierarchy, measure and composition vary with the story?
- Are too many layouts alternating between left and right?
- Are secondary pages considerably weaker than the homepage?
- Does every page have a recognizable visual purpose?
- Is the middle of the website as compelling as the opening?
- Does the website feel substantial?
- Does the mobile experience retain its editorial character?
- Is there anything that feels unfinished or generated simply to fill space?

Use the [creative direction audit](creative-audit.md) to distinguish helpful consistency from redundant content. Check the subject and purpose of each shot even when every file is unique. Recompose the weakest spread, source distinct evidence where appropriate or consolidate repeated material.

## Pass 3 — verify behavior

- Follow every visible link and primary path. Test reload, back, forward, direct deep links, 404 recovery, forms, menus, cancellation and the chosen site's acceptance walk.
- Check keyboard-only use, visible focus, Escape, focus restoration, text zoom, reduced motion, hover-free access, contrast, labels and alt text. Check long strings, slow assets, denied storage, narrow and short screens.
- Watch motion at normal speed. Interrupt it. Look for stuck loaders, scrolling locks, flicker, layout shift, horizontal overflow, hidden CTAs or lost state.
- Inspect console and network errors, broken assets, metadata, spelling, repeated placeholder copy, license files and accidental secrets. Verify a production build if supported.
- Do not use real purchases, public posting, live customer submissions or destructive actions as tests. Use a local build, sandbox or mock for side effects.

## Optional local screenshot sweep

Use the existing project runner if available. The bundled [capture script](../scripts/capture.cjs) runs from a Node project with Playwright installed and Chromium available. Start the local server separately. From the project root use the actual skill path, port and routes.

```sh
node /path/to/vamsi-web-design/scripts/capture.cjs http://127.0.0.1:3000/ / /story /shop
```

Set `WIDTHS=390,1440` for a quick sweep, `OUT=./review-captures` for a different empty output folder, `CHROMIUM_PATH` for a system executable, or `MOTION=on` to sample normal motion. Default is reduced motion to stabilize captures. Use `SETTLE_MS` to adjust the final settling interval. The script targets local HTTP pages only, checks requested paths and top-level redirects, scrolls through lazy content, saves full-page and opening PNGs plus JSON, and flags overflow, image failures, page errors, HTTP errors and console errors. It refuses a nonempty destination. Use only on trusted local builds. Browser subresources may contact external services. Check privacy-sensitive test data and integrations first.

The script does not validate aesthetics, accessibility conformance, motion quality, or working shopping journeys. Inspect the files and test those directly. If automation is unavailable, use an authorized browser or project tests. Report exactly what was and was not checked.

## Local layout and image checks

Run the [responsive audit](../scripts/responsive-audit.cjs) and [image reuse audit](../scripts/image-reuse-audit.cjs) from the same Playwright project as the capture script. Use trusted local builds with safe test data. Pass each route explicitly. These scripts visit pages without clicking controls. External subresources can still load.

```sh
node /path/to/vamsi-web-design/scripts/responsive-audit.cjs http://127.0.0.1:3000/ / /about /lookbook /shop
SIZES=390x844,1440x900 node /path/to/vamsi-web-design/scripts/image-reuse-audit.cjs http://127.0.0.1:3000/ / /about /lookbook /shop
```

Both accept `SIZES` and `CHROMIUM_PATH`. Run with `--help` to see defaults. Each emits JSON to standard output. Exit 0 means no findings in the sampled views, 1 means review findings, and 2 means invalid input or an incomplete scan. Keep reports with private review material.

- The layout check samples nine widths and three short landscape sizes with reduced motion. Inspect overflow, controls outside the viewport, image failures, HTTP and page errors. Verify intentionally scrollable rows by hand. Resize testing alone cannot establish touch or device support.
- The image check defaults to 1440×900. It groups rendered image sources and CSS backgrounds within and across pages separately for each viewport. It scopes to the main region when available, matching identical response bytes or the resolved URL when bytes are unavailable. Review repeated placements against the [asset inventory](../templates/asset-inventory.md). Check recrops, re-encoded images, alternate states and different breakpoints visually. Preserve necessary product thumbnails and deliberate callbacks.

## Decision to deliver

Blockers include inaccessible primary actions, broken routes, lost data, fake success, serious overflow, illegible text and missing hero assets. Resolve them when possible. Improve weak work directly. Use the [review record](../templates/review.md) for evidence. Deliver concise links to the files and actual screenshots, key checks, any proposed data and unresolved dependencies. Do not claim an award, perfect accessibility, production readiness, or a live deployment without evidence.
