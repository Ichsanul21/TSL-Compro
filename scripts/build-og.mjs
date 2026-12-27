// Renders public/og-image.jpg (1200x630). Needs the dev server running so fonts and photos resolve.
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
body{width:1200px;height:630px;background:#f8f8ff;font-family:'PJS',sans-serif;color:#0f172a;overflow:hidden;position:relative}
.arc{position:absolute;top:-150px;right:-120px;width:520px;height:520px;border-radius:50%;border:56px solid #fff1f1}
.left{position:absolute;left:56px;top:44px;bottom:44px;width:560px;display:flex;flex-direction:column}
.brand{margin-top:0;display:flex;align-items:center;gap:12px}
.brand b{font-size:24px;font-weight:600;letter-spacing:-.04em;color:#c50000}
.brand span{font-family:'JBM',monospace;font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:rgba(15,23,42,.6)}
h1{margin-top:28px;font-size:78px;line-height:.98;font-weight:600;letter-spacing:-.045em}
h1 i{font-style:normal;color:#c50000}
.sub{margin-top:20px;font-size:19px;line-height:1.5;font-weight:500;color:#334155;max-width:430px}
.bottom{margin-top:auto;display:flex;flex-direction:column;gap:5px}
.bottom b{font-size:16px;font-weight:600;color:#0f172a}
.bottom span,.bottom em{font-family:'JBM',monospace;font-size:10px;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#475569}
.ghost{position:absolute;right:22px;top:6px;font-size:186px;line-height:1;font-weight:700;letter-spacing:-.07em;color:rgba(244,0,1,.1)}
.line{position:absolute;top:24px;bottom:24px;right:238px;width:1px;background:rgba(15,23,42,.15)}
.circ{position:absolute;border-radius:50%;overflow:hidden}
.circ img{width:100%;height:100%;object-fit:cover}
.a{right:224px;top:96px;width:300px;height:300px;border:1px solid rgba(15,23,42,.1);z-index:2}
.a img{object-position:center 55%}
.b{right:22px;top:42px;width:226px;height:226px;z-index:3;background:#f40001;border:5px solid #f8f8ff}
.b img{object-position:center 58%}
.b img,.c img{filter:grayscale(1) contrast(1.12) brightness(1.05);mix-blend-mode:multiply}
.c{right:118px;bottom:26px;width:170px;height:170px;z-index:4;background:#c50000;border:4px solid #f8f8ff}
.c img{object-position:center 42%}
.badge{position:absolute;right:316px;top:238px;width:94px;height:94px;border-radius:50%;background:#f8f8ff;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 16px 30px -18px rgba(120,0,0,.5)}
.badge:before{content:'';position:absolute;inset:5px;border-radius:50%;border:1px dashed #f40001}
.badge b{font-size:24px;font-weight:700;letter-spacing:-.04em;color:#c50000}
.badge span{font-family:'JBM',monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:#475569;margin-top:2px}
.cap{position:absolute;right:306px;bottom:38px;z-index:7;font-family:'JBM',monospace;font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:#475569;text-align:right}
</style></head><body>
<div class="arc"></div>
<div class="ghost">117°</div>
<div class="line"></div>
<div class="left">
  <div class="brand"><b>TSL.</b><span>PT Teratai Sejahtera Line · Samarinda</span></div>
  <h1>Menuntun dari<br><i>Mahakam.</i></h1>
  <p class="sub">Satu tugboat menuntun. Satu tongkang membawa. Ada muatan yang harus tiba di antara keduanya.</p>
  <div class="bottom"><b>1 set · 2 × 829 HP · 300 ft · ±7.500 MT*</b><span>Tugboat + tongkang · kapasitas angkut</span><em>Ilustrasi suasana · Foto: PT Syukur Bersaudara</em></div>
</div>
<div class="circ a"><img src="${BASE}/images/hero.webp" alt=""></div>
<div class="circ b"><img src="${BASE}/images/closing-1.webp" alt=""></div>
<div class="circ c"><img src="${BASE}/images/closing-3.webp" alt=""></div>
<div class="badge"><b>1 set</b><span>Tug + barge</span></div>
<p class="cap">Sungai Mahakam<br>Samarinda · 0°30′S 117°09′E</p>
</body></html>`

await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(300)
await page.screenshot({ path: join(process.cwd(), 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
await browser.close()
console.log('og-image.jpg written')
