// Renders public/og-image-tsl.jpg (1200x630). Needs the dev server running so fonts and photos resolve.
// Set BASE_URL bila dev server berjalan di port lain.
import { chromium } from 'playwright-core'
import { join } from 'node:path'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'PJS';src:url('${BASE}/node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2') format('woff2');font-weight:200 800;}
@font-face{font-family:'JBM';src:url('${BASE}/node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2') format('woff2');font-weight:100 800;}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:linear-gradient(135deg,#0b2448 0%,#12386d 52%,#1c4f93 100%);font-family:'PJS',sans-serif;color:#f8f8ff;overflow:hidden;position:relative}
.arc{position:absolute;top:-170px;right:-110px;width:500px;height:500px;border-radius:50%;border:46px solid rgba(92,196,236,.14)}
.ring{position:absolute;left:670px;top:60px;width:460px;height:460px;border-radius:50%;border:1px solid rgba(248,248,255,.16)}
.ghost{position:absolute;right:22px;top:0;font-size:172px;line-height:1;font-weight:700;letter-spacing:-.07em;color:rgba(92,196,236,.22)}
.line{position:absolute;top:28px;bottom:28px;right:242px;width:1px;background:rgba(248,248,255,.16)}
.left{position:absolute;left:58px;top:42px;bottom:40px;width:590px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:14px}
.logo{width:78px;height:66px;border-radius:18px;background:#f8f8ff;display:flex;align-items:center;justify-content:center;padding:8px 10px;box-shadow:0 18px 34px -20px rgba(0,0,0,.55)}
.logo img{width:100%;height:auto;display:block}
.brand-text b{display:block;font-size:20px;line-height:1.15;font-weight:700;letter-spacing:-.025em;color:#f8f8ff}
.brand-text span{display:block;margin-top:4px;font-family:'JBM',monospace;font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#8fd8f5}
h1{margin-top:30px;font-size:70px;line-height:.96;font-weight:600;letter-spacing:-.045em}
h1 i{font-style:normal;color:#6ccdf2}
.sub{margin-top:18px;font-size:19px;line-height:1.5;font-weight:500;color:rgba(248,248,255,.88);max-width:470px}
.website{margin-top:14px;font-family:'JBM',monospace;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#8fd8f5}
.bottom{margin-top:auto;display:flex;flex-direction:column;gap:6px}
.bottom b{font-size:18px;font-weight:700;letter-spacing:-.01em;color:#f8f8ff}
.bottom .label{font-family:'JBM',monospace;font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#8fd8f5}
.bottom em{font-family:'JBM',monospace;font-size:9px;font-style:normal;font-weight:400;letter-spacing:.08em;text-transform:uppercase;color:rgba(248,248,255,.58)}
.circ{position:absolute;border-radius:50%;overflow:hidden;box-shadow:0 28px 50px -26px rgba(0,0,0,.65)}
.circ img{width:100%;height:100%;object-fit:cover}
.a{right:200px;top:104px;width:310px;height:310px;border:4px solid rgba(248,248,255,.24);z-index:2}
.a img{object-position:center 55%}
.b{right:24px;top:54px;width:214px;height:214px;z-index:3;background:#00a3e0;border:4px solid #f8f8ff}
.b img{object-position:center 58%}
.b img,.c img{filter:grayscale(1) contrast(1.12) brightness(1.05);mix-blend-mode:multiply}
.c{right:112px;bottom:34px;width:166px;height:166px;z-index:4;background:#1f4e9c;border:4px solid #f8f8ff}
.c img{object-position:center 42%}
.badge{position:absolute;right:300px;top:248px;width:94px;height:94px;border-radius:50%;background:#f8f8ff;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 18px 34px -18px rgba(0,0,0,.55)}
.badge:before{content:'';position:absolute;inset:5px;border-radius:50%;border:1px dashed #00a3e0}
.badge b{font-size:15px;font-weight:700;letter-spacing:-.02em;color:#1f4e9c}
.badge span{font-family:'JBM',monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:#4c6179;margin-top:2px}
.cap{position:absolute;right:304px;bottom:38px;z-index:7;font-family:'JBM',monospace;font-size:8px;line-height:1.55;letter-spacing:.08em;text-transform:uppercase;color:rgba(248,248,255,.62);text-align:right}
</style></head><body>
<div class="arc"></div>
<div class="ring"></div>
<div class="ghost">117°</div>
<div class="line"></div>
<div class="left">
  <div class="brand">
    <span class="logo"><img src="${BASE}/logo-tsl-mark.png" alt=""></span>
    <span class="brand-text"><b>PT Teratai Sejahtera Line</b><span>Samarinda · Kalimantan Timur</span></span>
  </div>
  <h1>Tugboat dan Tongkang<br><i>Samarinda.</i></h1>
  <p class="sub">Charter tugboat dan tongkang untuk angkutan batu bara dari Sungai Mahakam.</p>
  <p class="website">terataisejahteraline.com</p>
  <div class="bottom">
    <b>2 × 829 HP · 300 ft · ±7.500 MT*</b>
    <span class="label">Tugboat + ponton · kapasitas angkut</span>
    <em>Foto: Company Profile PT Teratai Sejahtera Line</em>
  </div>
</div>
<div class="circ a"><img src="${BASE}/images/hero-syukur-72.webp" alt=""></div>
<div class="circ b"><img src="${BASE}/images/closing-1.webp" alt=""></div>
<div class="circ c"><img src="${BASE}/images/closing-3.webp" alt=""></div>
<div class="badge"><b>Tugboat</b><span>+ ponton</span></div>
<p class="cap">Sungai Mahakam<br>Samarinda · 0°30′S 117°09′E</p>
</body></html>`

await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
await page.screenshot({
  path: join(process.cwd(), 'public', 'og-image-tsl.jpg'),
  type: 'jpeg',
  quality: 90,
})
await browser.close()
console.log('og-image-tsl.jpg written')
