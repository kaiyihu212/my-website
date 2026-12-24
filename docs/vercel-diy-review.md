# 原网址作为 DIY 审阅站

用户确认可继续使用部署 Cloudflare 之前的品牌网站查看新版，等全部调整确认后再统一更新 Cloudflare。

原网址为 https://my-website-tawny-chi.vercel.app ，DIY 入口 `/studio`。GitHub 仓库 homepage 指向此域名，`main` 旧提交 `560a147` 上的 Vercel 状态为 success（Deployment has completed），确认原部署连接仍在。新的发布通过保留历史的 main 更新触发该 Vercel 项目。

Cloudflare Pages 的项目读取结果显示 Git Provider 为 No，当前采用独立手动上传，因此不会随 main 推送自动更新；本次不执行任何 Pages 发布。

新版包括三款选款介绍页、材质理念配图、年轮/石间/月映的定制工作台，以及定价、设计保存与购物袋配置。源版本 `6e5de10` 的 46 项静态桌面/手机回归已通过。同步原 main 的 `560a147` 时保留所有已确认商品内容；合并后的应用文件与 `6e5de10` 完全相同。

Vercel 使用常规 Next.js 构建，本次额外运行 `npm run build` 与常规生产服务下的入口、石间及交易回归。原站提交在发布前保留回退标签。

当前云环境没有放行 Vercel 网页域名，直接读取网页被网络代理拒绝；部署结果通过 GitHub 上 Vercel 官方提交状态验证，不将本地浏览器测试描述为线上浏览器验证。

发布前验证：常规 Next.js 生产构建成功，入口页、石间材质与定制选购的 20 项桌面/手机测试全部通过。回退标签 `backup/vercel-before-diy-560a147` 保存此前 main 的 `560a1478b97917929624215c95b3ace81b053a91`。
