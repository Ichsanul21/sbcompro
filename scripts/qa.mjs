import { chromium } from 'playwright-core'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5173'
const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'

const browser = await chromium.launch({
  executablePath: CHROME_PATH,
  headless: true,
})

const issues = []
const info = []

async function newPage(width, height) {
  const context = await browser.newContext({ viewport: { width, height }, isMobile: width < 640, hasTouch: width < 640 })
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

async function loadLazyImages(page) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= total; y += 600) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(90)
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 15000 })
  await page.waitForTimeout(400)
}

// ---------- Desktop checks ----------
{
  const { context, page } = await newPage(1440, 900)
  await loadLazyImages(page)

  const structure = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a[href^="#"]')]
    const brokenAnchors = anchors
      .map((a) => a.getAttribute('href'))
      .filter((href) => href && href !== '#' && !document.querySelector(href))
    const images = [...document.images]
    const brokenImages = images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.src)
    const missingAlt = images.filter((img) => !img.hasAttribute('alt')).map((img) => img.src)
    const emptyAlt = images.filter((img) => img.getAttribute('alt') === '').length
    const h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.trim())
    const h2 = [...document.querySelectorAll('h2')].map((h) => h.textContent.trim())
    const h3 = document.querySelectorAll('h3').length
    const external = [...document.querySelectorAll('a[href^="http"]')].map((a) => ({
      href: a.href,
      target: a.target,
      rel: a.rel,
    }))
    const unnamedLinks = [...document.querySelectorAll('a')].filter((a) => !a.textContent.trim() && !a.getAttribute('aria-label')).length
    const telLinks = [...new Set([...document.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href')))]
    const sections = [...document.querySelectorAll('section[id]')].map((s) => s.id)
    return { brokenAnchors, brokenImages, missingAlt, emptyAlt, h1, h2, h3, external, unnamedLinks, telLinks, sections, images: images.length }
  })

  if (structure.brokenAnchors.length) issues.push(`Broken anchors: ${structure.brokenAnchors.join(', ')}`)
  if (structure.brokenImages.length) issues.push(`Broken images: ${structure.brokenImages.join(', ')}`)
  if (structure.missingAlt.length) issues.push(`Images without alt attr: ${structure.missingAlt.join(', ')}`)
  if (structure.h1.length !== 1) issues.push(`Expected one h1, got ${structure.h1.length}`)
  if (structure.unnamedLinks) issues.push(`${structure.unnamedLinks} links have no accessible name`)
  for (const link of structure.external) {
    if (link.target !== '_blank' || !link.rel.includes('noopener')) issues.push(`External link missing rel/target: ${link.href}`)
  }
  info.push(`H1: ${structure.h1.join(' | ')}`)
  info.push(`H2 (${structure.h2.length}): ${structure.h2.join(' | ')}`)
  info.push(`H3 count: ${structure.h3}; images: ${structure.images} (decorative alt="": ${structure.emptyAlt})`)
  info.push(`Sections: ${structure.sections.join(', ')}`)
  info.push(`tel hrefs: ${structure.telLinks.join(', ')}`)

  // Stacked-card layout: sections overlap (no gap), headings stay clear, footer stays square, top is white hero.
  const stack = await page.evaluate(() => {
    const sections = [...document.querySelectorAll('main > section')]
    const overlaps = sections.slice(1).map((section, index) => {
      const previous = sections[index]
      const previousRect = previous.getBoundingClientRect()
      const currentRect = section.getBoundingClientRect()
      const heading = section.querySelector('h2')?.getBoundingClientRect()
      return {
        id: section.id,
        gap: Math.round(currentRect.top - previousRect.bottom),
        headingClear: heading ? Math.round(heading.top - previousRect.bottom) : null,
        previousShadow: getComputedStyle(previous).boxShadow,
      }
    })
    const radii = sections.map((section) => getComputedStyle(section).borderBottomLeftRadius)
    const footer = document.querySelector('#kontak')
    const footerRadius = getComputedStyle(footer).borderBottomLeftRadius
    const topSection = document.elementFromPoint(8, 8)?.closest('section')?.id
    return { overlaps, radii, footerRadius, topSection }
  })
  for (const [index, item] of stack.overlaps.entries()) {
    if (item.gap >= 0) issues.push(`Section gap instead of overlap before #${item.id}: ${item.gap}px`)
    if (item.headingClear !== null && item.headingClear < 24) issues.push(`Heading too close to previous section bottom in #${item.id}: ${item.headingClear}px`)
    if (!item.previousShadow || item.previousShadow === 'none') issues.push(`Previous section before #${item.id} has no stacked shadow`)
    if (stack.radii[index] === '0px') issues.push(`Section #${stack.overlaps[index]?.id ?? 'first'} has no rounded bottom (index ${index})`)
  }
  if (stack.footerRadius !== '0px') issues.push(`Footer should not be rounded at the bottom, got ${stack.footerRadius}`)
  if (stack.topSection !== 'top') issues.push(`Area behind navbar is not part of the white hero: ${stack.topSection}`)
  info.push(`Stack overlaps: ${stack.overlaps.map((o) => `${o.id}:${o.gap}px/clear ${o.headingClear}px`).join(', ')}`)
  info.push(`Footer bottom radius: ${stack.footerRadius}; top area under navbar: #${stack.topSection}`)

  // Navbar anchor scroll should not hide the target under the fixed navbar.
  await page.locator('header nav a[href="#layanan"]').first().click()
  await page.waitForFunction(() => {
    const target = document.querySelector('#layanan')
    const top = target.getBoundingClientRect().top
    return location.hash === '#layanan' && top > 80 && top < 140
  }, null, { timeout: 5000 })
  const anchorState = await page.evaluate(() => {
    const target = document.querySelector('#layanan')
    const nav = document.querySelector('header nav')
    return {
      hash: location.hash,
      targetTop: Math.round(target.getBoundingClientRect().top),
      navBottom: Math.round(nav.getBoundingClientRect().bottom),
    }
  })
  if (anchorState.targetTop < anchorState.navBottom) issues.push(`Anchor target sits under navbar: ${JSON.stringify(anchorState)}`)
  info.push(`Navbar anchor scroll -> ${JSON.stringify(anchorState)}`)

  // Skip link should be the first Tab stop on a fresh page load.
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  const skip = await page.evaluate(() => {
    const el = document.activeElement
    const r = el.getBoundingClientRect()
    return { text: el.textContent.trim(), width: Math.round(r.width), height: Math.round(r.height), href: el.getAttribute('href') }
  })
  if (skip.href !== '#main-content' || skip.width < 20) issues.push(`Skip link not usable on first Tab: ${JSON.stringify(skip)}`)
  info.push(`First Tab focus: ${JSON.stringify(skip)}`)

  await context.close()
}

