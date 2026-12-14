# 配布用PDFの生成

[文書案内](INDEX.md)に掲載したPDFは、各Markdownから生成します。本文の修正は元のMarkdownに反映し、PDFを作り直してください。章の組み合わせは [build_pdf_guides.mjs](../tools/build_pdf_guides.mjs) の定義を参照してください。

## 再生成

リポジトリのルートで実行します。Node.js、Marked、Playwrightと、Playwrightが利用できるChromium系ブラウザーが必要です。以下はPowerShellで、依存関係を作業用ディレクトリに入れる例です。

```powershell
npm install --prefix ./tmp/pdf-deps marked playwright
$env:CIVI_PDF_NODE_MODULES = (Resolve-Path ./tmp/pdf-deps/node_modules).Path
$env:CIVI_PDF_BROWSER = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
node tools/build_pdf_guides.mjs
```

`CIVI_PDF_BROWSER` を指定しない場合は、Playwrightが導入済みのChromiumを使用します。生成先は `output/pdf/` です。

引数なしで日本語版と英語版の両方を生成します。英語版だけなら `node tools/build_pdf_guides.mjs en`、日本語版だけなら `node tools/build_pdf_guides.mjs ja` を実行します。英語版のファイル名には `_EN` が付きます。

日本語原稿を更新する際は、対応する英語原稿にも反映してください。[SCPI](SCPI_EN.md)、[Pi導入](PORTING_EN.md)、[有線LAN](RPI_LAN_SETTINGS_EN.md) に英語原稿があります。既存の英語Markdownは両版で共用します。

技術概要だけを生成するには `node tools/build_pdf_guides.mjs --overview` を実行します。[日本語](OVERVIEW.md)と[英語](OVERVIEW_EN.md)の原稿は同じ[接続図](civi-connection.svg)を参照します。
