# GitHub Pages 部署脚本
# 使用方法: .\deploy.ps1

Write-Host "=== 开始部署到 GitHub Pages ===" -ForegroundColor Green

# 检查是否有 git
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "错误: 未找到 git，请先安装 git" -ForegroundColor Red
    exit 1
}

# 检查 dist 目录是否存在
if (-not (Test-Path "dist")) {
    Write-Host "错误: dist 目录不存在，请先运行 npm run build" -ForegroundColor Red
    exit 1
}

Write-Host "1. 切换到 dist 目录..." -ForegroundColor Cyan
Set-Location dist

Write-Host "2. 初始化 git 仓库..." -ForegroundColor Cyan
git init

Write-Host "3. 添加所有文件..." -ForegroundColor Cyan
git add -A

Write-Host "4. 提交更改..." -ForegroundColor Cyan
$commitMsg = "deploy $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
git commit -m $commitMsg

Write-Host "5. 推送到 gh-pages 分支..." -ForegroundColor Cyan
Write-Host ""
Write-Host "请执行以下命令完成部署：" -ForegroundColor Yellow
Write-Host "git remote add origin https://github.com/yy359011/zj-pages.git"
Write-Host "git branch -M gh-pages"
Write-Host "git push -f origin gh-pages"
Write-Host ""
Write-Host "或者，您可以手动在 dist 目录中执行上述命令" -ForegroundColor Gray

Write-Host "=== 部署准备完成 ===" -ForegroundColor Green
