# 可持续发展专题 V3.4

按用户提供的 V3.4 文档，在现有 Next.js 网站中增加 `/responsibility`，页面名为「我们的责任」。不创建第二个可持续页面。原网站商品、五行、东方灵感与 DIY 功能继续使用现有实现。

## 内容与入口

- 主导航统一为：探索饰品、五行系列、探索心意、东方灵感、月序手记、可持续发展、关于月序。桌面与手机共用导航数据。
- 「可持续发展」直接进入 `/responsibility`。七脉轮专题仍可通过「月序手记」的子导航进入。
- 「关于月序」移出六种材料模块，在品牌标识之后、结尾 DIY 邀请之前加入正式可持续简述和「探索我们的可持续理念」按钮。
- 责任页按文档呈现：主视觉、责任宣言、三项设计原则、七个完整章节及结尾三个入口。
- 原六种材料图片及陈列比例、奶油白背景、名称和排版被迁移至材料章节；未核实的产地改为材质特点。
- 主要正文集中于 `lib/responsibility.ts`；选材内容按用户后续反馈融合、精简。

## 新组件与文件

- `components/Responsibility.tsx`、`Responsibility.module.css`：完整专题、章节、原则与导航。
- `components/NaturalMaterials.tsx`、`NaturalMaterials.module.css`：迁移出的六种原材料展示。
- `components/PackagingVisual.tsx`、`PackagingVisual.module.css`：完整包装系统、原 Logo 印记与中文卡片排版。
- `lib/responsibility.ts`：正式中文内容。
- `public/responsibility/hero.webp`、`packaging-system.webp`：新生成的两张主要视觉。
- `app/[[...slug]]/page.tsx`、`components/Store.tsx`：真实路由、元数据、桌面及手机共享导航。
- `components/BrandStory.tsx`、`BrandStory.module.css`：材料迁移与简述入口。
- `tests/responsibility.spec.ts`：导航、章节顺序、三项原则、材料迁移、三组视觉、原 Logo 引用、图片与链接。
- `tests/brand-story.spec.ts`、`tests/home-discovery.spec.ts`、`tests/product-navigation.spec.ts`、`tests/studio-landing.spec.ts`：随新导航命名和页面结构更新现有回归检查。
- `docs/brand-story-review.md`：同步品牌介绍页的最终结构与材料迁移说明。

## 素材与品牌保护

复用原六图：`/story/materials/walnut.webp`、`crystal.webp`、`marble.webp`、`babys-breath.webp`、`strawflower.webp`、`air-plant.webp`。这些图没有重新生成或修改。

复用已确认的 `/logos/horizontal.svg` 和 `/logos/icon.svg`，不修改其图形或文件。包装照片先生成空白纸盒、收纳袋、两张卡片和带纸质缓冲结构的运输盒，再在网页中直接放置原 SVG 和可编辑的中文印刷文字，避免重新生成 Logo、错误汉字或虚构标识。

主图参考现有 `/photos/jewelry.webp` 的粉晶圆珠手链和月牙配件；现有商品照片、耳饰款式及产品数据没有改动。

| 新视觉 | 实际生成源文件 | 页面用途 |
| --- | --- | --- |
| hero.webp | `/workspace/generated_images/exec-4692e2ea-6b9c-4826-adb8-2588598c2cb6.png` | 大幅静物摄影，先图后标题，无段落压图 |
| packaging-system.webp | `/workspace/generated_images/exec-ab817cbb-5513-4688-bf84-5ee2f837eae5.png` | 五种包装组件完整陈列，标识使用原 SVG |

页面只有三组主要视觉：顶部主图、原六种材料、包装系统。其余章节仅用文字、留白、分栏、细线及统一线性图标。

所有来源、认证与再生成分内容沿用文档的审慎、探索性表述；没有虚构证书、认证编号、再生比例、供应商合作或环保绩效。图标是品牌信息分类，不作为第三方认证。

## 检查与发布

已通过 `npm run typecheck`、`npm run lint` 与 `npm run build`；生产构建生成 75 个页面。初版构建后的责任页 HTML 已核对正式文案完整性。

责任页新增 6 项桌面／手机测试全部通过；品牌介绍页、商品导航、首页发现路径和 DIY 介绍页的 18 项现有回归测试全部通过，共覆盖 24 项。另检查 1440、1100、960、768、390、320 像素视口的图片裁切、排版、Logo 印记与导航，没有页面横向溢出。1440／390 像素完整页面截图保存在 `/workspace/artifacts/responsibility-desktop.png` 与 `responsibility-mobile.png`。

`git diff --check` 通过。文件比对确认 `public/logos`、`public/story/materials`、`public/photos`、`lib/data.ts` 与 `lib/catalogue.ts` 均未修改。

预览仅更新原 Vercel 网站：`https://my-website-tawny-chi.vercel.app/responsibility`。Cloudflare 保持此前版本。

两张新视觉均已实际生成，无待补的图片素材。真实供应链记录与认证不属于本次页面开发的已核实资料，页面未将其写成已完成事实。

## 本轮排版与选材调整

- 可持续设计原则的标题、引言及三项图文统一居中。
- 棕金色强调句由桌面 20–21px 调为 16px，手机调为 15px，保留正文和主标题层级。
- 将选材说明与材料展示融合为一个「审慎选材」板块，仅保留「取材自然，珍惜各自的本真。」一个主标题。
- 排列为两段简述、原六种材料陈列、三类精简选材原则；移除重复引言、第二组标题和强调句，统一奶油白背景。
- 六种材料原图、展示大小及名称不变。

本轮已重新通过类型检查、Lint、生产构建及责任页 6 项桌面／手机回归测试。1440、960、768、390、320 像素检查均无横向溢出；居中与强调字号符合调整目标。局部截图保存在 `/workspace/artifacts/responsibility-revision-principles-1440.png`、`responsibility-revision-principles-390.png`、`responsibility-revision-materials-1440.png`、`responsibility-revision-materials-390.png`。
