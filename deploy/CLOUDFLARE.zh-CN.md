# 部署到 Cloudflare Pages

网站是 Next.js 静态导出，使用 Cloudflare Pages 即可，不需要 Next.js 服务端适配器或付费服务器。八字计算、商品筛选、图片展示、购物袋等交互仍在浏览器中运行。原 Vercel 地址可以同时保留。

## 当前在线项目

正式地址：https://lunamoon-crystal.pages.dev/

最新正式部署：`dfbbfd80`，包含已确认的 DIY 入口与三个定制工作台，发布源码 `b77f9c5`。构建、46 项桌面/手机回归及 31 项线上内容检查通过，详见 [DIY 正式发布记录](../docs/cloudflare-diy-production.md)。

项目：`lunamoon-crystal`；生产分支：`main`；首次正式部署：`da8f70c2`；上传内容对应源码提交 `71c25f4`（其中网站内容承接 `837afbb`）。本次通过官方 Wrangler 设备码授权后直接上传431个静态文件完成，不需要把 API Token 发到聊天中。

**当前不是 GitHub 自动部署。** 之后修改网站需要再次构建并上传；登录授权过期时，需要重新完成设备码授权。可使用固定版本 Wrangler 的 `pages deploy .next-static --project-name lunamoon-crystal --branch main` 更新既有项目。Wrangler 4.177.0 创建新项目时默认转交 Workers；本项目使用 Pages 原生创建入口完成创建，后续上传无需重复创建项目。

## 可选：为新项目连接 GitHub 自动发布

1. 在 https://dash.cloudflare.com/sign-up 注册账号，并完成邮箱验证。无需向任何人发送密码、验证码或 API Token。
2. 登录后进入 **Workers & Pages**，创建应用并选择 **Pages → 连接 Git / 导入现有 Git 仓库**。不要选择需要 Worker 部署命令的流程。
3. 连接 GitHub，仅授权需要的仓库 **kaiyihu212/my-website**，选择生产分支 **main**。
4. 按下面的配置部署：

| 项目 | 填写内容 |
| --- | --- |
| 项目名称 | `lunamoon-crystal`（如重名，选择可用名称，并同步 `wrangler.json` 的 `name`） |
| 框架预设 | `None`，使用自定义构建命令 |
| 根目录 | 仓库根目录，不填写子文件夹 |
| 构建命令 | `npm run build:pages` |
| 构建输出目录 | `.next-static` |
| Node.js | 仓库 `.node-version` 指定 `24`；也可在构建环境变量设置 `NODE_VERSION=24` |
| 部署命令 | Pages Git 集成无需另外填写 |

构建成功后，控制台会给出实际的 `*.pages.dev` 地址。项目名称是否可用、最终网址及发布状态以控制台为准；仅提交仓库配置并不会创建 Cloudflare 项目。

之后推送到 `main` 的修改会由 Cloudflare 自动构建和发布。GitHub 授权、首次项目创建及邮箱验证需要由账号持有者完成。无需为这个静态项目添加数据库、支付密钥或生产用户资料。

## 本机构建与验证

```sh
npm ci
npm run build:pages
npm run preview:static
```

`build:pages` 复用已验证的静态导出，并检查关键页面、内部链接、图片与脚本文件，以及 Pages Free 的 20,000 文件 / 单文件 25 MiB 限制。输出目录是 `.next-static/`，不是普通 Next.js 生产构建目录 `.next/`，也不是 `out/`。

保留 `404.html`、`_next/`、所有页面目录及 `.txt` 导航载荷。Cloudflare Pages 会直接处理目录路由及自定义 404，不要添加把所有请求重写到首页的 SPA 规则。图片保留 Pages 默认缓存行为，避免更换同名商品图片后仍显示旧图。

## 发布后的检查

用控制台给出的真实地址检查首页、`/shop/`、`/gardens/`、`/bazi/`、`/chakras/`、`/studio/` 和任一商品详情；刷新深层链接，切换商品分类，并验证购物袋和八字结果。`/不存在的地址` 应返回 404。不同域名的浏览器本地存储独立，旧 Vercel 地址的购物袋不会自动迁移。

## 中国大陆访问

普通 Cloudflare Pages 不等于启用了中国大陆节点，也不能保证 `pages.dev` 在所有大陆运营商网络可达。先从实际大陆网络测试；后续可以购买独立域名并在 Pages 的 **Custom domains** 中绑定，但绑定域名本身也不保证可达性。若需要中国大陆节点、稳定线路或正式商业运营，应另行评估相应服务及备案要求。

## 官方参考

- [Next.js 静态导出部署到 Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Pages 构建环境](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Pages 文件限制](https://developers.cloudflare.com/pages/platform/limits/)
- [Pages 路由、404 与缓存行为](https://developers.cloudflare.com/pages/configuration/serving-pages/)

## 首次发布记录

已完成 `npm run lint`、`npm run build:pages` 和完整静态站 Playwright 检查：83项通过，1项为桌面端不适用的手机菜单检查而跳过。部署目录共有431个文件、71个HTML页面，约13.5 MiB，最大单文件约0.48 MiB。

已在用户指定账号内创建 Pages 项目并完成正式发布。线上首页、商店、盆景、八字、脉轮、Studio、年轮时钟详情和图片均返回200，不存在的路径返回404。首页、详情页、两张商品图片、三个JS文件和两个CSS文件与本地经过验证的导出文件逐字节一致。

公开HTTPS浏览器检查受到本环境浏览器未信任代理证书的限制；没有关闭TLS校验。以上线上HTTP和内容检查使用正常验证TLS的curl完成，83项交互回归检查使用本地静态导出完成。相关非敏感检查记录在 `/workspace/artifacts/cloudflare/`。

仓库内不包含账号密码或访问令牌；设备授权凭据仅由官方工具保存在部署环境的私有配置目录。
