# Retired planter workspace

This feature was withdrawn at the user’s request. Current Studio is limited to clock and decorative-piece entry points. Planter customization, comparison screens and public atlas assets were removed. The implementation below is a historical record, not current functionality.

# Photographic planter workspace

The approved photographic direction is implemented as a two-dimensional compositing editor at `/studio` (also `/studio/garden`). Generated photographic-style assets are not real product photographs or scans. Original generated atlases remain in the workspace; published WebP files only change encoding. Six pots, nine point colors, cluster color variants, nine gravel textures and ten named botanical choices are presented. Cluster variants beyond the three atlas originals use CSS tinting; these are visual color options, not certified mineral identities.

A size selection filters compatible vessels. Items can be added individually (up to 30), selected on the stage or using a dropdown, dragged with pointer/touch, nudged, resized in three tiers, rotated upright within 25 degrees, removed, undone/redone, locally saved and exported as a JSON material manifest. History is capped at 60 states. Saves are namespaced and validated before reading; nothing is sent to a server. Natural variations and air-plant care are stated in the UI. Current viewing is a front-facing composition, not a full 360-degree reconstruction. No new checkout or ordering system is connected.

The five garden product detail pages expose a `重新搭配这一款` dialog. The same asset library recreates each template's palette; this is a composited template and does not retouch pixels in the original catalogue photograph. Layout positions, shapes and size tiers stay fixed. A selected crystal can change color, a plant can change botanical choice, and gravel can change color. Fixed saves use separate per-product keys and canonical positions when restored. Old cart configuration parsing and its renderer remain available for existing saved carts.

Material packages are the intended fulfillment for free arrangements; fixed templates describe completed arrangements. Exported manifests identify the fulfillment mode. This is a presentation site, so there are no real inventory, payment or shipping integrations.

Validation: lint, static production build, browser tests on desktop Chromium and mobile Chromium, including actual touch dragging, restoration after reload, manifests, undo/redo, size filtering, fixed template isolation and existing store regressions. The obsolete six-step UI test was replaced by tests for the approved direct-workspace flow; legacy config validation tests remain.
