# 年轮时钟 DIY Studio

`/studio` 直接呈现可交互的时钟搭配工作台。旧入口 `/studio/garden`、`/studio/styles` 继续指向同一工作台。盆景仍仅展示成品；月相与石纹时钟保留作品浏览入口。

## 搭配行为

- 默认：原生木切面一、原木色、十二颗混色天然形晶石、金色金属指针。
- 底板：两种自然轮廓、圆形、方形；原木、米白、柔白、墨黑、赭石颜色预览。
- 晶石：白水晶、黄水晶、紫水晶、粉晶、绿萤石、茶晶，以及整套混色。天然形、圆形、三角形、方形。
- 支持整套搭配与单颗调整。点击预览中的晶石或选择钟点方向，可修改相应的单颗刻度。
- 指针：金、银、黑、白金属外观，原木外观，以及满天星花饰。
- 撤销、重做最多保留 60 步。恢复基础款本身也可撤销；缩放不改变设计。
- 保存至独立的 `lunamoon-clock-design-v1` 本地存储，下次进入自动恢复；损坏的配置忽略，存储不可用时仍可搭配和下载。
- 导出 1800 × 1800 PNG，包含当前材质组合，去掉编辑用的选中圈与点击区域。
- 手机端材料选择时保持效果预览可见；较矮的屏幕采用正常滚动，避免遮挡材料。

## 图像与制作边界

底板、晶石与满天星指针为依据已确认风格生成的透明视觉素材，使用同一套素材呈现中心预览与选项缩略图。金属与木色指针使用可缩放的轮廓与高光绘制。底板表面色以滤镜预览，未声称有经核实的天然颜料配方。干花指针展示的是纤细骨架上的少量装饰，实际重量、机芯匹配与材料选型须在实物打样时验证。

图层：`public/clock-studio/boards.webp`、`stones.webp`、`flowerhands.webp`。源文件分别为生成记录 `exec-7e816367-599e-4018-a662-1607fe657065`、`exec-95f6f4e5-4668-45e5-956f-415ed34d7b89`、`exec-f52d5cd9-04c3-4ad2-8056-141b4b2e9c97`；WebP 转码保留透明通道，浏览器通过 SVG 视窗取用各图层。

当前功能保存搭配与下载效果图，不创建订单或改变原有商品价格、购物袋配置。产品目录现有成品图与设计台的可选底板分别保留。

## 验证

`tests/clock-studio.spec.ts` 覆盖配置验证、历史分支、整套和单颗编辑、底板和指针切换、保存恢复、PNG 下载、存储失败、键盘选择与素材加载。`tests/studio-scope.spec.ts` 保留旧路由、作品分类和无盆景 DIY 的回归检查。

构建使用 `npm run build:pages`。静态检查使用 `NO_PROXY=127.0.0.1,localhost no_proxy=127.0.0.1,localhost PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium CI=1 npm run test:static`。

本轮在 `feat/clock-diy-studio-prototype` 完成，尚未更新 Cloudflare 正式站点。

独立预览：[时钟设计台](https://clock-studio-review.lunamoon-crystal.pages.dev/studio/)。Cloudflare 部署 `d8303d7b` 对应功能提交 `7b4c9f2`，使用 `clock-studio-review` 预览分支。已通过 HTTP 200、页面与构建产物一致、晶石素材字节一致检查；正式地址仍保持原来的 Studio 页面。预览响应包含 `X-Robots-Tag: noindex`。

构建与 lint 已通过，静态导出包含 71 个 HTML 页面，全部内部资源和链接检查通过。最新构建的 Studio 相关 14 项桌面与手机测试全部通过；其余站点回归检查无失败。
