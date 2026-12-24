# 月序 LUNAMOON · V3

循自然之序，寻内在之衡。

基于原 `kaiyihu212/my-website` 项目迭代，技术栈保持 Next.js App Router、React、TypeScript、Tailwind CSS 和 Lucide Icons。品牌三大支柱为东方文化内核、现代饰品设计、个性化数字体验。当前为商业概念展示，不接真实支付、订单、物流、库存或邮件服务。

## 运行与检查

推荐 Node.js 22 / 24。

```sh
npm ci
npm run dev
# 本机访问 http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run start
```

```sh
# 已安装 Chromium 的当前云环境
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test
# 其他环境先安装浏览器
npx playwright install chromium
npm test
```

## 预览站与正式站

原来的 Vercel 网站继续用作设计审阅：https://my-website-tawny-chi.vercel.app/studio 。该项目连接本仓库 `main`，推送 main 会触发 Vercel 部署。后续调整先更新这里，供用户直接查看和确认。

Cloudflare 网站保持已确认版本。当前 Pages 项目未连接 Git 自动发布，必须单独手动上传；在用户确认全部调整完成前，不执行 Cloudflare 发布。更新 Vercel 不会自动更新 Cloudflare。

## Cloudflare Pages

Cloudflare 正式地址：[lunamoon-crystal.pages.dev](https://lunamoon-crystal.pages.dev/)。构建命令为 `npm run build:pages`，输出目录 `.next-static`，Node.js 24。当前通过设备码授权后直接上传发布，尚未连接 GitHub 自动构建；后续修改需再次发布。项目状态和可选自动部署步骤见 [Cloudflare 部署说明](deploy/CLOUDFLARE.zh-CN.md)。

## 静态部署

```sh
npm run build:static
npm run preview:static
# 本机验证 http://127.0.0.1:3100
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:static
```

上传 `.next-static/` 目录的全部内容到网站根目录，无需 Node.js 服务。保留 `_next/`、每条页面目录和 `.txt` 导航载荷。不要把所有请求重写到首页。使用 HTTP/HTTPS 访问，不能直接双击 HTML 验证交互。常规生产构建和静态构建使用不同输出目录，切换后应重启对应预览进程。

国内服务器步骤和 Nginx 示例见 [部署说明](deploy/README.zh-CN.md)。当前包含 40 款，其中 27 款新作采用用户授权的展示售价。中国大陆服务器的域名通常需完成 ICP 备案，实际线路和可达性需部署后验证。网站运行资源全部同源，不需要境外图片或字体接口。

## 页面

主导航：探索商品、五行系列、七脉轮探索、东方灵感、月序手记、关于月序。

- 保留 `/shop`、原有保留商品的 13 个 `/product/{id}`、`/bag`、`/checkout`、`/faq`、`/bazi`、`/chakras`、`/intentions`、`/journal` 及原 5 篇文章、`/story`。
- 新增 `/wuxing` 和 `/wuxing/{mu,huo,tu,jin,shui}`。
- 新增 `/inspiration`、`/inspiration/yinyang`、`/inspiration/moon`。
- 新增 `/studio`，以及 21 个新增概念产品详情。
- 八字入口位于首页东方灵感板块及东方灵感目录，七脉轮可从顶部导航直接进入；旧链接继续可用。

## 商品与素材

按已确认款式上线三个盆景系列，共11款：五行5款保留原名与原链接，替换为奶白竖纹高脚盆图片；玉岚分大号、小号；釉华分墨褐、青蓝、琥珀棕、酒红四款。新增 `/gardens` 系列页，首页、商店及详情均可进入。素材对应与取景说明见 [盆景系列发布记录](docs/planter-collections.md)。盆景均为成品展示，不恢复 DIY 或重新搭配。

2026-12-14 按用户确认下架旧版 6 款手链；`lib/data.ts` 将其留作 `retiredBracelets` 回退存档，不再进入商店、推荐、详情路由或购物袋。其余 13 款原商品全部字段、图片与人民币价格保留，回归测试与 `docs/v3/legacy-inventory.json` 逐项比较。两个原有耳饰及项链没有重新设计或替换图片。

`lib/concept-products.ts` 新增 13 款手链、5 款五行晶石微景观、石纹时钟、木纹时钟和月相装饰，共 21 款。连同玉岚2款、釉华4款共27款新作，现按用户要求采用 `lib/showcase-prices.ts` 中的展示售价，内部标记 `status: showcase`；保留库存未经实盘核对的内部状态，不显示虚假库存、销量或成交记录。商品列表和详情显示人民币价格，可选规格、加入购物袋并计算金额。价格是根据品牌定位与组合复杂度拟定的展示建议，不是供应商报价；真实支付、订单与物流仍未接入，结算页保留一处明确说明。未提供的尺寸、重量与金属参数继续省略。

原始手链和微景观图按用户编号对应 SKU，经 sharp 仅编码为 WebP，映射见 `docs/v3/assets.json`。2026-12-14 按确认参考重新生成 6 款细小直切扁珠商品与佩戴图；疏影改成透明白水晶中小圆珠、一颗蜜蜡和金色花托/隔珠，取消沉香，并关联金行主主题、土行副主题。新图片与单元格映射见 `docs/v3/bracelet-refinement.json`；实际珠径仍待打样，不将参考图的 4mm 作为已确认规格。原有产品素材均保留。静坐与霁白佩戴场景是根据参考方向生成的影像，不是实物摄影。时钟和月相装饰因提供的是对话参考截图，网页使用单独生成的方案示意，不将其当作已验证实物或原图精确复刻；若后续提供可下载原文件，应替换对应独立素材。13 款新手链均有对应生成的佩戴参考图，按各自产品图中的圆珠/扁珠、主色与配件进行关联，并变化服装与场景；实际商品外观仍须实物拍摄确认。

独立商品照片使用 `object-fit: cover` 铺满展示区域，去除纵横比例不同时露出的底色边；拼图仍按原单元格取景，保留佩戴切换。阶段占位文案从商品卡片、详情、护理和 DIY 页面清理；原始图片及内部产品状态不变。

Logo 依据确认参考整理为 SVG，包含月牙、圆环、中轴、星芒、中心菱形和端点；中文月序优先、英文辅助。`scripts/prepare-logos.mjs` 生成主标、横标、图标、深浅背景版本与 favicon。中文字形使用系统宋体回退，不依赖境外字体下载。

## 推荐与购物逻辑

`lib/catalogue.ts` 管理五行设计主题和标签匹配。心意权重为 2，审美偏好权重为 1；同时匹配优先，若只匹配一个条件，逐项说明为相近选择。五行、颜色与矿物关联为品牌设计诠释，不是科学疗效或命理喜用判断。

原八字历法实现、北京时间换算、夏令时边界、立春/节气与午夜换日规则保持不变。出生信息不上传、不保存。七脉轮独立为其文化专题，不与五行固定一一对应。

`lib/cart.ts` 按指定的六个原球类 SKU 统计数量。满两颗自动附送原有支架 SKU 一只，每份清单最多一只。赠品派生计算，不写进付费清单；单买的支架完整保留，不再用赠品抵扣付费支架。购物袋显示赠品原价、赠礼优惠及应付金额。微景观、DIY 与其他摆件均不参加。

## DIY Studio

`/studio` 为产品选款与定制介绍页，展示年轮、石间、月映三款，每款均有详情和开始 DIY 入口。工作台分别位于 `/studio/clock`、`/studio/stone`、`/studio/moon`，支持当前已确认的材质、晶石与指针等选项，实时预览、保存、下载和加入购物袋。完整配置保留在购物袋内，真实支付仍未接入。

`/studio/garden`、`/studio/styles` 旧入口展示同一介绍页，旧 `/studio?design=…` 链接可恢复对应配置。盆景只作为成品展示，不恢复 DIY 或重新搭配。`lib/studio.ts` 与 `GardenPreview` 仅用于读取旧购物袋配置。详见 [Studio 入口页](docs/studio-landing.md)。

## Git 与交付

V3 基于稳定版本 `0e32934`，开发分支为 `feat/lunamoon-v3`；稳定分支 `backup/pre-v3-20261213` 及本次商品调整前的 `backup/pre-bracelet-refinement-20261214` 保留，可用于恢复升级前的版本。2026-12-14 用户已确认将 V3 更新到原网址，发布按该授权执行。

审阅和验证后，仓库维护者可把该分支合并回 main。若 main 已连接 Vercel，合并/推送 main 可能触发线上部署，需按发布授权执行。没有运行清空仓库、强推、重置 main 或删除商品的操作。

详细交付与待确认项目见 [V3 交付记录](docs/v3/DELIVERY.md)。

玉岚器皿已按新参考改为更透润、微透光的奶白质感，晶石与花草构图保留；图片与展示定价记录见 [本次更新](docs/showcase-pricing.md)。
