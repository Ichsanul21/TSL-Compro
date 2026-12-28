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
body{width:1200px;height:630px;background:#f8f8ff;font-family:'PJS',sans-serif;color:#122033;overflow:hidden;position:relative}
.arc{position:absolute;top:-150px;right:-120px;width:520px;height:520px;border-radius:50%;border:56px solid #e8f5fc}
.left{position:absolute;left:56px;top:44px;bottom:44px;width:560px;display:flex;flex-direction:column}
.brand{margin-top:0;display:flex;align-items:center;gap:12px}
.brand img{height:56px;width:auto;display:block}
.brand span{font-family:'JBM',monospace;font-size:10px;font-weight:500;line-height:1.5;letter-spacing:.1em;text-transform:uppercase;color:rgba(18,32,51,.65)}
h1{margin-top:22px;font-size:66px;line-height:.98;font-weight:600;letter-spacing:-.045em}
h1 i{font-style:normal;color:#1f4e9c}
.sub{margin-top:20px;font-size:19px;line-height:1.5;font-weight:500;color:#2f3f54;max-width:430px}
.bottom{margin-top:auto;display:flex;flex-direction:column;gap:5px}
.bottom b{font-size:16px;font-weight:600;color:#122033}
.bottom span,.bottom em{font-family:'JBM',monospace;font-size:10px;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:#4c6179}
.ghost{position:absolute;right:22px;top:6px;font-size:186px;line-height:1;font-weight:700;letter-spacing:-.07em;color:rgba(0,163,224,.16)}
.line{position:absolute;top:24px;bottom:24px;right:238px;width:1px;background:rgba(18,32,51,.15)}
.circ{position:absolute;border-radius:50%;overflow:hidden}
.circ img{width:100%;height:100%;object-fit:cover}
.a{right:224px;top:96px;width:300px;height:300px;border:1px solid rgba(18,32,51,.1);z-index:2}
.a img{object-position:center 55%}
.b{right:22px;top:42px;width:226px;height:226px;z-index:3;background:#00a3e0;border:5px solid #f8f8ff}
.b img{object-position:center 58%}
.b img,.c img{filter:grayscale(1) contrast(1.12) brightness(1.05);mix-blend-mode:multiply}
.c{right:118px;bottom:26px;width:170px;height:170px;z-index:4;background:#1f4e9c;border:4px solid #f8f8ff}
.c img{object-position:center 42%}
.badge{position:absolute;right:316px;top:238px;width:94px;height:94px;border-radius:50%;background:#f8f8ff;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 16px 30px -18px rgba(15,58,120,.45)}
.badge:before{content:'';position:absolute;inset:5px;border-radius:50%;border:1px dashed #00a3e0}
.badge b{font-size:24px;font-weight:700;letter-spacing:-.04em;color:#1f4e9c}
.badge span{font-family:'JBM',monospace;font-size:7px;letter-spacing:.12em;text-transform:uppercase;color:#4c6179;margin-top:2px}
.cap{position:absolute;right:306px;bottom:38px;z-index:7;font-family:'JBM',monospace;font-size:8px;letter-spacing:.08em;text-transform:uppercase;color:#4c6179;text-align:right}
</style></head><body>
<div class="arc"></div>
<div class="ghost">117°</div>
<div class="line"></div>
<div class="left">
  <div class="brand"><img src="${BASE}/logo-tsl-mark.png" alt=""><span>PT Teratai Sejahtera Line<br>Samarinda · Kalimantan Timur</span></div>
  <h1>Tugboat dan Tongkang<br><i>Samarinda.</i></h1>
  <p class="sub">PT Teratai Sejahtera Line melayani charter tugboat dan tongkang untuk angkutan batu bara dan muatan curah dari Sungai Mahakam.</p>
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
