# 项目推广文案

以下文案中的仓库与演示链接应在发布完成后补充。本项目已使用 MIT 许可证；在线演示链接已发布。

## A. 技术社区版本

**标题：用原生 HTML、CSS 和 JavaScript 做一个可配置的多渠道导航网站**

我之前做过一个需要集中展示多个店铺和合作入口的网站。入口多了以后，直接改页面代码容易漏掉文案、链接和统计事件，于是把页面整理成一套独立模板。

项目没有框架依赖。店铺、合作渠道、FAQ、站名和联系方式都放在 `config/site.json`，构建脚本会生成静态 HTML，并写入基础 SEO 信息。页面采用移动端单列、桌面端双列卡片；点击统计默认只保存在当前浏览器，方便演示，不把它当成全站转化数据。

下载后运行 `npm run build` 和 `npm run serve` 就能本地预览；生成的 `dist/` 可部署到 GitHub Pages 或 Cloudflare Pages。仓库地址：https://github.com/Laoge-AI-Money/multi-channel-navigation-template。欢迎交流配置设计、响应式布局和部署改进，也欢迎提出类似导航站的定制需求。

## B. V2EX 等开发者社区版本

**标题：分享一个自己整理的多渠道导航网站模板，支持多店铺、多入口配置**

我最初做这个页面，是因为多个店铺和合作入口分散在不同地方，访客选择困难，自己维护也麻烦。后来把业务数据抽出来，重新整理成一个可以复用的静态模板。

目前用原生 HTML、CSS、JS 和 Node 构建脚本。新增入口时改 JSON 配置即可，不用改卡片结构；每个入口有固定 ID，便于后续接入自己的统计系统。默认的 localStorage 计数只是本机演示，不代表全站点击或成交。响应式布局、FAQ、基础 SEO 和 GitHub Pages 部署流程也一并整理了。

本地使用 `npm run build`、`npm run serve`；仓库地址：https://github.com/Laoge-AI-Money/multi-channel-navigation-template。后续想继续改善配置校验、主题定制和无障碍体验。如果你也有类似建站需求，欢迎通过仓库里公开的联系方式交流。

## C. 社交媒体简短版本

最近把自己做过的多入口导航页面整理成一套可配置模板：改一份 JSON，就能调整店铺、合作入口、LOGO、文案和联系方式。页面适配手机与桌面，带 FAQ、基础 SEO 和本机演示点击记录，可部署到 GitHub Pages 或 Cloudflare Pages。适合想搭建独立导航站的朋友。仓库和演示链接见下方，欢迎体验、Star、Fork，也欢迎提改进建议。


项目演示：https://laoge-ai-money.github.io/multi-channel-navigation-template/
