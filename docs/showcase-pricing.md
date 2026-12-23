# Selling-style showcase pricing and Yulan vessel refresh

The user requested more translucent, lustrous Yulan vessels using two supplied references, and suggested prices so the presentation site looks like an operating shop. The change applies prices to all 27 previously unpriced new designs, including the eleven planters, thirteen bracelets and three clock/decor pieces. The existing thirteen priced products retain their prices and full product records.

These are CNY positioning recommendations based on visual complexity, collection hierarchy and the site's existing price levels. They are not market research, supplier quotes, material authentication, actual production cost or a margin forecast. Real sales pricing should be checked against procurement, assembly, damage/packaging, delivery and service costs before commercial operation.

| Planter | CNY |
| --- | ---: |
| 木 · 青屿 | 688 |
| 火 · 暖曦 | 728 |
| 土 · 沉境 | 668 |
| 金 · 霁光 | 628 |
| 水 · 汐澜 | 758 |
| 玉岚 · 大号 | 998 |
| 玉岚 · 小号 | 498 |
| 釉华 · 墨褐 | 498 |
| 釉华 · 青蓝 | 458 |
| 釉华 · 琥珀棕 | 428 |
| 釉华 · 酒红 | 398 |

Other display prices: bracelets 298–498; stone clock 688; wooden clock 628; moon decor 598. Exact per-SKU values are maintained centrally in `lib/showcase-prices.ts`.

New designs have `status: showcase` with numeric prices, maximum twelve per cart line as a UI cap (not a stock claim), and valid variant names. The catalogue displays normal prices and add-to-bag controls. Quantities, reload persistence, sorting and subtotals use the same product lookup as existing products; no user-supplied price is trusted. Shipping is additional, with no invented quote. There is no real inventory, order creation or payment connection. Checkout has one explicit display-only note and a disabled payment action. No addresses, payment details, fake orders or reviews are collected or fabricated.

The updated Yulan source is `/workspace/generated_images/exec-8585e17c-9c27-4fb4-8810-8cd5aefa6e56.png`, generated with the approved original composition and both new bowl references. Only WebP encoding and existing SVG framing are applied after generation. The visual finish is translucent warm ivory, not an assertion of gemstone/jade composition. Numeric physical dimensions remain omitted.

Validation: `npm run lint`, `npm run build`, and `npm run build:static` passed. The complete static Playwright suite passed with 75 tests and one intentional desktop skip for mobile-menu interaction. This includes both desktop and mobile catalogue pricing, quantity changes, reload persistence, mixed-cart totals, checkout boundaries, preserved original product records and continued exclusion of planters from Studio. Manual desktop product and mobile bag screenshots were also inspected; artifacts are outside the repository at `/workspace/artifacts/priced-showcase/`.
