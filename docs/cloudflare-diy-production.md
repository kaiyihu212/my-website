# Cloudflare 正式站发布记录

## 完整改版同步与手机箭头修正

用户已明确要求将此前仅在 Vercel 更新的完整改版同步到 Cloudflare。本次同步包含首页与品牌理念、可持续发展专题与品牌理念入口、商品导航与摆件排序、釉华四款意境首图和原产品图切换，以及首页酒红款入口图。

手机端可能将 Unicode 文字箭头显示为彩色 emoji，因此全站单向、双向文字箭头已替换为 `lucide-react` SVG 线条图标。商品图切换、跳转和 DIY 购物袋功能保持原有行为，图标作为装饰不计入读屏名称。

应用源码：`35a9986a26aa86d79ff40cb8e1b9978662948e9c`。Cloudflare Pages 项目 `lunamoon-crystal`、生产分支 `main`，正式部署 `f5903f2a-c118-47d0-ab52-6c8b1e1a4d45`，固定地址 https://f5903f2a.lunamoon-crystal.pages.dev 。正式域名仍为 https://lunamoon-crystal.pages.dev/ 。同一源码的 GitHub Vercel 部署状态为成功。

类型检查、Lint、常规生产构建及 Pages 静态构建通过。导出共 75 个 HTML 页面、495 个文件（21.3 MiB），内部链接、素材存在性和上传限制检查通过。桌面和手机静态站回归共 47 项通过，另 1 项桌面不适用的手机导航测试按预期跳过。旧测试的路由末尾斜线断言和导航名称已同步修正，相关 9 项复查通过。额外检查 8 个手机页面，未发现文字箭头或横向溢出，并确认 SVG 双向图标及佩戴图切换正常。

发布后通过正常 TLS 校验的 HTTP 客户端核对正式域名和固定域名，共 45 项页面、图片、脚本和样式返回 200，内容哈希与本地测试构建一致；不存在的路径返回 404。在线内容检查确认可持续发展专题、首页酒红釉华图及商店 SVG 箭头均已发布。浏览器交互验证基于本地静态导出，未将其描述为线上浏览器验证。

证据目录：`/workspace/artifacts/cloudflare-full-sync/`，包括 `validation.json`、`mobile-arrow-audit.json`、`mobile-gallery-toggle.png`、`live/verification.json` 和 `rollback.json`。发布前版本 `dfbbfd80-0994-4370-b9d9-95214bc52c25` 保留为回退版本，固定地址 https://dfbbfd80.lunamoon-crystal.pages.dev 。

## 历史记录：DIY 版本发布

用户要求将当前确认的修改统一发布到 Cloudflare 正式站。本次发布包含 DIY 起始页、年轮/石间/月映三个工作台、天然黑灰石板、已确认的材质与颜色选项、设计保存/下载，以及带配置和价格的购物袋。

正式网站：https://lunamoon-crystal.pages.dev/ 。DIY 入口：https://lunamoon-crystal.pages.dev/studio/ 。入口顺序为页首介绍 → DIY 理念图文 → 三步说明 → 三款作品，“找到我的起点”已移除。

Cloudflare Pages 项目 `lunamoon-crystal`，生产分支 `main`，正式部署 `dfbbfd80-0994-4370-b9d9-95214bc52c25`，版本固定地址 https://dfbbfd80.lunamoon-crystal.pages.dev 。发布源码 `b77f9c5ccd5641de29074190bdec2febf9e33cff`；应用、素材和构建配置与已在 Vercel 确认的 `46e30e8` 完全一致，后续差异仅为验证记录。

已重新执行 `npm run build:pages`，导出 74 个 HTML 页面、457 个文件（16.8 MiB）；内部链接、资源存在性、私有文件排除、文件体积限制检查通过。DIY 入口、三个编辑器、交易配置和盆景边界共 46 项桌面/手机静态站回归全部通过。

发布后通过正常 TLS 校验的 HTTP 客户端核对正式域名和固定部署域名：31 个页面/素材/脚本检查均返回 200，字节与测试构建一致；不存在的路径返回 404。正式入口的板块顺序和删除链接也已核对。在线 HTTP 内容验证与本地交互回归分开记录，未将本地浏览器验证描述为在线浏览器验证。

证据目录：`/workspace/artifacts/cloudflare-diy-production/`，其中 `live/verification.json`、`verification.log` 保留核对结果。发布前旧正式版本为 `763dba6b-647e-4047-8d57-91a9f25cd2d9`（源码 `560a147`），其固定网址 https://763dba6b.lunamoon-crystal.pages.dev 保留，便于必要时回退。

真实支付、订单和收款仍采用展示站原有设置，当次没有接入新的交易后端。此后曾仅在 Vercel 更新改版，现已按用户授权在上述完整同步中更新至 Cloudflare。
