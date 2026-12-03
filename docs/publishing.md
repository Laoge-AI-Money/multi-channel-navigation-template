# 维护与发布

本仓库使用独立 Git 历史，公开演示通过 GitHub Actions 部署到 GitHub Pages。后续修改请在现有仓库提交，不需要新建仓库，也不要强制推送。

1. 修改 `config/site.json`、页面文件或文档。公开前检查店铺地址、邀请码、联系方式、图片和截图，避免上传不打算公开的信息。
2. 本地运行 `npm run build` 与 `npm run check`。检查 `dist/` 页面和手机布局。
3. 运行 `gh auth status` 确认 GitHub CLI 登录账号。
4. 查看 `git diff` 和 `git status --short`，确认只包含准备公开的文件。
5. 提交并执行 `git push origin main`。不要使用 `--force`。
6. 到仓库 Actions 中确认 Pages 工作流通过，再打开 [在线演示](https://laoge-ai-money.github.io/multi-channel-navigation-template/) 验证更新。

代码采用 MIT 许可证。新增代码或图片时先确认是否有公开分发权。作者提供的 `assets/wechat-contact.png` 只用于本仓库展示联系方式，复用模板时应替换，详情见 [素材说明](../assets/README.md)。
