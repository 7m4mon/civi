import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'output/pdf');
const repository = 'https://github.com/7m4mon/civi/blob/main/';
const modules = process.env.CIVI_PDF_NODE_MODULES;
const resolve = modules
  ? createRequire(path.join(path.resolve(modules), '..', 'civi-pdf-loader.cjs')).resolve
  : createRequire(import.meta.url).resolve;
const { Marked } = await import(pathToFileURL(resolve('marked')).href);
const playwright = await import(pathToFileURL(resolve('playwright')).href);
const { chromium } = playwright.default ?? playwright;
const driver = 'drivers/civi-ic7300/src/civi_ic7300/';
const overviewOnly = process.argv.includes('--overview');
const requestedEditions = process.argv.slice(2).filter(argument => argument !== '--overview');
const editions = requestedEditions.length ? requestedEditions : ['ja', 'en'];
if (editions.some(edition => edition !== 'ja' && edition !== 'en')) {
  throw new Error('Usage: node tools/build_pdf_guides.mjs [--overview] [ja] [en]');
}

const guides = [
  {
    file: 'CIVI_Overview', title: 'CIVI技術概要',
    intro: 'IC-7300をLAN経由で操作するための構成と、各インターフェースの役割。',
    titleEn: 'CIVI Technical Overview',
    introEn: 'How CIVI connects the IC-7300 to LAN clients and what each interface provides.',
    chapters: [['docs/OVERVIEW.md', '', '', 'docs/OVERVIEW_EN.md']],
  },
  {
    file: 'CIVI_SCPI_Manual', title: 'CIVI SCPIコマンドマニュアル',
    intro: 'VISA SOCKETでの接続、コマンドの書式、応答とエラー、実装済みコマンドを収録。',
    titleEn: 'CIVI SCPI Command Manual',
    introEn: 'Connecting over VISA SOCKET, command syntax, responses, errors, and the implemented command list.',
    chapters: [
      ['docs/SCPI.md', '接続とコマンドの使い方', 'Connecting and using commands', 'docs/SCPI_EN.md'],
      ['docs/COMMANDS.md', 'コマンド一覧', 'Command list'],
    ],
  },
  {
    file: 'CIVI_Python_API_Reference', title: 'CIVI Python APIリファレンス',
    intro: 'CIVI/IC-7300用Pythonドライバーの導入と操作。公開APIの署名、値の範囲、例外と復旧条件を収録。',
    titleEn: 'CIVI Python API Reference',
    introEn: 'Installing and using the Python driver for CIVI/IC-7300, with public API signatures, value ranges, exceptions, and recovery conditions.',
    chapters: [
      ['Introduction.md', '導入と使い方', 'Installation and usage'],
      ['API.md', 'APIの基本と機種固有の条件', 'API fundamentals and model-specific conditions'],
      ['REFERENCE.md', '公開APIの一覧', 'Public API reference'],
      ['BASIC.md', 'UtilityとDirect I/O', 'Utility and Direct I/O'],
      ['STATUS.md', '状態確認とエラー', 'Status and errors'],
      ['CONTROLS.md', '受信・VFO・スコープ', 'Receiver controls, VFO, and scope'],
      ['MENUS.md', 'メニュー', 'Menu settings'], ['STORAGE.md', '記録データ', 'Stored data'],
      ['HIERARCHY.md', 'バンドスタックの階層', 'Band stack hierarchy'], ['SCAN.md', 'スキャン', 'Scanning'],
      ['BANDS.md', 'バンド端・DATA・IP+', 'Band edges, DATA, and IP+'],
      ['OPERATIONS.md', '無線機の操作と復旧', 'Radio operations and recovery'],
      ['Reset.md', 'リセット', 'Reset'], ['COMPLIANCE.md', '対応環境と検証状況', 'Supported environments and verification'],
    ].map(([file, title, titleEn]) => [driver + file, title, titleEn]),
  },
  {
    file: 'CIVI_Raspberry_Pi_Setup', title: 'CIVI Raspberry Pi導入ガイド',
    intro: 'Piへのインストール、USB CI-V設定、デスクトップからの起動とHTTPSの初期設定。',
    titleEn: 'CIVI Raspberry Pi Setup Guide',
    introEn: 'Installing CIVI on the Pi, configuring USB CI-V, launching from the desktop, and setting up HTTPS.',
    chapters: [
      ['docs/PORTING.md', 'インストールと接続', 'Installation and connections', 'docs/PORTING_EN.md'],
      ['docs/RPI_DESKTOP.md', 'デスクトップから起動', 'Desktop startup'],
      ['docs/RPI_HTTPS.md', 'HTTPSの準備', 'HTTPS setup'],
    ],
  },
  {
    file: 'CIVI_LAN_and_Authentication', title: 'CIVI LAN設定・認証ガイド',
    intro: '有線LANの一時適用、確定保存と自動復元、LAN RESET、Webパスワードとローカル復旧。',
    titleEn: 'CIVI LAN Configuration and Authentication Guide',
    introEn: 'Applying, confirming, and rolling back wired LAN changes, running LAN RESET, and managing or recovering the Web password.',
    chapters: [
      ['docs/RPI_LAN_SETTINGS.md', '有線LANの設定と復旧', 'Wired LAN configuration and recovery', 'docs/RPI_LAN_SETTINGS_EN.md'],
      ['docs/RPI_HTTPS.md', 'HTTPSと証明書', 'HTTPS and certificates'],
      ['docs/WEB_PASSWORD.md', 'Webパスワードの変更・復旧', 'Changing and recovering the Web password'],
    ],
  },
];

