# Approved planter collections

The user approved publishing three finished-product collections: the five existing Five Elements names with replacement fluted pedestal bowls, Yulan in large/small sizes, and Youhua in four petal tea-bowl glazes. Eleven planters total; six additional SKUs bring the catalogue from 34 to 40. Planter DIY and rematching remain withdrawn. Studio stays limited to clock/decor entry points.

## Assets

All assets are approved generated product visualizations, not manufactured-product photography. Original generated PNGs remain in `/workspace/generated_images`; public WebP files only change encoding. Existing Five Elements IDs, names and image URLs remain stable so homepage tiles, element pages and existing links pick up the new bowls.

| SKU | Source PNG | Published image |
| --- | --- | --- |
| garden-1 | fluted-green.png | /v3/products/garden-01.webp |
| garden-2 | fluted-amber.png | /v3/products/garden-02.webp |
| garden-3 | fluted-smoky.png | /v3/products/garden-03.webp |
| garden-4 | fluted-white.png | /v3/products/garden-04.webp |
| garden-5 | fluted-blue.png | /v3/products/garden-05.webp |
| garden-yulan-large, garden-yulan-small | exec-c105b8ce-8b65-4df6-a517-ca4d7cf4253d.png | /v3/gardens/yulan-pair.webp |
| garden-youhua-charcoal | third-series-charcoal.png | /v3/gardens/youhua-charcoal.webp |
| garden-youhua-blue | exec-814c4a90-870e-4b9a-917a-78e15a4e9f4c.png | /v3/gardens/youhua-blue.webp |
| garden-youhua-amber | exec-f953bb26-8b9d-4312-b482-a0767421e33b.png | /v3/gardens/youhua-amber.webp |
| garden-youhua-burgundy | exec-4882c134-f4f5-401c-a5be-487fa026b127.png | /v3/gardens/youhua-burgundy.webp |

Yulan retains the approved original paired picture. ProductPhoto uses explicit SVG viewBox framing for each product (large 0,0,1000,1024; small 1012,280,524,650); it does not synthesize or alter image pixels. Both crops are within the original 1536x1024 bounds and fill the gallery without image-border padding.

## Catalogue

`/gardens` groups the eleven products by collection, linked from shop navigation, garden-category controls, homepage and product details. The original Five Elements names and theme associations remain. Yulan and Youhua are independent design collections and are not implicitly assigned to a Five Elements category by a material-name fallback. Existing generic recommendations may surface them through aesthetic/intention tags. Yulan details link the two size SKUs.

Initial launch had no prices. The user subsequently authorized suggested presentation pricing for a selling-style showcase; current prices and status are recorded in `docs/showcase-pricing.md`. No numeric physical dimensions, verified stock, real payment or order integration are invented. Front-facing copy uses approved collection names, vessel forms, palette and botanicals; no pending-sample placeholders are introduced. Care distinguishes dry flowers and separately watered air plants.

## Verification

Lint, normal production build and static export passed. The broad browser run passed 69 checks and skipped the desktop-only mobile-navigation case; its two collection-navigation assertions initially omitted the static export's optional trailing slash. After correcting that expectation and making the final small-photo framing adjustment, all six collection checks passed on desktop and mobile. They cover original Five Elements names and links, eleven detail pages and image assets, collection navigation, size links, SVG crop bounds, no overflow, no pending-material copy, and no planter rematching. Existing store, cart, jewelry, theme and Studio-scope checks passed in the broad run.

Yulan material refresh: source `exec-8585e17c-9c27-4fb4-8810-8cd5aefa6e56.png` replaces the paired image with the approved more translucent, lustrous ivory bowls, retaining the composition and crop geometry. The material appearance does not assert that the vessel is natural jade.
