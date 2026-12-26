# Brand story review

The `/story` page presents the approved Chinese brand copy around “循自然之序，寻内在之衡。” Background illustration and live text share chapter space to avoid a sequence of oversized standalone images.

## Final page structure

1. Compact logo, unchanged slogan and positioning sentence. Positioning remains a single desktop line and wraps naturally on mobile.
2. “以东方意趣，与日常相伴。” over an orchid, walnut and raw-crystal still life. A directional ivory gradient preserves text contrast.
3. “循自然之序” over a continuous silk-paper landscape. Five elements, yin/yang and moon-phase themes share a three-column text area.
4. Natural materials copy overlays a full-width five-band background, with the materials concentrated toward the right and an ivory gradient under the left-aligned text. Materials are wood, crystal, stone, flowers and an air plant. All Chinese and English lettering is removed from the image. Ceramics and metal were removed from this graphic as requested. The graphic does not imply every product component is unprocessed natural material.
5. “寻内在之衡” and the approved crystal-origin, historical-name and five-elements copy. Interpretations are expressed as the brand's cultural beliefs and personal meanings, without promises of medical treatment or verified energy effects.
6. Chakra copy acknowledges its South Asian religious/yogic origin. Seven colored circles remain fully visible and a dedicated “探索七脉轮” button links to `/chakras`.
7. Concise DIY invitation linking to `/studio`. No repeated DIY materials photograph and no product showcase.
8. Four compact illustrated logo interpretations: moon, circle, axis and individual light. Four columns on desktop; two by two on mobile.
9. Closing invitation linking to `/shop` and `/wuxing`.

All narrative copy is live HTML. Material imagery is a decorative, text-free background. Image backgrounds are decorative, and informational logo images have alt text. There are no fixed-height text boxes that truncate the approved copy.

## Artwork

Original generated artwork remains outside the repository in `/workspace/generated_images/`. Public assets are resized/encoded WebP. Creative preparation uses the image generation tool; Sharp is used only for technical size/format optimization.

| Published file in `public/story/` | Source PNG |
| --- | --- |
| intro-orchid.webp | exec-65ef4659-c386-4bc2-96ee-9ece624eb977.png |
| nature-scroll.webp | exec-d3fac5f5-253f-4c56-ab5a-64e2feeee90a.png |
| materials-background.webp | exec-37a0ac7d-dfd3-4116-9932-fb69279eed1e.png |
| chakra-colours.webp | exec-d9ba2579-b191-4d71-b70f-fb5cf1afff4e.png |
| painted-moon.webp | exec-5e8137e5-3eff-494d-85f0-d6a89d240b03.png |
| painted-circle.webp | exec-1712480b-166b-448f-80cd-506a96f3f382.png |
| painted-window.webp | exec-b749c22a-54a7-445d-ab1b-2b45f148cb7e.png |
| painted-lantern.webp | exec-f4b27aae-3e47-42f4-bb8b-eda8582edcbc.png |

The first still-life and the materials graphic are web asset variants prepared from the approved visual direction. References inform paper texture, linework, palette and composition; third-party logos, ads, captions and seals are not used. The standalone crystal-cup/crystal-specimen illustration was rejected and is not included. Artwork is not documentary evidence of a named historic site, artifact, supplier or heritage certification.

## Validation and publishing

Production Next.js build, lint and type checking; desktop and mobile brand-story browser checks cover responsive overflow, image loading, desktop positioning line, chapter order, shop/DIY navigation, chakra navigation and runtime errors. Responsive widths: 320, 390, 1100, 1440 and 1920 px.

Review screenshots: `/workspace/artifacts/brand-story-desktop.png` and `/workspace/artifacts/brand-story-mobile.png`.

Publish this change to the original Vercel review website only. Cloudflare stays on the last approved DIY release until the user asks to synchronize it.
