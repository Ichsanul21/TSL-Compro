// QA otomatis dengan Playwright terhadap dev server atau preview.
// Jalankan: npm run dev, lalu npm run qa (BASE_URL=http://127.0.0.1:5173)
import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await chromium.launch({ executablePath: CHROME_PATH, headless: true })
const issues = []
const info = []

async function openPage(width, height, options = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < 640,
    hasTouch: width < 640,
    reducedMotion: options.reducedMotion,
  })
  const page = await context.newPage()
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(`console error: ${msg.text()}`)
  })
  page.on('pageerror', (err) => issues.push(`page error: ${err.message}`))
  page.on('response', (res) => {
    if (res.status() >= 400) issues.push(`HTTP ${res.status()}: ${res.url()}`)
  })
  page.on('requestfailed', (req) => issues.push(`request failed: ${req.url()}`))
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  return { context, page }
}

async function scrollThrough(page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= total; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(40)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
}

// Desktop
{
  const { context, page } = await openPage(1440, 900)
  await scrollThrough(page)

  const data = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a[href^="#"]')]
    const brokenAnchors = anchors
      .map((a) => a.getAttribute('href'))
      .filter((href) => href && href !== '#' && !document.querySelector(href))
    const images = [...document.images]
    const missingAlt = images.filter((img) => !img.hasAttribute('alt')).map((img) => img.src)
    const brokenImages = images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
    const formControls = document.querySelectorAll('form, input, textarea').length
    const selects = [...document.querySelectorAll('select')].map((el) => ({
      id: el.id,
      inContact: Boolean(el.closest('#kontak')),
      labelled: Boolean(el.id && document.querySelector(`label[for="${el.id}"]`)),
      options: el.options.length,
    }))
    const h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.trim())
    const h2 = [...document.querySelectorAll('h2')].length
    const sections = [...document.querySelectorAll('section[id]')].map((s) => s.id)
    const waLinks = [...document.querySelectorAll('a[href^="https://wa.me/"]')]
      .filter((a) => a.getClientRects().length > 0)
      .map((a) => ({
        href: a.href,
        text: a.textContent.trim(),
      }))
    const placeholders = [...document.querySelectorAll('[role="note"]')].map((n) => n.textContent.trim())
    const external = [...document.querySelectorAll('a[href^="http"]')].map((a) => ({
      href: a.href,
      target: a.target,
      rel: a.rel,
    }))
    const unnamed = [...document.querySelectorAll('a')].filter(
      (a) => !a.textContent.trim() && !a.getAttribute('aria-label'),
    ).length
    const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => Number(h.tagName[1]))
    const skipped = headings.some((level, i) => i > 0 && level > headings[i - 1] + 1)
    const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth
    const font = getComputedStyle(document.body).fontFamily
    const bg = getComputedStyle(document.body).backgroundColor
    return {
      brokenAnchors,
      images: images.length,
      missingAlt,
      brokenImages,
      formControls,
      selects,
      h1,
      h2,
      sections,
      waLinks,
      placeholders,
      external,
      unnamed,
      skipped,
      overflow,
      font,
      bg,
    }
  })

  if (data.brokenAnchors.length) issues.push(`Broken anchors: ${data.brokenAnchors.join(', ')}`)
  if (data.missingAlt.length) issues.push(`Images without alt: ${data.missingAlt.join(', ')}`)
  if (data.brokenImages.length) issues.push(`Broken images: ${data.brokenImages.join(', ')}`)
  if (data.formControls !== 0) issues.push(`Found ${data.formControls} form/input/textarea elements; expected 0`)
  if (data.selects.length !== 1) {
    issues.push(`Expected exactly one select, got ${data.selects.length}`)
  } else {
    const select = data.selects[0]
    if (!select.inContact || select.id !== 'kebutuhan' || !select.labelled) {
      issues.push(`Contact select must be #kebutuhan inside #kontak with a label: ${JSON.stringify(select)}`)
    }
  }
  if (data.h1.length !== 1) issues.push(`Expected one h1, got ${data.h1.length}`)
  if (data.unnamed) issues.push(`${data.unnamed} links without accessible name`)
  if (data.skipped) issues.push('Heading levels skip a step')
  if (data.overflow) issues.push('Horizontal overflow at 1440')
  for (const link of data.external) {
    if (link.href.startsWith('https://wa.me/')) continue
    if (link.target !== '_blank' || !link.rel.includes('noopener')) {
      issues.push(`External link missing target/rel: ${link.href}`)
    }
  }
  if (data.waLinks.length !== 7) issues.push(`Expected 7 visible WhatsApp links, got ${data.waLinks.length}`)
  for (const link of data.waLinks) {
    const url = new URL(link.href)
    if (!/^\d{8,15}$/.test(url.pathname.replace('/', ''))) issues.push(`Bad wa.me number: ${link.href}`)
    if (!url.searchParams.get('text')) issues.push(`wa.me link without prefilled text: ${link.href}`)
  }
  const expectSections = ['top', 'tentang', 'kapabilitas', 'layanan', 'grup', 'kontak']
  for (const id of expectSections) {
    if (!data.sections.includes(id)) issues.push(`Missing section #${id}`)
  }

  info.push(`H1: ${data.h1.join(' | ')}`)
  info.push(`Sections: ${data.sections.join(', ')}`)
  info.push(`Form/input/textarea: ${data.formControls}; selects: ${data.selects.length}; images: ${data.images}`)
  info.push(`WhatsApp links: ${data.waLinks.length}; placeholder notes: ${data.placeholders.length}`)
  info.push(`Body font: ${data.font}; background: ${data.bg}`)
  await context.close()
}