// ---------- Mobile checks ----------
{
  const { context, page } = await newPage(390, 844)
  await loadLazyImages(page)
  const toggle = page.locator('button[aria-controls="mobile-menu"]')
  await toggle.click()
  await page.waitForTimeout(300)
  const opened = await toggle.getAttribute('aria-expanded')
  const menuVisible = await page.locator('#mobile-menu').evaluate((el) => {
    const r = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    return r.height > 100 && style.visibility === 'visible' && Number(style.opacity) > 0.9
  })
  if (opened !== 'true' || !menuVisible) issues.push(`Mobile menu did not open correctly: expanded=${opened}, visible=${menuVisible}`)
  info.push(`Mobile menu open: expanded=${opened}, visible=${menuVisible}`)

  await page.keyboard.press('Escape')
  await page.waitForTimeout(250)
  const closed = await toggle.getAttribute('aria-expanded')
  if (closed !== 'false') issues.push(`Escape did not close mobile menu: ${closed}`)
  info.push(`Mobile menu Escape closed: expanded=${closed}`)

  await toggle.click()
  await page.waitForTimeout(250)
  await page.locator('#mobile-menu a[href="#layanan"]').click()
  await page.waitForFunction(() => {
    const target = document.querySelector('#layanan')
    const top = target.getBoundingClientRect().top
    return location.hash === '#layanan' && top > 80 && top < 140
  }, null, { timeout: 6000 })
  const mobileAnchor = await page.evaluate(() => {
    const target = document.querySelector('#layanan')
    const nav = document.querySelector('header nav')
    return {
      hash: location.hash,
      targetTop: Math.round(target.getBoundingClientRect().top),
      navBottom: Math.round(nav.getBoundingClientRect().bottom),
      menuExpanded: document.querySelector('button[aria-controls="mobile-menu"]').getAttribute('aria-expanded'),
    }
  })
  if (mobileAnchor.targetTop < mobileAnchor.navBottom) issues.push(`Mobile anchor hidden under navbar: ${JSON.stringify(mobileAnchor)}`)
  if (mobileAnchor.menuExpanded !== 'false') issues.push('Mobile menu did not close after choosing a link')
  info.push(`Mobile anchor scroll -> ${JSON.stringify(mobileAnchor)}`)

  const mobileLayout = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    smallTapTargets: [...document.querySelectorAll('a, button')].filter((el) => {
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0 && r.height < 40
    }).map((el) => `${(el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 28)} (${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)})`),
  }))
  if (mobileLayout.scrollW > mobileLayout.clientW) issues.push('Horizontal overflow on mobile')
  info.push(`Mobile layout: ${JSON.stringify(mobileLayout)}`)

  await context.close()
}

// ---------- Reduced motion ----------
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const revealOpacity = await page.locator('#mutu .reveal').first().evaluate((el) => getComputedStyle(el).opacity)
  if (revealOpacity !== '1') issues.push(`Reduced motion: reveal opacity is ${revealOpacity}`)
  info.push(`Reduced-motion reveal opacity: ${revealOpacity}`)
  await context.close()
}

await browser.close()
console.log(info.join('\n'))
console.log(issues.length ? `\nISSUES (${issues.length}):\n- ${issues.join('\n- ')}` : '\nQA PASSED: no issues found.')
