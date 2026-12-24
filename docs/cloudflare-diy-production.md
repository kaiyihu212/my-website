# 已确认 DIY 版本发布到 Cloudflare

用户要求将当前确认的修改统一发布到 Cloudflare 正式站。本次发布包含 DIY 起始页、年轮/石间/月映三个工作台、天然黑灰石板、已确认的材质与颜色选项、设计保存/下载，以及带配置和价格的购物袋。

正式网站：https://lunamoon-crystal.pages.dev/ 。DIY 入口：https://lunamoon-crystal.pages.dev/studio/ 。入口顺序为页首介绍 → DIY 理念图文 → 三步说明 → 三款作品，“找到我的起点”已移除。

Cloudflare Pages 项目 `lunamoon-crystal`，生产分支 `main`，正式部署 `dfbbfd80-0994-4370-b9d9-95214bc52c25`，版本固定地址 https://dfbbfd80.lunamoon-crystal.pages.dev 。发布源码 `b77f9c5ccd5641de29074190bdec2febf9e33cff`；应用、素材和构建配置与已在 Vercel 确认的 `46e30e8` 完全一致，后续差异仅为验证记录。

已重新执行 `npm run build:pages`，导出 74 个 HTML 页面、457 个文件（16.8 MiB）；内部链接、资源存在性、私有文件排除、文件体积限制检查通过。DIY 入口、三个编辑器、交易配置和盆景边界共 46 项桌面/手机静态站回归全部通过。

发布后通过正常 TLS 校验的 HTTP 客户端核对正式域名和固定部署域名：31 个页面/素材/脚本检查均返回 200，字节与测试构建一致；不存在的路径返回 404。正式入口的板块顺序和删除链接也已核对。在线 HTTP 内容验证与本地交互回归分开记录，未将本地浏览器验证描述为在线浏览器验证。

证据目录：`/workspace/artifacts/cloudflare-diy-production/`，其中 `live/verification.json`、`verification.log` 保留核对结果。发布前旧正式版本为 `763dba6b-647e-4047-8d57-91a9f25cd2d9`（源码 `560a147`），其固定网址 https://763dba6b.lunamoon-crystal.pages.dev 保留，便于必要时回退。

真实支付、订单和收款仍采用展示站原有设置，本次没有接入新的交易后端。两个部署继续独立：后续调整先在 Vercel 审阅，用户确认后再手动同步 Cloudflare。