function escape(value) {
  return value.replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
}

function slug(value) {
  return value.toLowerCase().trim().replace(/[^\p{L}\p{N}_ -]/gu, '').replace(/\s+/g, '-');
}

function sourceUrl(file) {
  return repository + file.split('/').map(encodeURIComponent).join('/');
}

function resolveLink(href, file, chapter, targets) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return href;
  const [filename, fragment] = href.split('#', 2);
  if (!filename) return '#' + chapter + (fragment ? '-' + decodeURIComponent(fragment) : '');
  const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURIComponent(filename)));
  if (targets.has(target)) return '#' + targets.get(target) + (fragment ? '-' + decodeURIComponent(fragment) : '');
  return sourceUrl(target) + (fragment ? '#' + fragment : '');
}

async function renderChapter(file, title, chapter, targets) {
  const text = await fs.readFile(path.join(root, file), 'utf8');
  const parser = new Marked({ gfm: true, async: true });
  const usedSlugs = new Map();
  parser.use({
    async walkTokens(token) {
      if (token.type === 'link') token.href = resolveLink(token.href, file, chapter, targets);
      if (token.type === 'image' && !/^[a-z]+:/i.test(token.href)) {
        const imagePath = path.resolve(root, path.posix.dirname(file), decodeURIComponent(token.href));
        if (path.extname(imagePath).toLowerCase() === '.svg') {
          const data = await fs.readFile(imagePath);
          token.href = 'data:image/svg+xml;base64,' + data.toString('base64');
        } else {
          token.href = pathToFileURL(imagePath).href;
        }
      }
      if (token.type === 'html') {
        token.text = token.text.replace(/(<a\b[^>]*(?:name|id)=")([^"]+)(")/g,
          (_, start, id, end) => start + chapter + '-' + id + end);
      }
    },
    renderer: {
      heading(token) {
        const body = this.parser.parseInline(token.tokens);
        const base = slug(body.replace(/<[^>]*>/g, ''));
        const count = usedSlugs.get(base) ?? 0;
        usedSlugs.set(base, count + 1);
        const level = Math.min(Math.max(token.depth + 1, 3), 6);
        return `<h${level} id="${chapter}-${base}${count ? '-' + count : ''}">${body}</h${level}>\n`;
      },
    },
  });
  const body = await parser.parse(text.replace(/^\uFEFF?# [^\n]+\r?\n+/, ''));
  const heading = title ? `<h2>${escape(title)}</h2>
    <p class="source"><a href="${sourceUrl(file)}">${escape(path.posix.basename(file))}</a></p>` : '';
  return `<section class="chapter" id="${chapter}">${heading}${body}</section>`;
}

const css = `
  @page { size: A4; }
  :root { color:#151e26; font: 10.2pt "Yu Gothic", "Meiryo", sans-serif; line-height:1.55; }
  body { margin: 0; } h1,h2,h3,h4,h5,h6 { line-height: 1.25; color:#142a3c; break-after:avoid; }
  h1 { font-size: 24pt; margin:0 0 10pt; } h2 { font-size: 17pt; padding-bottom:6pt; border-bottom:1px solid #aebdca; margin:0 0 3pt; }
  h3 { font-size:13pt; margin:16pt 0 5pt; } h4,h5,h6 { font-size:11pt; margin:11pt 0 4pt; }
  p { margin: 0 0 7pt; orphans:2; widows:2; } a { color:#195886; }
  .source { font-size: 8.3pt; margin-bottom:10pt; color:#516375; }
  .intro { margin: 0 0 16pt; } .contents { margin:0 0 23pt; break-inside:avoid; }
  .contents p { font-weight:700; } .contents ol { margin:0; }
  .chapter + .chapter { break-before:page; }
  ul,ol { padding-left:1.6em; } li { margin-bottom:3pt; }
  code,pre { font-family: Consolas,"Yu Gothic",monospace; overflow-wrap:anywhere; }
  code { background:#eef2f5; padding:0 0.13em; }
  pre { white-space:pre-wrap; background:#f1f4f7; border:1px solid #d6dfe6; padding:7pt; margin:7pt 0 10pt; font-size:8.7pt; line-height:1.35; }
  pre code { padding:0; background:none; }
  table { border-collapse:collapse; width:100%; margin:8pt 0 11pt; table-layout:fixed; font-size:8pt; line-height:1.38; }
  thead { display:table-header-group; } tr { break-inside:avoid; }
  th,td { vertical-align:top; text-align:left; overflow-wrap:anywhere; border:1px solid #cfd8df; padding:4pt 4pt; }
  th { background:#e3ecf3; color:#162f45; } tbody tr:nth-child(even) { background:#f6f8fa; }
  img { max-width:100%; max-height:155mm; object-fit:contain; }
  blockquote { margin:7pt 0; padding:3pt 10pt; border-left:2px solid #829cb2; }
  hr { border:none; border-top:1px solid #aebdca; }
`;

async function printGuide(browser, definition, lang) {
  const english = lang === 'en';
  const guide = {
    file: definition.file + (english ? '_EN' : ''),
    title: english ? definition.titleEn : definition.title,
    intro: english ? definition.introEn : definition.intro,
    chapters: definition.chapters.map(([file, title, titleEn, fileEn]) =>
      english ? [fileEn ?? file, titleEn] : [file, title]),
  };
  const targets = new Map(guide.chapters.map(([file], index) => [file, 'chapter-' + (index + 1)]));
  const chapters = await Promise.all(guide.chapters.map(([file, title]) => renderChapter(file, title, targets.get(file), targets)));
  const contents = guide.chapters.map(([file, title]) => `<li><a href="#${targets.get(file)}">${escape(title)}</a></li>`).join('');
  const page = await browser.newPage();
  try {
    await page.setContent(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
      <title>${escape(guide.title)}</title><style>${css}</style></head><body>
      <h1>${escape(guide.title)}</h1><p class="intro">${escape(guide.intro)}</p>
      ${chapters.length > 1 ? `<nav class="contents"><p>${english ? 'Contents' : '目次'}</p><ol>${contents}</ol></nav>` : ''}
      ${chapters.join('')}</body></html>`,
      { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: path.join(output, guide.file + '.pdf'), printBackground: true, preferCSSPageSize: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="font:9px sans-serif; color:#40556a; width:100%; text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: { top:'15mm', right:'14mm', bottom:'15mm', left:'14mm' },
      tagged: true, outline: true,
    });
    console.log(guide.file + '.pdf');
  } finally {
    await page.close();
  }
}

await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CIVI_PDF_BROWSER || undefined,
  headless: true,
});
try {
  for (const edition of editions) {
    for (const guide of guides) {
      if (!overviewOnly || guide.file === 'CIVI_Overview') await printGuide(browser, guide, edition);
    }
  }
} finally {
  await browser.close();
}
