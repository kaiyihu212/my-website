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

## 静态部署

```sh
npm run build:static
npm run preview:static
# 本机验证 http://127.0.0.1:3100
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:static
```

上传 `.next-static/` 目录的全部内容到网站根目录，无需 Node.js 服务。保留 `_next/`、每条页面目录和 `.txt` 导航载荷。不要把所有请求重写到首页。使用 HTTP/HTTPS 访问，不能直接双击 HTML 验证交互。常规生产构建和静态构建使用不同输出目录，切换后应重启对应预览进程。

国内服务器步骤和 Nginx 示例见 [部署说明](deploy/README.zh-CN.md)。当前 V3 包含 34 款，其中 21 款为未定价的新增概念作品。中国大陆服务器的域名通常需完成 ICP 备案，实际线路和可达性需部署后验证。网站运行资源全部同源，不需要境外图片或字体接口。

## 页面

主导航：探索饰品、五行系列、探索心意、东方灵感、月序手记、关于月序。

- 保留 `/shop`、原有保留商品的 13 个 `/product/{id}`、`/bag`、`/checkout`、`/faq`、`/bazi`、`/chakras`、`/intentions`、`/journal` 及原 5 篇文章、`/story`。
- 新增 `/wuxing` 和 `/wuxing/{mu,huo,tu,jin,shui}`。
- 新增 `/inspiration`、`/inspiration/yinyang`、`/inspiration/moon`。
- 新增 `/studio`，以及 21 个新增概念产品详情。
- 八字入口位于东方灵感，七脉轮位于月序手记；旧链接继续可用。

## 商品与素材

2026-12-14 按用户确认下架旧版 6 款手链；`lib/data.ts` 将其留作 `retiredBracelets` 回退存档，不再进入商店、推荐、详情路由或购物袋。其余 13 款原商品全部字段、图片与人民币价格保留，回归测试与 `docs/v3/legacy-inventory.json` 逐项比较。两个原有耳饰及项链没有重新设计或替换图片。

`lib/concept-products.ts` 新增 13 款手链、5 款五行晶石微景观、石纹时钟、木纹时钟和月相装饰，共 21 款。新增产品内部保留 `status: concept`、`price: null` 与未确认库存状态；前台统一显示“月序新作”和“暂未开放购买”，省略未提供的尺寸、重量及金属参数，不虚构参数或以零元伪装实际价格。名称中未由用户指定的部分为展示命名，材质、金属、尺寸、库存与价格需后续确认。

原始手链和微景观图按用户编号对应 SKU，经 sharp 仅编码为 WebP，映射见 `docs/v3/assets.json`。2026-12-14 按确认参考重新生成 6 款细小直切扁珠商品与佩戴图；疏影改成透明白水晶中小圆珠、一颗蜜蜡和金色花托/隔珠，取消沉香，并关联金行主主题、土行副主题。新图片与单元格映射见 `docs/v3/bracelet-refinement.json`；实际珠径仍待打样，不将参考图的 4mm 作为已确认规格。原有产品素材均保留。静坐与霁白佩戴场景是根据参考方向生成的影像，不是实物摄影。时钟和月相装饰因提供的是对话参考截图，网页使用单独生成的方案示意，不将其当作已验证实物或原图精确复刻；若后续提供可下载原文件，应替换对应独立素材。13 款新手链均有对应生成的佩戴参考图，按各自产品图中的圆珠/扁珠、主色与配件进行关联，并变化服装与场景；实际商品外观仍须实物拍摄确认。

独立商品照片使用 `object-fit: cover` 铺满展示区域，去除纵横比例不同时露出的底色边；拼图仍按原单元格取景，保留佩戴切换。阶段占位文案从商品卡片、详情、护理和 DIY 页面清理；原始图片及内部产品状态不变。

Logo 依据确认参考整理为 SVG，包含月牙、圆环、中轴、星芒、中心菱形和端点；中文月序优先、英文辅助。`scripts/prepare-logos.mjs` 生成主标、横标、图标、深浅背景版本与 favicon。中文字形使用系统宋体回退，不依赖境外字体下载。

## 推荐与购物逻辑

`lib/catalogue.ts` 管理五行设计主题和标签匹配。心意权重为 2，审美偏好权重为 1；同时匹配优先，若只匹配一个条件，逐项说明为相近选择。五行、颜色与矿物关联为品牌设计诠释，不是科学疗效或命理喜用判断。

