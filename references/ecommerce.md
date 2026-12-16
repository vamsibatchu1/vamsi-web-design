# E-commerce direction

The visitor needs to discover something desirable, understand what they will receive, compare options, and buy with confidence. Make the brand unmistakable and the transaction predictable.

## 07 — E-commerce websites should feel commercially substantial

When building an original e-commerce concept, establish a believable collection before designing the storefront.

### Homepage content

Consider including:

1. Campaign opening
2. Brand introduction
3. Category entrances
4. New arrivals
5. Featured products
6. Curated selections
7. Seasonal campaign
8. Material or craftsmanship story
9. Accessories
10. Brand history
11. Recognition or editorial selections
12. Closing shopping experience

### Catalog requirements

- Create enough products to make browsing meaningful.
- Develop distinct product identities.
- Build coherent collections and categories.
- Provide meaningful descriptions, colors, sizes, prices, and material details.
- Include contextual styling recommendations.
- Support related-product discovery.
- Include working search, sorting, filtering, and cart functionality where appropriate.
- Avoid creating artificial catalog depth through trivial product duplication.

## Define the collection

Use the actual inventory and commerce platform when provided. For a substantial fictional launch, use 20–30 distinct products as a [starting benchmark](content-depth.md). Respect a smaller collection, a single-product brief or a specified count. Define a shared design rule and one meaningful point of difference per product. A new color need not be a new product.

Create a source of truth with stable product and variant IDs, slugs, names, descriptions, price in minor currency units, currency, available combinations, stock state, dimensions, construction, care, gallery assets, alt text and related items. Use it across cards, search, product pages, lookbook links, saved items and bag. Keep policies and taxes separate. Do not imply scarcity to create urgency.

Prepare a visual identity sheet for each object. Record silhouette, marks, material finish, distinctive details, color, estimated scale, and verified views. Carry the same mark across campaign, label, packaging, and product imagery. Use [imagery and writing](assets-and-copy.md).

## Design the routes and narrative

For a full store, build a substantial home, collection, product detail routes, campaign or lookbook, About, customer care, wishlist, bag, and checkout. Useful drawers may handle saved items and the bag. Preserve deep links and browser history. For a requested one-page store, keep the narrative on one page, use anchors and accessible panels, and support opening a specific product by URL.

### Homepage

Choose roughly eight to twelve purposeful moments for a substantial launch. Combine, rearrange or replace these based on content.

Open with the mark, a recognizable subject and an obvious shopping path. Check header contrast on every campaign. Show comparable names, prices, availability and accessible favorites. Vary scale for a featured object or material study. Explain the selection and offer a route to the full story. Address care, fit, delivery and returns near the decision. Use verified recognition or explain the studio's picks. Close with a useful way to continue shopping.

### Collection

Make the differences legible at a glance. Use consistent product scale and approved crops. Show a contextual image on hover only as an enhancement. A touch user must reach every view. Balance one editorial interruption with easy comparison. Offer sorting, search and relevant filters in proportion to catalog size. Reflect meaningful query state in the URL. Show result counts, removable filters and an escape from zero results. Do not build a complex filtering sidebar for four nearly identical options.

### Product pages

Give every product a deep link and a considered composition. Test a sticky information column beside scrolling imagery or a focused gallery followed by material studies. Keep price, choices, and the purchase path easy to find.

- Include meaningful gallery views, keyboard and touch controls, accessible zoom when resolution permits, and truthful alt text.
- Show selected color, fit, dimensions, materials, care, delivery and return terms. Link the correct sizing guide. A sneaker size convention must be explicit. A watch's case width and wrist circumference measure different things.
- Resolve selection to an available SKU. Reflect the correct photo, price and state. Explain unavailable combinations. Prompt for required choices before adding to bag.
- Include an editorial detail and considered recommendations that exclude the current item. Keep an individual's place when returning to the collection.

### About and lookbook

Follow the [About](about-pages.md) and [lookbook](lookbooks.md) guides. Give the story a distinct typographic grid. Use the name, a specific decision, studio photograph, development sketch and product detail to connect the team and the object. Avoid fictional provenance for a real client. End with a route back to products. The campaign can use a different pace, larger images and brief captions. Each hotspot has a keyboard-operable counterpart and a clear destination.

## State and transaction contract

- Save favorites by stable ID. Support removing, moving to bag with valid options, empty states and persistence where requested. Handle unavailable storage gracefully.
- Key bag lines by variant and customization. Combine identical lines. Keep distinct sizes separate. Prevent invalid quantities and duplicate submissions. Support removal and returning to shopping. Recalculate subtotal on every change and format using the project currency.
- For production, validate price, stock, discounts, tax and shipping server-side. Use the existing commerce provider, hosted payment fields and server-side payment verification. Keep secrets on the server. Handle cancellation, retries and duplicate callbacks. Never store payment data in browser storage.
- For a prototype without a provider, show an explicit demo review before confirmation, accept no payment credentials, and say that no order was placed. Keep real customer data out of demos.

## Acceptance walk

Follow the editorial closing link to the collection and open a product. For an explicitly shoppable campaign, check that each product link opens the exact item. Try an unavailable option and a valid one. Add two different variants, increase one quantity, check arithmetic, refresh, and remove one. If the store includes a wishlist, save another and open it from there. Navigate back to filtered results. Test an empty bag and no search results. Finish the demo or provider sandbox path, then verify cancellation and retry. Never trigger a real payment during testing.
