# 发布到 GitHub 前的步骤

本项目从脱敏模板建立独立 Git 历史，没有生产仓库的提交记录。后续维护或自行发布时请检查：

1. 本仓库使用 MIT 许可证。新增第三方素材或代码时先确认再分发权与许可证兼容性。
2. 在 README 中填写作者名称、愿意公开的联系方式与演示地址。截图已经使用虚拟示例数据。
3. 安装 [GitHub CLI](https://cli.github.com/)，使用 `gh auth login --web` 在浏览器里安全登录，不要把令牌发送给他人。
4. 在本目录运行 `gh auth status` 和 `gh api user --jq .login`，确认登录的是目标账号。
5. 运行 `gh repo view 用户名/multi-channel-navigation-template` 检查目标仓库是否已存在；如果存在，先检查远程内容，不要覆盖。
6. 在本目录设置自己的 Git 作者信息、重新检查文件，再提交：

```bash
git config user.name "你的公开作者名"
git config user.email "你的公开或 GitHub noreply 邮箱"
node scripts/build.mjs
node scripts/check.mjs
git status --short
git diff --cached --stat
git add .
git commit -m "Initial public template release"
```

7. 仅在仓库不存在时创建并推送，不使用强制推送：

```bash
gh repo create 用户名/multi-channel-navigation-template --public --source=. --remote=origin --description "A lightweight, responsive and configurable multi-channel navigation website template."
git push -u origin main
gh repo edit 用户名/multi-channel-navigation-template --add-topic navigation --add-topic directory-website --add-topic landing-page --add-topic responsive-design --add-topic website-template --add-topic multi-store --add-topic html --add-topic javascript
```

8. GitHub 仓库 Settings → Pages → Source 选择 **GitHub Actions**；触发工作流后确认真实演示地址，再回填 README。

这些命令要在选择正式许可证和确认目标 GitHub 账号后执行。请始终先确认目标账号与仓库内容，不要使用强制推送。
