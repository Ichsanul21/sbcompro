// Renders public/og-image.jpg (1200x630) with the dev server running on :5173.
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
body{width:1200px;height:630px;background:#fff;font-family:'PJS',sans-serif;color:#0f172a;overflow:hidden;position:relative}
.left{position:absolute;inset:0 auto 0 0;width:700px;padding:56px 0 44px 56px;display:flex;flex-direction:column;z-index:3}
.pills{display:flex;gap:10px;align-items:center}
.pill{font-size:14px;font-weight:700;border-radius:999px;padding:10px 19px}
.pill.navy{background:#0f172a;color:#fff;display:inline-flex;gap:9px;align-items:center}
.pill.navy i{display:block;width:7px;height:7px;border-radius:50%;background:#f40001}
.pill.gray{background:#eef2f6;color:#475569}
h1{margin-top:46px;font-size:86px;font-weight:600;letter-spacing:-0.062em;line-height:.92}
.tag{margin-top:22px;font-size:21px;font-weight:600;letter-spacing:-.02em;color:#334155;max-width:450px;line-height:1.35}
.sub{margin-top:10px;font-size:14.5px;color:#64748b;max-width:440px;line-height:1.6;font-weight:500}
.meta{margin-top:auto;display:flex;gap:12px;align-items:center;padding-top:18px;border-top:1px solid #e2e8f0;font-size:13px;color:#64748b;max-width:560px}
.meta b{color:#0f172a;font-weight:700}
.dot{width:4px;height:4px;border-radius:50%;background:#94a3b8;flex:0 0 auto}
.photo{position:absolute;right:0;top:0;width:640px;height:630px;z-index:1}
.photo img{width:100%;height:100%;object-fit:cover;object-position:56% 52%;clip-path:path('M 250 0 H 640 V 630 H 140 C 36 574 0 470 22 356 C 46 238 140 122 250 0 Z')}
.circle{position:absolute;left:566px;top:46px;width:168px;height:168px;border-radius:50%;background:#d7e5ee;z-index:0}
.badge{position:absolute;right:40px;bottom:38px;width:126px;height:126px;border-radius:50%;background:#fff;box-shadow:0 18px 42px -18px rgba(7,16,31,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:4}
.badge img{width:60px;height:60px;object-fit:contain}
.badge span{margin-top:5px;font-family:'JBM',monospace;font-size:8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.badge small{font-family:'JBM',monospace;font-size:7px;letter-spacing:.2em;color:#64748b;text-transform:uppercase;margin-top:2px}
</style></head><body>
<div class="circle"></div>
<div class="photo"><img src="${BASE}/images/hero.webp" alt=""></div>
<div class="left">
  <div class="pills"><span class="pill navy"><i></i>Since 2002</span><span class="pill gray">Galangan Kapal &amp; Shipyard</span></div>
  <h1>PT Syukur<br>Bersaudara</h1>
  <p class="tag">Membangun armada, menjaga kepercayaan di laut Nusantara.</p>
  <p class="sub">Melayani pembangunan kapal baru, reparasi, docking, dan konversi kapal serta barge untuk kebutuhan maritim domestik maupun luar negeri.</p>
  <div class="meta"><span><b>Samarinda, Kalimantan Timur</b></span><span class="dot"></span><span>(0541) 742632</span><span class="dot"></span><span>Shipyard &amp; Marine Services</span></div>
</div>
<div class="badge"><img src="${BASE}/logo-sb.png" alt=""><span>Syukur Bersaudara</span><small>Since 2002</small></div>
</body></html>`

await page.setContent(html, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(400)
await page.screenshot({ path: join(process.cwd(), 'public', 'og-image.jpg'), type: 'jpeg', quality: 88 })
await browser.close()
console.log('og-image.jpg written')
