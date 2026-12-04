# Tao Addons

Microsoft Flight Simulator 2024 的中英双语插件目录。网站由静态 HTML、CSS 和 JavaScript 构成，可直接使用 GitHub Pages 托管。

## 发布网站

1. 在 GitHub 创建公开仓库 `tao-addons`，将本目录中的文件提交到 `main` 分支根目录。保留 `.nojekyll` 文件。
2. 进入仓库的 **Settings → Pages**，在 **Source** 选择 **Deploy from a branch**。
3. 选择 **main** 和 **/ (root)**，然后点击 **Save**。部署完成后，Pages 设置页会显示网站地址。

## 添加插件

先把插件的 ZIP 上传到 GitHub Release，再将 ZIP 的直接下载地址写入 [addons.json](addons.json)。`aircraft` 对应 **Tao Aircraft Addons**，`airports` 对应 **Tao Airport**。把每个插件条目添加到所属的数组，网站会按文件中的顺序显示。

```json
{
  "name": {
    "en": "Example Add-on",
    "zh": "示例插件"
  },
  "description": {
    "en": "Short description of the add-on.",
    "zh": "简要介绍插件的用途。"
  },
  "version": "v1.0.0",
  "releaseDate": "2026-12-04",
  "downloadUrl": "https://github.com/OWNER/REPO/releases/download/v1.0.0/example.zip"
}
```

将示例值换成真实信息。用 `YYYY-MM-DD` 格式填写发布日期。提交目录更新后，GitHub Pages 会重新发布网站。

## 本地预览

在此目录中运行 `python3 -m http.server 3000`，然后打开 `http://localhost:3000/`。
