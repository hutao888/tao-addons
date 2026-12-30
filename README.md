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

## Tao HUD 累计下载量

官网累计统计本仓库各公开 Tao HUD 版本（含测试版）安装 ZIP 的 GitHub 下载量，不含源码压缩包或其他平台。网站合并现有附件计数与历史快照，按附件 ID 去重。已写入快照的计数在附件下架后仍保留。

替换同名 ZIP 时，优先把旧附件改名为带有 -archive-日期 后缀的 ZIP，再上传同名新包。这样旧附件 ID 和完整的计数都会保留，官网当前下载链接也不变。如果必须删除旧附件，先登录 GitHub CLI，在仓库目录运行 node scripts/sync-hud-downloads.cjs，等成功后再删除，避免漏掉最后一次同步之后的下载。GitHub 无法补查在首次记录前已经删除的附件计数。

## 本地预览

在此目录中运行 `python3 -m http.server 3000`，然后打开 `http://localhost:3000/`。

## 许可 / License

[MIT-NC · Tao Addons 非商业许可](LICENSE)

仅限非商业用途。商业使用须事先取得书面许可。第三方内容保留各自许可。

Noncommercial use only. Commercial use requires prior written permission. Third-party materials retain their own licenses.
