import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'

const problems = []
const testCases = [
  { lang: 'en', width: 1440, height: 900, note: 'See you at eleven?' },
  { lang: 'ro', width: 390, height: 844, note: 'Ce zici de vineri la unsprezece?' },
  { lang: 'hu', width: 768, height: 1024, note: 'Pénteken 11-kor?' },
]

async function checkAccessibility(page, surface) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  for (const violation of violations) {
    problems.push(
      `${surface} – ${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
    )
  }
}

async function checkVisit(browser, url, { lang, width, height, note }) {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: 'reduce',
    acceptDownloads: true,
    hasTouch: width < 1000,
  })
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(response.url() + ' ' + response.status())
  })
  try {
    await page.goto(url)
    await page.locator('.hello[lang="ro"]').click()
    await page.locator('html[lang="ro"] .hello[lang="hu"]').click()
    await page.locator('html[lang="hu"] .hello[lang="en"]').click()
    await page.locator('html[lang="en"]').waitFor()
    await page.locator('.language-toggle').click()
    await page.locator(`#language-list button[lang="${lang}"]`).click()
    await page.locator(`html[lang="${lang}"]`).waitFor()
    await page.reload()
    await page.locator(`html[lang="${lang}"] #main`).waitFor()
    await page.evaluate(() => document.fonts.ready)
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    assert.equal(
      await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarWidth),
      'none',
    )
    assert.equal(await page.evaluate(() => document.documentElement.clientWidth), width)
    await page.keyboard.press('PageDown')
    await page.waitForFunction(() => window.scrollY > 0)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    const brokenAnchors = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.filter((link) => !document.querySelector(link.hash)).map((link) => link.hash),
      )
    assert.deepEqual(brokenAnchors, [])
    await checkAccessibility(page, lang)
    await page.locator('.sun').click()
    assert.equal(await page.locator('#top').getAttribute('data-evening'), 'true')
    if (lang === 'en') await checkAccessibility(page, 'evening')
    await page.locator('.sun').click()
    assert.equal(await page.locator('#top').getAttribute('data-evening'), 'false')

    if (width < 1000) {
      await page.locator('.mobile-trigger').click()
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('.mobile-trigger').getAttribute('aria-expanded'), 'false')
      await page.locator('.mobile-trigger').click()
    }
    await page.locator('nav a[href="#story"]:visible').click()
    await page.waitForURL('**#story')
    await page.locator('#story summary').press('Enter')
    assert.equal(await page.locator('#story details[open]').count(), 1)
    await page.locator('#story summary').press('Enter')
    await page.locator('.hero-cta').click()
    assert.equal(new URL(page.url()).hash, '#menu')

    assert.equal(await page.locator('.product').count(), 8)
    for (const product of await page.locator('.product').all()) {
      await product.focus()
      await page.keyboard.press('Enter')
      const dialog = page.locator('.phrase-card[open]')
      await dialog.waitFor()
      assert.equal(await dialog.evaluate((el) => getComputedStyle(el).scrollbarWidth), 'none')
      const phrases = dialog.locator('q')
      assert.equal(await phrases.count(), 3)
      const original = await phrases.allTextContents()
      if (lang === 'ro' && (await product.evaluate((el) => el.classList.contains('product-coffee'))))
        await checkAccessibility(page, 'phrase card')
      await dialog.locator('button').last().click()
      assert.notDeepEqual(await phrases.allTextContents(), original)
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      assert.equal(await product.evaluate((el) => document.activeElement === el), true)
    }

    const next = page.locator('.poster-controls button').last()
    const live = page.locator('#events [aria-live="polite"]')
    const titles = new Set()
    for (let i = 0; i < 3; i++) {
      titles.add(await live.locator('h3').innerText())
      await next.press('ArrowRight')
    }
    assert.equal(titles.size, 3)
    const centerPoster = page.locator('.at-middle button')
    assert.equal(
      await centerPoster.locator('.poster-back').evaluate((el) => getComputedStyle(el).opacity),
      '0',
    )
    await centerPoster.click()
    assert.equal(
      await centerPoster.locator('.poster-front').evaluate((el) => getComputedStyle(el).opacity),
      '0',
    )
    assert.equal(await centerPoster.getAttribute('aria-expanded'), 'true')
    if (lang === 'hu') await checkAccessibility(page, 'turned poster')
    await page.keyboard.press('Escape')
    assert.equal(await centerPoster.getAttribute('aria-expanded'), 'false')
    assert.equal(await live.locator('h3').innerText(), [...titles][0])

    const people = page.locator('.voice')
    const quotes = new Set()
    const original = await page.locator('.speech figcaption span').textContent()
    for (const person of await people.all()) {
      await person.click()
      assert.equal(await person.getAttribute('aria-pressed'), 'true')
      quotes.add(await page.locator('.speech q').textContent())
      const source = new URL(await page.locator('.speech a').getAttribute('href'))
      assert.ok(source.protocol === 'https:')
    }
    assert.equal(quotes.size, 3)
    await page.locator('.review-next').click()
    assert.equal(await page.locator('.speech figcaption span').textContent(), original)
    await page.locator('.review-prev').press('Enter')
    assert.equal(await people.last().getAttribute('aria-pressed'), 'true')
    await page.keyboard.press('ArrowRight')
    assert.equal(await people.first().getAttribute('aria-pressed'), 'true')
    assert.equal(
      await page.locator('.visit-actions a').getAttribute('href'),
      'https://maps.app.goo.gl/riY6R1Mm9ofuYF6K7?g_st=iw',
    )

    const trigger = page.locator('.visit-actions button')
    await trigger.click()
    const invite = page.locator('.invitation[open]')
    await invite.locator('input').fill(note)
    await invite.locator('.button:enabled').waitFor()
    if (lang === 'en') await checkAccessibility(page, 'postcard')
    const download = page.waitForEvent('download')
    await invite.locator('.button').click()
    const file = await download
    assert.equal(file.suggestedFilename(), `Kandake-${lang}.png`)
    const png = await readFile(await file.path())
    assert.equal(png.toString('ascii', 1, 4), 'PNG')
    assert.equal(png.readUInt32BE(16), 1600)
    assert.equal(png.readUInt32BE(20), 1050)
    await invite.locator('.close').click()
    assert.equal(await trigger.evaluate((el) => document.activeElement === el), true)
    console.log(`Passed ${lang.toUpperCase()} at ${width} × ${height}`)
  } finally {
    await context.close()
  }
}

const server = await preview({ preview: { host: '127.0.0.1', port: 4187, open: false } })
try {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || 'chrome',
    ignoreDefaultArgs: ['--hide-scrollbars'],
  })
  try {
    for (const options of testCases) await checkVisit(browser, server.resolvedUrls.local[0], options)
    assert.deepEqual(problems, [])
    console.log('No broken assets, page errors or automated WCAG violations found in the tested states.')
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
