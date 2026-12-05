# 多渠道导航网站模板

**Multi-Channel Navigation Template**

一个轻量、简洁、可配置的多入口导航网站模板，适合个人站长、资源整合者和有多渠道展示需求的用户。基于原生 HTML、CSS、JavaScript 和 Node.js 构建脚本，无第三方 npm 依赖。

**[🌐 在线体验作者的实际项目：掌上营业厅](https://main.viphaoka.cn/)** · **[⭐ 查看开源项目与源码](https://github.com/Laoge-AI-Money/multi-channel-navigation-template)** · [体验脱敏模板](https://laoge-ai-money.github.io/multi-channel-navigation-template/)

> 掌上营业厅是作者运营的实际项目；本仓库是可下载、可修改、可独立部署的通用模板。仓库中的店铺和合作入口均为虚拟示例，不含实际业务链接、代理邀请码或佣金规则。

## 👀 模板预览

以下截图展示**脱敏模板**，不是掌上营业厅的实站截图。[打开在线演示](https://laoge-ai-money.github.io/multi-channel-navigation-template/)。

| 桌面端 | 手机端 |
| --- | --- |
| ![脱敏模板桌面端截图](docs/screenshots/desktop.png) | ![脱敏模板手机端截图](docs/screenshots/mobile.png) |

## 🌐 作者的实际项目

这个开源模板来自我自己实际的网站开发和运营需求。整理模板之前，我已经基于类似设计思路搭建了独立网站 **掌上营业厅**。你可以在实站查看多入口导航、卡片布局、信息架构和移动端页面设计。

**[访问掌上营业厅实际项目 →](https://main.viphaoka.cn/)**

![掌上营业厅实际项目首页截图，截取于 2026 年 12 月](docs/screenshots/actual-project.png)

实站与开源模板分别维护：此仓库只展示虚拟店铺和渠道，方便你替换成自己的行业、品牌和链接。上图是实际项目首页的公开页面截图，不含后台内容。

## 🎯 这个模板可以用来做什么？

多店铺导航、多平台资源导航、服务商展示、合作伙伴入口、个人品牌展示、资源聚合落地页，以及其他多渠道业务页面。它不局限于号卡行业。

## ✨ 已实现的功能

- 响应式布局：手机单列、桌面双列，主要按钮高度不少于 44px。
- 多入口卡片：可增删店铺和合作渠道，并通过 `featured` 高亮主推入口。
- 配置驱动：站名、LOGO、文案、链接、FAQ、实际项目案例、联系方式和社群状态集中在 [config/site.json](config/site.json)。
- FAQ 折叠问答、外部链接打开、基础 SEO 元信息与 JSON-LD。
- 点击记录：只保存在**当前浏览器**，预留 GA4、Umami 和自定义事件钩子；不把本地点击数称作全站访问量或成交量。
- 静态输出：无数据库和生产网站后端依赖，适合 GitHub Pages、Cloudflare Pages 等静态托管。

## 🤝 交流合作与建站咨询

你好，我是这个项目的作者。模板来自自己的实际项目开发，希望帮助有类似需求的人搭建独立网站。无论是想整合多个入口、调整页面设计、部署模板，还是讨论点击统计与后续功能，都欢迎交流。

**QQ：[1084413749](https://wpa.qq.com/msgrd?v=3&uin=1084413749&site=qq&menu=yes)**（如果客户端未打开，可复制号码添加） · **微信：[前往开源交流社区扫码添加](#-开源交流社区)**

## 🚀 快速开始

需要 Node.js 18 或更新版本。项目没有第三方 npm 依赖，克隆后可直接构建：

```bash
git clone https://github.com/Laoge-AI-Money/multi-channel-navigation-template.git
cd multi-channel-navigation-template
npm run build
npm run check
npm run serve
```

浏览器打开 `http://127.0.0.1:4173`。生成的网站在 `dist/`；按 `Ctrl+C` 结束本地预览。

### 修改为你自己的导航站

编辑 [config/site.json](config/site.json)，保存后重新运行 `npm run build`。

| 你想修改的内容 | 配置字段 |
| --- | --- |
| 站名、介绍、首页文案 | `siteName`、`siteDescription`、`heroTitle`、`heroSubtitle` |
| LOGO | `logo`，指向项目内 SVG 文件 |
| 店铺和合作入口 | `shops`、`agents` 数组；每项有名称、描述、链接、按钮等字段 |
| 主推卡片 | 对应入口的 `featured: true` |
| FAQ | `faq` 数组 |
| 实际案例 | `project.title`、`project.url`、`project.description` |
| QQ 与微信 | `contact.qq`、`contact.qqUrl`、`contact.wechatQr` |
| 社群开放状态 | `community.wechatGroup`、`community.qqChannel` |
| 主题色 | [src/styles.css](src/styles.css) 开头的颜色变量 |

新增店铺时复制 `shops` 中的一个对象，修改内容并给它新的稳定 `id`，例如 `shop_05`；删除时移除整个对象。合作入口在 `agents` 中同理。`id` 同时是点击事件名。示例 `example.com` 地址只是占位演示，公开自己的站点前请替换。

要替换微信二维码，把自己的图片放入 `assets/`，再修改 `contact.wechatQr`。二维码会原比例显示并可点击放大；请先确认你愿意公开图片中的联系信息。若换 QQ 号，`contact.qq` 与 `contact.qqUrl` 的 `uin` 要一致。

社群开放状态由配置控制。微信群可以只填写 `qrCode`（项目 `assets/` 内图片），按钮会打开群二维码；也可另填有效的 `url`。QQ 频道填写有效的 `url`，可选填 `qrCode`，页面会在二维码下方显示频道链接按钮。设为 `enabled: false` 时页面显示不可点击的「筹备中」。构建脚本会拒绝没有入口的“已开放”卡片。

### 部署

- **GitHub Pages：** 仓库 Settings → Pages → Source 选择 **GitHub Actions**。自带工作流会构建并发布 `dist/`。
- **Cloudflare Pages：** 连接仓库，Build command 填 `npm run build`，Build output directory 填 `dist`。
- **其他静态托管：** 运行 `npm run build`，上传 `dist/` 内容。

网站中的联系方式和实际项目链接来自当前仓库默认配置。Fork 后请先改成自己的信息；若只是学习或内部预览，也可将这些区块改为你自己的示例。

## 📊 点击统计口径

演示版只在当前浏览器的 `localStorage` 中记录入口点击。它不是全站访问量，也不能证明注册、下单、激活或佣金到账；清理浏览器数据会归零。`src/app.js` 已预留 `window.gtag`、Umami 和 `navigation:entry-click` 钩子。需要全站统计时，接入自己的分析服务并分别定义业务阶段。

## 💬 开源交流社区

交流群与 QQ 频道现已开放。微信群可扫描下方二维码；群码会过期，失效时请通过作者的 QQ 或微信索取新码。QQ 频道可扫码加入，也可点击二维码下方的正式邀请链接。

### 添加作者微信

<img src="assets/wechat-contact.png" width="220" alt="作者微信二维码，扫码添加并备注 GitHub开源项目">

扫码添加微信，备注「GitHub开源项目」。

| 社区 | 交流方向 | 状态 |
| --- | --- | --- |
| [捞哥的大流量卡微信群](assets/wechat-group.png) | 页面设计、模板使用、功能开发、运营经验 | 扫码加入，二维码有有效期 |
| [捞哥的大流量卡 QQ 频道](https://pd.qq.com/s/7vv19jkf1w?b=9) | 项目更新、技术教程、部署经验、功能需求 | [打开频道](https://pd.qq.com/s/7vv19jkf1w?b=9) |

<img src="assets/wechat-group.png" width="220" alt="捞哥的大流量卡微信群二维码"> <img src="assets/qq-channel-qr.jpg" width="220" alt="捞哥的大流量卡 QQ 频道二维码">

**[打开 QQ 频道 →](https://pd.qq.com/s/7vv19jkf1w?b=9)**

开放状态统一在 `config/site.json` 中控制。群二维码失效后应替换 `assets/wechat-group.png` 并重新部署。项目建议也可通过 [Issues](https://github.com/Laoge-AI-Money/multi-channel-navigation-template/issues) 提交。

## 🛠️ 需要搭建类似网站？

开源模板可按 [MIT 许可证](LICENSE) 免费使用。若希望有人协助部署、定制导航页面、配置多入口、优化 UI，或开发点击统计与其他功能，也可以单独联系作者讨论；定制服务属于可选合作，不影响免费使用。

**[访问作者实际项目](https://main.viphaoka.cn/)** · **[体验开源模板](https://laoge-ai-money.github.io/multi-channel-navigation-template/)** · **[QQ 联系：1084413749](https://wpa.qq.com/msgrd?v=3&uin=1084413749&site=qq&menu=yes)** · **[查看微信二维码](#-开源交流社区)**

欢迎 Star、Fork、提 Issue。推广文案在 [docs/promotion-copy.md](docs/promotion-copy.md)，发布与维护说明在 [docs/publishing.md](docs/publishing.md)，贡献指南在 [CONTRIBUTING.md](CONTRIBUTING.md)，版本记录在 [CHANGELOG.md](CHANGELOG.md)。

## 📄 许可与素材

代码采用 [MIT 许可证](LICENSE)，版权归 Laoge 所有。示例 LOGO 为项目内原创 SVG；微信图片由作者提供并授权在此仓库作为联系方式展示。请勿将该微信图片用于你自己的站点。仓库未包含生产站点图片、第三方字体或商业素材。
