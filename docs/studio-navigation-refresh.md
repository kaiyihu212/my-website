# Studio layout, product navigation and crystal clock

The product menu is named 探索饰品. Its first level contains 全部商品, 水晶首饰, DIY Studio and 水晶摆件. Clicking 水晶摆件 opens the full decorative-object collection (`/shop?category=decor`); the separate arrow toggles the subcategory links 晶石盆栽 (`/gardens`), 水晶球 (`/shop?category=sphere`) and 水晶家居摆件 (`/shop?category=home-decor`). Desktop also supports hover. Keyboard users can activate the link normally, toggle the branch with Enter, and close it with Escape, returning focus to the toggle. The control exposes its expanded state and the associated group. Mobile closes the navigation after following a link.

Home decor contains clocks, lunar magnetic decor, the crystal cluster, then jewelry trays, in that order for the default featured sort. The old `category=creative` route remains an alias with the same ordering. Price sorting can override the curated sequence. Other category links and product identifiers remain supported, including the individually purchasable sphere stand.

Studio uses its own scoped layout and typography: 22px product titles, wider spacing, three columns on desktop, two on tablet, one on mobile. The existing clock/decor scope and product-detail destinations are preserved; this change does not add or imply a working custom-design editor.

The wooden clock retains its end-grain dial and gold hands, with all twelve pebble/shell hour markers replaced by pale natural-looking crystal specimens. The image was edited using imagegen with the original product image as reference. Source: `/workspace/generated_images/exec-47f85666-916d-4cd3-a396-81f42c6e96d2.png`; the WebP at `/v3/products/clock-wood.webp` is shared by the homepage, shop, Studio and product detail. Product copy and detail fields now describe crystal hour markers. No physical material authentication or production claim is added.

Earlier validation: lint, normal production build and static export build passed. The related jewelry, store and Studio checks passed (19 passing, one intentional desktop skip for mobile navigation); all four new desktop/mobile navigation and homeware-order tests passed on rerun after correcting a test-only exact-label selector. Desktop, tablet and mobile Studio screenshots and both menu layouts were inspected at `/workspace/artifacts/studio-navigation/`. The header, listing and product links remain functional, and no planter DIY has been restored.


## Full decorative-object collection

The new parent destination shows all 23 decorative products: 11 planters, two clocks, lunar decor, the crystal cluster, six spheres and two jewelry trays. The default featured order keeps planters and homeware before spheres, with jewelry trays last. Refreshing and searching retain this curation; explicit price sorting remains available. Existing natural-crystal and homeware category orders are unchanged, and the old ornament-only filter remains supported under the clearer label 晶簇与首饰盘.

The change updates ProductMenu, its scoped styles, the Store category definition and the catalogue ordering helper. It does not alter product records, prices, photographs or original Logo assets. Desktop/mobile navigation tests cover the clickable parent, the independent disclosure, hover, keyboard operation, category switching and the complete 23-product sequence.

Latest validation: typecheck, lint and the production build passed. All 12 desktop/mobile product-navigation and homepage-discovery tests passed. Browser checks confirmed direct parent-link navigation, mobile menu dismissal, the exact 23-product order and no horizontal overflow at 1440, 1100, 960, 768, 390 and 320 pixels. The desktop/mobile menu screenshots are stored at `/workspace/artifacts/product-menu-full-decor-desktop.png` and `product-menu-full-decor-mobile.png`. Public images, original Logo files, product records and prices are unchanged. Only the original Vercel website is updated.
