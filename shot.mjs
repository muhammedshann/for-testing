// Verification helper: drive the real Chrome, scroll through to fire all
// scroll-reveals, then capture full-page + per-section screenshots.
import puppeteer from 'puppeteer-core'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const URL = process.argv[2] || 'http://localhost:5473/?nosmooth'
const OUT = process.argv[3] || '/private/tmp/claude-501/-Users-muhammedshan-Documents-codes/8ea2fa65-9386-4c06-8223-40d8458e2c4f/scratchpad'
const W = 1440
const H = 900

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: [`--window-size=${W},${H}`, '--hide-scrollbars', '--force-device-scale-factor=1'],
  defaultViewport: { width: W, height: H },
})
const page = await browser.newPage()
await page.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 })
await new Promise((r) => setTimeout(r, 4500)) // preloader

// scroll through slowly so every reveal fires (they're once:true → stay shown)
const total = await page.evaluate(() => document.body.scrollHeight)
for (let y = 0; y <= total; y += 300) {
  await page.evaluate((y) => window.scrollTo(0, y), y)
  await new Promise((r) => setTimeout(r, 90))
}
await new Promise((r) => setTimeout(r, 600))
await page.evaluate(() => window.scrollTo(0, 0))
await new Promise((r) => setTimeout(r, 400))

await page.screenshot({ path: `${OUT}/full.png`, fullPage: true })

// per-section viewport shots
const ids = ['#hero', '#about', '#experience', '#ingredients', '#map-desktop', '#cta', '#footer']
for (const id of ids) {
  const top = await page.evaluate((id) => {
    const el = document.querySelector(id)
    if (!el) return null
    return el.getBoundingClientRect().top + window.scrollY
  }, id)
  if (top == null) continue
  await page.evaluate((y) => window.scrollTo(0, y), top)
  await new Promise((r) => setTimeout(r, 500))
  await page.screenshot({ path: `${OUT}/sec_${id.replace('#', '')}.png` })
}

console.log('total height', total)
await browser.close()
