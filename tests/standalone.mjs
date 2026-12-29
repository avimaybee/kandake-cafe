import { chromium } from 'playwright-core'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'chrome',
  ignoreDefaultArgs: ['--hide-scrollbars'],
})
try {
  const page = await browser.newPage({ offline: true, reducedMotion: 'reduce' })
  const issues = []
  const url = pathToFileURL(resolve('demo/Kandake-Cafe.html')).href
  page.on('pageerror', (error) => issues.push(error.message))
  page.on('request', (request) => {
    if (!request.url().startsWith(url) && !/^(data|blob):/.test(request.url())) {
      issues.push('External dependency ' + request.url())
    }
  })
  page.setDefaultTimeout(12000)
  await page.goto(url)
  await page.locator('.hero-title').waitFor()
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager'
        return image.decode()
      }),
    )
    await document.fonts.ready
  })
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarWidth),
    'none',
  )
  await page.mouse.wheel(0, 270)
  await page.waitForFunction(() => window.scrollY > 0)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.locator('.language-toggle').click()
  await page.locator('[lang="hu"][aria-pressed]').click()
  await page.locator('html[lang="hu"]').waitFor()
  await page.locator('.hero-cta').click()
  await page.waitForURL('**#menu')
  await page.locator('.product-coffee').click()
  assert.equal(await page.locator('.phrase-card q').count(), 3)
  await page.keyboard.press('Escape')
  await page.locator('.visit-actions button').click()
  await page.locator('.invitation input').fill('Szia! Egy kávé?')
  const pending = page.waitForEvent('download')
  await page.locator('.invitation .button').click()
  const png = await readFile(await (await pending).path())
  assert.equal(png.toString('ascii', 1, 4), 'PNG')
  assert.ok(png.length > 50000)
  await page.locator('.invitation .close').click()
  await page.setViewportSize({ width: 640, height: 320 })
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.locator('.mobile-trigger').click()
  const nav = page.locator('.mobile-links')
  assert.equal(await nav.evaluate((el) => getComputedStyle(el).scrollbarWidth), 'none')
  await nav.hover()
  await page.mouse.wheel(0, 440)
  await page.waitForFunction(() => document.querySelector('.mobile-links').scrollTop > 0)
  await nav.locator('a[href="#menu"]').click()
  await page.locator('.product-coffee').click()
  const card = page.locator('dialog[open]')
  assert.equal(await card.evaluate((el) => getComputedStyle(el).scrollbarWidth), 'none')
  await page.setViewportSize({ width: 600, height: 242 })
  assert.ok(await card.evaluate((el) => el.scrollHeight > el.clientHeight))
  await card.hover()
  await page.mouse.wheel(0, 470)
  await page.waitForFunction(() => document.querySelector('dialog[open]').scrollTop > 0)
  await page.keyboard.press('Escape')
  await page.goto(url + '?lang=ro#menu')
  await page.locator('html[lang="ro"] #menu').waitFor()
  await page.evaluate(() => document.fonts.ready)
  assert.ok(Math.abs((await page.locator('#menu').boundingBox()).y) < 1)
  assert.deepEqual(issues, [])
  console.log(
    'Standalone demo passed with networking disabled, including all pictures and postcard export.',
  )
} finally {
  await browser.close()
}
