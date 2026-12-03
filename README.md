# 多渠道导航网站模板

一个简单、轻量、可自定义的多入口导航网站。基于原生 HTML、CSS 和 JavaScript，无框架依赖。适合多店铺导航、资源聚合、合作伙伴展示、小型工作室服务入口和个人站点。

> 仓库内的店铺、合作渠道和邮箱均为虚拟示例。部署前请替换成自己的信息。入口点击不代表注册、成交或付款。

## 预览

以下截图由脱敏示例数据生成。在线演示：[GitHub Pages 在线预览](https://laoge-ai-money.github.io/multi-channel-navigation-template/)（展示虚拟示例数据）。

![桌面端预览](docs/screenshots/desktop.png)

![移动端预览](docs/screenshots/mobile.png)

## 功能

- Hero 区与快速锚点；主推卡片与普通卡片；任意数量的店铺和合作入口。
- FAQ 折叠问答、联系方式、移动端单列布局，主要按钮高度不小于 44px。
- 编译时生成标题、描述、Open Graph 和 FAQ JSON-LD。
- 浏览器本地点击计数，仅供演示排查；预留 GA4、Umami 和自定义事件钩子。
- 输出纯静态文件，无生产数据库、密钥或 Cloudflare Worker 依赖。

## 快速开始

需要 Node.js 18 或更新版本。没有第三方 npm 依赖，无需安装依赖。

```bash
git clone https://github.com/Laoge-AI-Money/multi-channel-navigation-template.git
cd multi-channel-navigation-template
npm run build
npm run check
npm run serve
```

浏览器访问 `http://127.0.0.1:4173`。构建结果在 `dist/`，关闭预览可按 `Ctrl+C`。尚未发布仓库时，也可以直接下载项目目录后从 `npm run build` 开始。

## 自定义内容

编辑 [config/site.json](config/site.json)，保存后重新运行 `npm run build`：

| 想修改 | 对应字段 |
| --- | --- |
| 站名、介绍、首屏文字 | `siteName`、`siteDescription`、`heroTitle`、`heroSubtitle` |
| LOGO | `logo`，指向项目内的 SVG 文件 |
| 店铺及合作渠道 | `shops`、`agents` 数组中的 `name`、`description`、`url`、`tag`、`audience`、`button` |
| 主推卡片 | 对应条目的 `featured: true`，其他条目可删除此字段 |
| 常见问题 | `faq` 数组 |
| 联系方式 | `contact.label` 与 `contact.url`；可用 `mailto:` 或 HTTPS 链接 |
| 主题色 | [src/styles.css](src/styles.css) 顶部的 `--blue`、`--navy` 等变量 |

增加店铺时，在 `shops` 数组中复制一个对象，修改所有内容并给它唯一、稳定的 `id`，如 `shop_05`。删除店铺就删除整个对象；代理入口在 `agents` 中同理。`id` 也是点击事件名，更改后历史统计不会自动合并。示例网址 `example.com` 不会导向真实业务，请先换成自己的地址。

## 点击统计口径

演示版将入口点击数存在当前浏览器的 `localStorage`。它既不是全站访问量，也不是独立访客数；清理浏览器数据后会归零。接入全站统计时，可在 `src/app.js` 中启用自己的 GA4 或 Umami 加载代码；脚本已预留对应的事件调用和 `navigation:entry-click` 事件。入口点击、有效注册、有效订单与佣金到账是不同阶段，后面几项需要业务平台独立确认。

## 部署

**GitHub Pages：** 在仓库的 Settings → Pages 中选择 **GitHub Actions**，工作流会运行 `npm run build` 并发布 `dist/`。首次发布后，在 Pages 页面查看生成的公开地址。

**Cloudflare Pages：** 新建 Pages 项目并连接仓库；Build command 填 `npm run build`，Build output directory 填 `dist`。无需配置 D1、Worker 或环境变量。

其他静态托管平台只需先运行 `npm run build`，上传 `dist/` 的内容。

## 需要搭建一个属于自己的网站？

这个项目提供通用的多渠道导航网站基础模板。需要多店铺导航、品牌页面、部署协助，或额外的统计后台与管理功能，可以与作者交流。可讨论的服务包括模板部署、视觉调整、内容配置、导航功能定制、SEO 基础设置和后续维护。代码以 MIT 许可证开放使用；定制服务是可选项。

**公开联系方式（发布前由作者填写）：**

- 个人主页：[Laoge 的 GitHub](https://github.com/Laoge-AI-Money)
- 联系邮箱：待填写
- 微信：确认愿意公开后再填写

欢迎 Star、Fork、提 Issue 和交流改进建议。项目推广文案见 [docs/promotion-copy.md](docs/promotion-copy.md)。

发布与维护步骤见 [docs/publishing.md](docs/publishing.md)。

## 许可与素材

代码使用 [MIT 许可证](LICENSE)，版权归 Laoge 所有。示例 LOGO 为项目内原创 SVG；未包含生产图片、二维码、第三方字体或商业素材。

## 参与贡献

欢迎阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。变更记录见 [CHANGELOG.md](CHANGELOG.md)。
