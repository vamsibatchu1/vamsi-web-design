# 03 — Mandatory image diversity

**Treat photography as a finite creative resource that requires planning.**

- Create an image inventory before development.
- Assign each photograph a specific purpose and page.
- When a page calls for original photography, source a dedicated image for its main idea. A type-led page may need none.
- Avoid repeating campaign photographs across the homepage, About page, lookbook, and product pages.
- Avoid presenting different crops of the same photograph as new content.
- Maintain continuity of models, clothing, lighting, locations, and photographic treatment across newly generated images.
- Choose a new subject, action or setting when another angle would repeat the same idea.
- Reuse product thumbnails where necessary for shopping functionality.
- Allow intentional photographic callbacks when they serve a clear narrative purpose.

### Recommended photography coverage

For fashion and product-based websites, consider generating:

- Campaign photography
- Full-body photographs
- Environmental portraits
- Close-up portraits
- Side and rear angles
- Material studies
- Macro photography
- Garment details
- Movement photography
- Product still lifes
- Lifestyle photography
- Behind-the-scenes photography
- Candid photographs
- Environmental landscapes

Before delivery, audit image reuse across the entire website.

Use the [asset inventory](../templates/asset-inventory.md) and [imagery and writing guide](assets-and-copy.md). Respect supplied assets, available tools and the user's instructions on generation. Count a source photograph and its responsive variants once. Where exclusivity is requested, check every placement including teasers, hover swaps and gallery alternates. If an approved cover also appears elsewhere, retain the cover and replace the other placements within scope.

Run the [image reuse audit](../scripts/image-reuse-audit.cjs) as described in [quality](quality.md). Check the results visually for renamed files, different encodings and recrops.

## 19 — Photographic variety

Write a short answer to “What does this photograph show that the previous one could not?” A new filename, lens, camera angle, crop or mockup background can leave the answer unchanged. Group shots by what they communicate. Review them as a contact sheet with captions hidden.

For a sports identity, several angled views of a poster might become a courtside sign seen from the stands, a screen-printing test, an embroidered wristband in motion and a handbill in a player’s bag. Preserve the agreed art direction across subjects. If material is limited, use a useful diagram, a passage of text or a tighter edit. Respect the user’s sourcing requirements.

## 20 — Image placements

Map the visitor’s path through the loader, gallery, thumbnail strip, index, hover and focus previews, project opening, interactive states, related work and next-project link. Include About and Contact imagery where used. Give prominent editorial placements a distinct image by default. A dedicated thumbnail can show an identifiable detail that survives at small sizes.

Record intentional reuse in the [inventory](../templates/asset-inventory.md). A viewer enlarging the selected photo, a product identifier and a controlled comparison can all rely on the same source. Keep responsive exports grouped. Check the actual states, including those missed by a static page scan.

## 21 — Full-bleed imagery

When the layout reserves a square for a photograph, fill that square edge to edge. Apply the same principle to other intended aspect ratios. Put spacing between placements and captions outside the image. Keep intentional margins in the design of the artwork itself.

- Inspect the wrapper, nested padding, borders, shadows, background and image size. Inspect the source separately for baked-in mats or letterboxing.
- Choose a source composed for the slot. For crop-safe photography, fill both dimensions with `object-fit: cover` and tune `object-position` to preserve the subject.
- When cropping would cut off lettering, a face or a complete print, change the frame ratio, use a dedicated responsive source or photograph the complete object in context. Keep deliberate framing for works that require it.
- Check the full grid at phone, tablet and desktop widths, including selected and enlarged states. Preserve the source proportions and inspect all four edges.