// Viewport widths
for (const [w, h] of [
  [360, 740],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
]) {
  const { context, page } = await openPage(w, h)
  await scrollThrough(page)
  const result = await page.evaluate(() => {
    const doc = document.documentElement
    const overflow = doc.scrollWidth > doc.clientWidth
    const wide = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)
      })
      .filter((el) => !el.closest('[aria-hidden="true"]') && !el.closest('.sr-only'))
      .filter((el) => !el.matches('.hero-photo, .ghost-shift, .drift-a, .drift-b, .drift-c, .badge-ring'))
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`)
    const smallTargets = [...document.querySelectorAll('a, button')]
      .filter((el) => {
        if (el.closest('.sr-only') || el.closest('.skip-link')) return false
        const style = getComputedStyle(el)
        if (style.visibility === 'hidden' || style.display === 'none') return false
        const r = el.getBoundingClientRect()
        return r.width > 0 && (r.height < 44 || r.width < 44)
      })
      .slice(0, 6)
      .map((el) => `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 24)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`)
    return { overflow, wide, smallTargets }
  })
  if (result.overflow) issues.push(`Horizontal overflow at ${w}px`)
  if (result.wide.length) issues.push(`Elements outside viewport at ${w}px: ${result.wide.join('; ')}`)
  if (result.smallTargets.length) issues.push(`Targets under 44px at ${w}px: ${result.smallTargets.join(' | ')}`)
  info.push(`Viewport ${w}px: overflow=${result.overflow}; small targets=${result.smallTargets.length ? result.smallTargets.join(' | ') : 'none'}`)
  await context.close()
}

// Mobile menu
{
  const { context, page } = await openPage(390, 844)
  const trigger = page.locator('button[aria-controls="mobile-menu"]')
  await trigger.click()
  const menuOpen = await page.locator('#mobile-menu').isVisible()
  if (!menuOpen) issues.push('Mobile menu did not open')
  await page.keyboard.press('Escape')
  const menuClosed = !(await page.locator('#mobile-menu').isVisible())
  if (!menuClosed) issues.push('Mobile menu did not close on Escape')
  const focusBack = await trigger.evaluate((el) => el === document.activeElement)
  if (!focusBack) issues.push('Focus did not return to menu trigger after Escape')
  await trigger.click()
  await page.locator('#mobile-menu a[href="#tentang"]').click()
  await page.waitForTimeout(200)
  const closedAfterNav = !(await page.locator('#mobile-menu').isVisible())
  if (!closedAfterNav) issues.push('Mobile menu did not close after link click')
  await context.close()
}

// Reduced motion
{
  const { context, page } = await openPage(1440, 900, { reducedMotion: 'reduce' })
  const hiddenReveals = await page.evaluate(
    () => [...document.querySelectorAll('.reveal')].filter((el) => getComputedStyle(el).opacity !== '1').length,
  )
  if (hiddenReveals) issues.push(`${hiddenReveals} reveal elements not visible under reduced motion`)
  await context.close()
}

// Header on scroll: floating pill shrinks and deepens its shadow after 32px
{
  const { context, page } = await openPage(1440, 900)
  const nav = page.locator('[data-navbar]')
  const beforeClass = (await nav.getAttribute('class')) || ''
  const before = await nav.boundingBox()
  await page.evaluate(() => window.scrollTo(0, 700))
  await page.waitForTimeout(450)
  const afterClass = (await nav.getAttribute('class')) || ''
  const after = await nav.boundingBox()
  if (!beforeClass.includes('max-w-[1280px]') || !beforeClass.includes('sm:h-[72px]')) {
    issues.push(`Navbar idle state mismatch: ${beforeClass}`)
  }
  if (!afterClass.includes('max-w-[1180px]') || !afterClass.includes('h-16') || !afterClass.includes('shadow-[var(--shadow-strong)]')) {
    issues.push(`Navbar scrolled state mismatch: ${afterClass}`)
  }
  if (!afterClass.includes('transition-all duration-300 ease-out')) {
    issues.push('Navbar is missing the 300ms ease-out transition')
  }
  if (!before || !after) {
    issues.push('Navbar bounding box missing')
  } else if (!(after.width < before.width - 60) || !(after.height < before.height - 4)) {
    issues.push(`Navbar did not shrink: ${Math.round(before.width)}x${Math.round(before.height)} -> ${Math.round(after.width)}x${Math.round(after.height)}`)
  }
  info.push(
    `Navbar pill: ${before ? `${Math.round(before.width)}x${Math.round(before.height)}` : '?'} -> ${after ? `${Math.round(after.width)}x${Math.round(after.height)}` : '?'} setelah scroll, shadow menguat`,
  )
  await context.close()
}

// Contact selector updates the WhatsApp message
{
  const { context, page } = await openPage(1440, 900)
  const select = page.locator('#kontak select#kebutuhan')
  if ((await select.count()) !== 1) {
    issues.push('Contact select #kebutuhan not found')
  } else {
    const optionCount = await select.locator('option').count()
    if (optionCount < 4) issues.push(`Contact select has only ${optionCount} options`)
    await select.selectOption('freightCharter')
    const cta = page.locator('#kontak a[href^="https://wa.me/"]').first()
    const href = await cta.getAttribute('href')
    const decoded = href ? decodeURIComponent(href) : ''
    if (!decoded.includes('Freight Charter')) issues.push('Selecting Freight Charter did not update WhatsApp link')
    if (!(await cta.textContent())?.includes('Freight Charter')) issues.push('CTA label did not follow the selection')
    await select.selectOption('availability')
    await page.waitForFunction(() => {
      const link = document.querySelector('#kontak a[href^="https://wa.me/"]')
      return Boolean(link && decodeURIComponent(link.getAttribute('href') || '').includes('ketersediaan armada tugboat'))
    }, { timeout: 2000 }).catch(() => {})
    const href2 = await cta.getAttribute('href')
    if (!href2 || !decodeURIComponent(href2).includes('ketersediaan armada tugboat')) {
      issues.push('Switching back to availability did not update WhatsApp link')
    }
    info.push(`Contact select: ${optionCount} options, dynamic CTA and wa.me link verified`)
  }
  await context.close()
}

// Skip link
{
  const { context, page } = await openPage(1440, 900)
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim())
  if (focused !== 'Lewati ke konten utama') issues.push(`First Tab stop is not skip link: ${focused}`)
  await context.close()
}

await browser.close()

for (const line of info) console.log(`INFO ${line}`)
if (issues.length) {
  console.error(`\nQA FAIL (${issues.length})`)
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}
console.log('\nQA PASS')
