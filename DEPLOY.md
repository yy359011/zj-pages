# GitHub Pages 部署指南

## 项目信息
- GitHub 用户名: yy359011
- 仓库名称: zj-pages
- 部署地址: https://yy359011.github.io/zj-pages/

## 前置准备

### 1. 在 GitHub 上创建仓库
1. 访问 https://github.com/new
2. 仓库名称填写: `zj-pages`
3. 设置为 Public 或 Private (Public 推荐)
4. 点击 "Create repository"

### 2. 完成本地配置
Vite 已配置 base 路径为 `/zj-pages/`

## 部署步骤

### 方法一：使用部署脚本 (推荐)

在 PowerShell 中执行：
```powershell
.\deploy.ps1
```

然后按提示手动执行剩余命令。

### 方法二：手动部署

#### 步骤 1: 构建项目
```powershell
npm run build
```

#### 步骤 2: 部署 dist 目录
```powershell
# 进入 dist 目录
cd dist

# 初始化 git
git init
git add -A
git commit -m "deploy"

# 添加远程仓库
git remote add origin https://github.com/yy359011/zj-pages.git

# 推送到 gh-pages 分支
git branch -M gh-pages
git push -f origin gh-pages
```

## GitHub Pages 设置

部署成功后：

1. 访问 https://github.com/yy359011/zj-pages/settings/pages
2. 在 "Build and deployment" 部分：
   - Source: Deploy from a branch
   - Branch: gh-pages / (root)
3. 点击 "Save"

稍等几分钟，您的网站就会在以下地址可用：
https://yy359011.github.io/zj-pages/

## 更新部署

每次修改代码后，重新执行：
```powershell
npm run build
```
然后再次执行部署步骤。

## 注意事项

- `gh-pages` 分支会被强制覆盖，不要在该分支上进行开发
- 首次部署可能需要 5-10 分钟才能生效
- 如果遇到 CORS 问题，可能需要调整 API 配置
