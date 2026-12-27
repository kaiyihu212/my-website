# Brand story review

The `/story` page presents the approved Chinese brand copy around “循自然之序，寻内在之衡。” Background illustration and live text share chapter space to avoid a sequence of oversized standalone images.

## Final page structure

1. Compact logo, unchanged slogan and positioning sentence. Positioning remains a single desktop line and wraps naturally on mobile.
2. “以东方意趣，与日常相伴。” over an orchid, walnut and raw-crystal still life. A directional ivory gradient preserves text contrast.
3. “循自然之序” over a continuous silk-paper landscape. Five elements, yin/yang and moon-phase themes share a three-column text area.
4. Natural-materials explanation is above a gallery of six individual transparent cutouts: 黑胡桃木、天然晶石、大理石、满天星花束、麦秆菊花束、空气凤梨. Each object has its material name below, then a smaller origin line (产自北美 / 巴西 / 意大利 / 云南昆明 / 云南昆明 / 中美洲). The flower materials are separate small bouquets. The lower gallery is compact: at most 960px wide, 120px image areas on desktop and 94–104px on phones, with smaller names/origins and tighter vertical spacing. A visible “产区为选材方向” note keeps the proposed regions clearly contextualized as showcase sourcing directions, not verified supply-chain provenance. Desktop uses six columns, tablets three, and narrow phones two. The former striped material image and its overlaid labels are no longer displayed.
5. The “五行与晶石” chapter explains personal balance, then explicitly connects natural crystal color/texture to the brand's five-elements design inspiration, the idea of mutual relation and harmony, and personal intentions. The short natural-origin and historical-name reference is retained without suggesting that geological formation establishes five-elements associations. Spacing separates the smaller crystal subsection, without a horizontal divider. “探索五行” links to `/wuxing`; “探索心意” links to the existing `/intentions` experience. Interpretations are expressed as the brand's cultural beliefs and personal meanings, without promises of medical treatment or verified energy effects.
6. A compact secondary chakra card uses a minimal warm-taupe line drawing of a meditating figure, without facial rendering, shaded fabric or detailed folds, with all seven markers visible along the body centerline. One short two-sentence paragraph acknowledges the South Asian religious/yogic origin and the pursuit of balance without repeating the five-elements introduction. The repeated closing sentence is removed. A dedicated “探索七脉轮” button still links to `/chakras`. The card is shorter than the primary five-elements chapter on desktop and mobile; the illustration sits beside the copy on desktop and beside the heading on phones.
7. Four compact illustrated logo interpretations: moon, circle, axis and individual light. Four columns on desktop; two by two on mobile. The first two images are now full-scene antique-style Chinese garden paintings, with visible fine ink lines and aged silk/mineral-wash texture rather than a photographed timber interior. The moon scene retains crescent, pine and distant hills. The moon gate is a walk-through opening in a tiled garden wall: an open threshold and continuous stone path lead into a bamboo courtyard. The third and fourth artwork files are unchanged.
8. One final closing section combines the brand invitation with DIY, after the logo interpretations. Desktop uses two columns: “让心意，有一处日常的安放。” and the `/shop` + `/wuxing` links on the left; a compact “DIY · 自由定制” card and `/studio` link on the right. Tablets and phones stack the invitation above DIY. The approved DIY copy is retained; its heading becomes an h3 under the final h2. Short heading phrases keep 细节 and 安放 together, without constraining body wrapping. There is no separate earlier DIY block, repeated materials photograph or product showcase.

Small chapter labels describe each section directly: 月序 · 品牌理念、设计灵感、材质甄选、五行与晶石、脉轮探索、品牌标识、继续探索、DIY · 自由定制. The larger expressive headings and body copy retain their approved wording.

All narrative copy, material names and origin lines are live HTML. Material cutouts have descriptive alt text and use a labelled semantic list. The proposed-origin note remains visible. Image backgrounds are decorative, and informational logo images have alt text. There are no fixed-height text boxes that truncate the approved copy.

Page sections now share one horizontal gutter: 6vw with a maximum 1200px content area. Small labels, large headings and body paragraphs in the long-form chapters start on the same left edge. Nature, materials and balance prose uses the full available content width, including the crystal subsection; the former 850px and 900px text caps are removed. Short-phrase nowrap wrappers and manually inserted line breaks in those chapter headings are removed. Body text uses normal browser wrapping, without pretty/balanced line redistribution. The illustrated introductory still life retains a narrower text overlay to protect its image composition, and distinct cards or columns retain their internal layout. DIY, symbol illustrations, chakra card edges, hero and closing now use the shared outer gutter as well.

## Artwork

Original generated artwork remains outside the repository in `/workspace/generated_images/`. Public assets are resized/encoded WebP. Creative preparation uses the image generation tool; Sharp is used only for technical size/format optimization.

| Published file in `public/story/` | Source PNG |
| --- | --- |
| intro-orchid.webp | exec-65ef4659-c386-4bc2-96ee-9ece624eb977.png |
| nature-scroll.webp | exec-d3fac5f5-253f-4c56-ab5a-64e2feeee90a.png |
| materials/walnut.webp | exec-594c4fbc-f69f-4635-85ab-4e9278c6ad4a.png |
| materials/crystal.webp | exec-113e7c91-9ca8-4d25-a7b8-d679f0d7218c.png |
| materials/marble.webp | exec-e1c5da6c-6bad-474c-91ff-2603498f1312.png |
| materials/babys-breath.webp | exec-8c572136-335e-4ec9-a5a7-2ce8e650e589.png |
| materials/strawflower.webp | exec-8d851d95-5f26-430a-ba72-798f34764ab3.png |
| materials/air-plant.webp | exec-82a42c0b-8729-4704-8393-d62b52d188d3.png |
| chakra-meditation-line.webp | exec-c32d4314-0c88-415c-9b90-68d56e97e27f.png |
| painted-moon-garden.webp | exec-83b3050b-4e26-4411-b997-84de17349014.png |
| painted-circle-garden.webp | exec-0b6eda60-52b5-498b-9bc9-d75d76f8bf2b.png |
| painted-window.webp | exec-b749c22a-54a7-445d-ab1b-2b45f148cb7e.png |
| painted-lantern.webp | exec-f4b27aae-3e47-42f4-bb8b-eda8582edcbc.png |

The first still-life and the materials graphic are web asset variants prepared from the approved visual direction. References inform paper texture, linework, palette and composition; third-party logos, ads, captions and seals are not used. The standalone crystal-cup/crystal-specimen illustration was rejected and is not included. Artwork is not documentary evidence of a named historic site, artifact, supplier or heritage certification.

## Sourcing research limits

AHEC walnut information, GIA quartz information, Kew Tillandsia search, and searches for Kunming flowers and Carrara/Bardiglio marble were attempted. All external requests were blocked by the runtime proxy with HTTP 403, so no external page was verified in this change. The chosen broad regions are proposed design/sourcing directions based on general material knowledge, not validated origin certificates, supplier commitments or comparative quality rankings. The page does not claim a named mine, quarry, grower, plantation or certified source.

## Validation and publishing

Production Next.js build, lint and type checking; desktop and mobile brand-story browser checks cover responsive overflow, image loading, desktop positioning line, chapter order, shop/DIY navigation, chakra navigation and runtime errors. Responsive widths: 320, 390, 1100, 1440 and 1920 px.

Review screenshots: `/workspace/artifacts/brand-story-desktop.png` and `/workspace/artifacts/brand-story-mobile.png`.

Publish this change to the original Vercel review website only. Cloudflare stays on the last approved DIY release until the user asks to synchronize it.
