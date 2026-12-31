# 釉华系列：远景意境首图与原产品图

仅为釉华的墨褐、青蓝、琥珀棕、酒红四款增加场景首图。用户提供的参考用于摆位、材质、光影与意境；输出图片不包含文字、Logo、水印或印章。根据用户追加反馈，采用拉远视角，增加桌面、墙面、枝影与留白，原产品近景保留供查看细节。

## 实际素材

四张场景图均使用 imagegen，以对应原产品照片及首轮场景为参考编辑，最终输出为 1254 × 1254 像素。只进行 WebP 编码以供网页加载，没有程序化改动画面构图。

| 釉色 | 网页素材 | 最终生成源文件 |
| --- | --- | --- |
| 墨褐 | `/v3/gardens/scenes/youhua-charcoal.webp` | `/workspace/generated_images/exec-11bc08df-ca5c-4b79-bcfe-51c9e94ab962.png` |
| 青蓝 | `/v3/gardens/scenes/youhua-blue.webp` | `/workspace/generated_images/exec-5859a0c1-321a-463f-9fa9-1c330e71c8b0.png` |
| 琥珀棕 | `/v3/gardens/scenes/youhua-amber.webp` | `/workspace/generated_images/exec-b969570a-7033-4d17-b608-bccd038ebb61.png` |
| 酒红 | `/v3/gardens/scenes/youhua-burgundy.webp` | `/workspace/generated_images/exec-50741a43-0d87-4f46-b183-c918d8229e35.png` |

原 `/v3/gardens/youhua-{釉色}.webp` 四张近景不修改，继续保存在商品的 `image` 字段中。新增的 `sceneImage` 只分配给釉华四款，不更改五行、玉岚、首饰及其他商品的素材、价格或文字。

## 页面与交互

- `SceneProductGallery.tsx` 及其 CSS Module：默认显示场景；桌面悬停或键盘聚焦图片时显示原产品，移开后恢复场景。
- 触屏通过「查看产品／查看意境」按钮切换，按钮属于网页界面，不是图片里的文字。
- 场景图片加载失败时使用原产品图；进入其他款式后重新加载其场景。
- `ProductGallery.tsx` 仅在存在 `sceneImage` 时使用新组件，原有佩戴图组件及样式不变。
- 釉华在系列页、商店列表、详情页、关联商品及首页系列缩略图中共用该展示方式。购物袋仍使用原产品图。
- 根据用户后续指定，首页「一方自然，安放身边。」栏目插图采用酒红款远景意境图，保留原 `/shop?category=natural` 跳转。

## 验证范围

新增 `tests/youhua-scenes.spec.ts`，检查四款映射、图片加载、悬停及离开、键盘聚焦、触屏来回切换、商品跳转、商店分类、首页系列入口及场景失败回退。`garden-collections.spec.ts` 的原近景断言改为明确定位原产品层，继续验证全部十一款盆景与链接；首饰双图回归沿用 `jewelry.spec.ts`。

最终验证：类型检查、Lint、生产构建通过；原盆景与首饰的 12 项桌面／手机回归检查通过，新增釉华的 4 项检查复测通过。失败回退同时覆盖了服务端图片在页面交互代码就绪前就加载失败的情况。已查看四款生成图和桌面／手机卡片，确认无图片文字、构图为拉远场景，原图及其文件未修改。新 WebP 四张合计约 832KB。只更新原 Vercel 网站。