原八字历法实现、北京时间换算、夏令时边界、立春/节气与午夜换日规则保持不变。出生信息不上传、不保存。七脉轮独立为其文化专题，不与五行固定一一对应。

`lib/cart.ts` 按指定的六个原球类 SKU 统计数量。满两颗自动附送原有支架 SKU 一只，每份清单最多一只。赠品派生计算，不写进付费清单；单买的支架完整保留，不再用赠品抵扣付费支架。购物袋显示赠品原价、赠礼优惠及应付金额。微景观、DIY 与其他摆件均不参加。

## DIY Studio

`lib/studio.ts` 定义模板、容器、晶石、装饰和兼容规则，`components/Studio.tsx` 实现六步选择、SVG 组合示意、回退、重新开始、本地保存和加袋。辅助最多两种，不重复主晶石；容器概念容量约束总组合；空气凤梨方案限制较宽容器。规则仅用于概念体验，不证明实际可装配性、容量或植物养护条件。

购物袋通过 `configuration` 保存版本、模板、容器、主晶石、辅助晶石与装饰；验证并归并相同配置，修改 Studio 不会改变已加入的组合。DIY 未确认成本与价格，不计入已定价商品金额，不提供真实结算。

本地键：`lunamoon-bag`（兼容旧购物袋）、`lunamoon-studio`（DIY 设计）。仅当前浏览器和域名有效，清除站点数据可删除；出生信息不写入这些键。

## Git 与交付

V3 基于稳定版本 `0e32934`，开发分支为 `feat/lunamoon-v3`；稳定分支 `backup/pre-v3-20261213` 及本次商品调整前的 `backup/pre-bracelet-refinement-20261214` 保留，可用于恢复升级前的版本。2026-12-14 用户已确认将 V3 更新到原网址，发布按该授权执行。

审阅和验证后，仓库维护者可把该分支合并回 main。若 main 已连接 Vercel，合并/推送 main 可能触发线上部署，需按发布授权执行。没有运行清空仓库、强推、重置 main 或删除商品的操作。

详细交付与待确认项目见 [V3 交付记录](docs/v3/DELIVERY.md)。

## 晶石花园三维设计台

独立体验路径 `/studio/garden`，现有 `/studio` 分步体验与原商品、购物袋均保留。当前开发分支 `feat/garden-designer-v1` 基于稳定提交 `9074312`；未经体验确认不合入正式网站。

- 四种盆器、六种晶砂、十二种晶石形态/配色与四种花草，所有材料卡片与设计台使用同一套 Three.js 模型。现有青屿、霁光等产品与用户提供的高脚盆、浅盘、晶柱/晶簇组合共同指导造型。
- 逐件点选放置、拖动微调、旋转、S/M/L 档位、删除、撤回重做，立体/俯视/正面观察及双色分区铺砂。超出盆沿与严重重叠会被限制；物件底部固定于铺砂面，避免悬空或堆叠。
- 自动与手动保存到本机，导入导出 JSON 设计与材料清单，导出 PNG 三视图；支持手机底部材料抽屉、键盘移动与撤回。没有账号或服务器保存，保存范围在界面中明确为“此设备”。
- `lib/garden-designer.ts` 集中管理素材、尺寸档位、配置解析和摆放约束；`lib/garden-pricing.ts` 集中管理基础套装及逐件价格。未完整配置单价时前台省略金额，不虚构售价；正式支付保持关闭。
- 模型为按参考方向制作的程序化模型，晶石使用独立生成的矿物纹理贴图（`public/v3/designer/quartz-texture.webp`），不是实物扫描或每颗库存的精确复刻。S/M/L 为视觉档位，尚未与供应链厘米尺寸绑定；JSON 记录设计坐标、角度与档位，不应直接当作生产尺寸。
- 第一版双色晶砂按比例分区；未包含自由笔刷、任意堆叠、跨设备账户或生产订单接收。时钟、月相装饰的自由编辑待后续版本扩展。

依赖模型、贴图与字体全部同源，无第三方 CDN。Three.js 仅在独立设计台按需载入。缓存共享材质与缩略图，场景按需重绘，卸载时清理 WebGL 资源。

无 GPU 的 Cloud 环境可使用以下命令验证浏览器三维交互（本机回环地址绕过 shell HTTP 代理）：

```bash
NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost \
PLAYWRIGHT_SOFTWARE_WEBGL=1 PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:static
```
