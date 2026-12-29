import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

// Check real interaction surfaces. Intentionally clipped decoration, the offstage
// posters and the ink strokes around a few words do not need to fit the viewport.
const screens = [
  [280, 653],
  [300, 610],
  [320, 480],
  [360, 740],
  [393, 852],
  [414, 896],
  [480, 320],
  [540, 360],
  [568, 320],
  [640, 320],
  [740, 360],
  [812, 375],
  [852, 393],
  [896, 414],
  [932, 430],
  [1024, 480],
  [320, 568],
  [360, 640],
  [375, 667],
  [390, 844],
  [412, 915],
  [430, 932],
  [472, 860],
  [540, 720],
  [581, 800],
  [640, 820],
  [641, 820],
  [667, 375],
  [720, 960],
  [768, 1024],
  [800, 1280],
  [820, 1180],
  [844, 390],
  [916, 412],
  [990, 1024],
  [1000, 520],
  [1024, 768],
  [1024, 1366],
  [1201, 800],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 864],
  [1920, 1080],
  [2100, 900],
  [2560, 1440],
]

async function load(page, url) {
  await page.goto(url)
  await page.locator('#title').waitFor()
  await page.evaluate(async () => {
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager'
        return image.decode()
      }),
    )
    await document.fonts.ready
  })
}

async function responsive(browser, url) {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const failures = []
  try {
    for (const lang of ['en', 'ro', 'hu']) {
      await load(page, url + '?lang=' + lang)
      for (const [width, height] of screens) {
        await page.setViewportSize({ width, height })
        const issues = await page.evaluate(() => {
          const one = (s) => document.querySelector(s).getBoundingClientRect()
          const errors = []
          function collide(a, b) {
            const r = one(a),
              s = one(b)
            if (!r.height || !s.height) return
            const overlapX = Math.min(r.right, s.right) - Math.max(r.left, s.left)
            const overlapY = Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top)
            if (overlapX > 1 && overlapY > 1) errors.push(a + ' overlaps ' + b)
          }
          if (document.documentElement.scrollWidth !== innerWidth) errors.push('document overflow')
          for (const item of ['.brand', '.header-actions']) collide(item, '.desktop-links')
          for (const item of [
            '.brand',
            '.header-actions',
            '.guest-left .hello',
            '.guest-right .hello',
            '.weather',
          ]) {
            for (const copy of ['.location-label', '.intro', '.hero-cta']) collide(item, copy)
          }
          collide('.weather', '.header-actions')
          collide('.guest-left .hello', '.guest-right .hello')
          collide('.contact-links', '.return')
          collide('.contact-links', '.footer-logo')
          collide('.footer-logo', '.return')
          const tableEdge = matchMedia(
            '(max-width:640px) and (orientation:portrait), (max-width:1080px) and (max-height:540px) and (min-aspect-ratio:1.1)',
          ).matches
            ? 0.836
            : 0.784
          if (one('.hero-cta').bottom > one('.courtyard').height * tableEdge)
            errors.push('table obscures CTA')
          for (const selector of [
            'header a',
            'header button',
            '.hello',
            '.hero-title',
            '.hero-cta',
            '.intro',
            '.story-copy',
            '.story-copy summary',
            '.product',
            '.menu-heading',
            '.event-heading',
            '.poster-controls',
            '.at-middle .poster',
            '.calendar',
            '.speech figure',
            '.talk-layout .circle',
            '.contact-links a',
            '.visit-copy',
            '.visit-actions > *',
            '.footer-logo',
            '.return',
          ]) {
            for (const element of document.querySelectorAll(selector)) {
              const r = element.getBoundingClientRect()
              if (r.height && (r.left < -0.5 || r.right > innerWidth + 0.5))
                errors.push(selector + ' cut off')
            }
          }
          for (const card of document.querySelectorAll('.poster-front,.poster-back')) {
            if (card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1)
              errors.push('poster text clipped')
          }
          if (one('.voices').bottom > one('.reviews-stage').bottom + 1)
            errors.push('guest drawings leave stage')
          return errors
        })
        if (issues.length) failures.push({ lang, width, height, issues })
      }
    }
    for (const [lang, target, width, height] of [
      ['en', 'events', 1440, 900],
      ['ro', 'menu', 390, 844],
      ['hu', 'visit', 768, 1024],
      ['en', 'reviews', 1366, 768],
      ['hu', 'story', 360, 640],
    ]) {
      await page.goto('about:blank')
      await page.setViewportSize({ width, height })
      await load(page, url + '?lang=' + lang + '#' + target)
      // A short footer can be fully in view before its top reaches the viewport edge.
      const { offset, remaining } = await page.locator('#' + target).evaluate((el) => ({
        offset: el.getBoundingClientRect().top,
        remaining: document.documentElement.scrollHeight - innerHeight - scrollY,
      }))
      const atEnd = offset >= 0 && Math.abs(remaining) < 1
      if (Math.abs(offset) > 1 && !atEnd) failures.push({ lang, width, height, target, offset })
    }
    assert.deepEqual(failures, [])
    console.log(
      'Responsive controls and poster text passed across ' + screens.length + ' sizes in each language.',
    )
  } finally {
    await page.close()
  }
}

async function jump(page, selector, offset = 0) {
  await page.evaluate(
    async ({ selector, offset }) => {
      const top = document.querySelector(selector).getBoundingClientRect().top + scrollY + offset
      window.scrollTo({ top, behavior: 'instant' })
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      )
    },
    { selector, offset },
  )
}

async function swipe(page, selector) {
  const { x, y, width, height } = await page.locator(selector).boundingBox()
  const session = await page.context().newCDPSession(page)
  for (let i = 0; i <= 8; i++) {
    // Give the finger a realistic travel time and lift at rest. An instant CDP
    // fling consumes the following tap as a request to stop momentum.
    await page.waitForTimeout(i === 8 ? 170 : 37)
    await session.send('Input.dispatchTouchEvent', {
      type: i === 0 ? 'touchStart' : i === 8 ? 'touchEnd' : 'touchMove',
      touchPoints: i === 8 ? [] : [{ x: x + width * (0.8 - 0.082 * i), y: y + height / 2 }],
    })
  }
  await session.detach()
}

async function journey(browser, url, touch = false) {
  const viewport = touch ? { width: 390, height: 844 } : { width: 1366, height: 768 }
  const page = await browser.newPage({
    viewport,
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: 'no-preference',
  })
  page.setDefaultTimeout(8000)
  const issues = []
  page.on('pageerror', (e) => issues.push(e.message))
  const style = (selector, prop) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, key) => getComputedStyle(el).getPropertyValue(key), prop)
  try {
    await load(page, url)
    const clouds = await style('.clouds', 'transform')
    const cup = await style('.saucer', 'transform')
    const preview = await style('.printed', 'transform')
    const offset = await page.locator('[data-runner]').getAttribute('startOffset')
    const lights = await style('.bulb', 'filter')
    const letter = await style('.envelope', 'offset-distance')
    await jump(page, '.courtyard', 200)
    assert.notEqual(await style('.clouds', 'transform'), clouds)
    await jump(page, '#story')
    if (touch) {
      const header = await page.locator('.header').boundingBox()
      assert.ok(header.y + header.height < 0, 'Navigation should stay hidden on the first descent')
    }
    assert.notEqual(await style('.saucer', 'transform'), cup)
    await jump(page, '#menu')
    assert.notEqual(await style('.printed', 'transform'), preview)
    assert.notEqual(await page.locator('[data-runner]').getAttribute('startOffset'), offset)
    const row = page.locator('.product-fruit')
    if (touch) {
      await row.tap()
      assert.equal(await page.locator('dialog[open] #phrase-title').textContent(), 'Fruit tea')
      const note = await page.locator('.phrases q').first().textContent()
      await swipe(page, '.phrases')
      await page.waitForFunction(
        (text) => document.querySelector('.phrases q')?.textContent !== text,
        note,
      )
      await page.locator('.close').tap()
    } else {
      await row.hover()
      assert.equal(await row.getAttribute('data-active'), 'true')
      assert.equal(
        await page.locator('.illustration img').getAttribute('src'),
        await row.locator('img').getAttribute('src'),
      )
    }
    await jump(page, '#events')
    assert.notEqual(await style('.bulb', 'filter'), lights)
    const middle = page.locator('.at-middle button')
    const name = await middle.locator('.poster-title').textContent()
    if (touch) await swipe(page, '.at-middle button')
    else {
      await middle.press('ArrowRight')
      assert.equal(await middle.evaluate((el) => document.activeElement === el), true)
    }
    await page.locator('.at-middle .poster-concert').waitFor()
    assert.notEqual(await middle.locator('.poster-title').textContent(), name)
    if (touch) {
      await page.locator('.at-middle').evaluate(async (element) => {
        await new Promise((resolve) => requestAnimationFrame(resolve))
        await Promise.allSettled(
          element.getAnimations({ subtree: true }).map((animation) => animation.finished),
        )
      })
      await middle.tap()
    } else await middle.press('Enter')
    assert.equal(await middle.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('Escape')
    const travel = await page.evaluate(
      () =>
        document.querySelector('#reviews').offsetHeight -
        document.querySelector('.reviews-stage').offsetHeight,
    )
    assert.ok(travel > 100)
    for (const i of [0, 1, 2, 1, 0]) {
      await jump(page, '#reviews', (travel * (i + 0.5)) / 3)
      await page.locator('.reviews-stage[data-voice="' + i + '"]').waitFor()
      const box = await page.locator('.reviews-stage').boundingBox()
      assert.ok(Math.abs(box.y) < 1.1)
    }
    if (touch) {
      await swipe(page, '.speech')
      await page.locator('.reviews-stage[data-voice="1"]').waitFor()
      for (const selector of ['.review-prev', '.review-next']) {
        assert.ok(
          await page.locator(selector).evaluate((button) => {
            const r = button.getBoundingClientRect()
            return [-10, 0, 10].every((offset) =>
              button.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2 + offset)),
            )
          }),
        )
      }
    }
    await jump(page, '#visit')
    assert.notEqual(await style('.envelope', 'offset-distance'), letter)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(
      () => getComputedStyle(document.querySelector('.reviews-stage')).position !== 'sticky',
    )
    if (touch) {
      await jump(page, '#events')
      await page.locator('.header[data-away][data-visible]').waitFor()
      await page.locator('.mobile-trigger').tap()
      await page.locator('.mobile-links a[href="#visit"]').tap()
      await page.locator('.visit-actions button').tap()
      await page.locator('#message').fill('Meet at noon?')
      for (const [width, height] of [
        [390, 375],
        [844, 390],
        [390, 844],
      ]) {
        await page.setViewportSize({ width, height })
        await page.waitForFunction(
          (h) => document.querySelector('dialog')?.hasAttribute('data-short') === h < 510,
          height,
        )
        const box = await page.locator('.invitation .button').boundingBox()
        assert.ok(box.y + box.height <= height + 1 && box.x >= 0 && box.x + box.width <= width + 1)
      }
      await page.locator('.close').tap()
    }
    await jump(page, '.courtyard', 240)
    assert.equal(await style('.clouds', 'transform'), clouds)
    assert.deepEqual(issues, [])
    console.log(
      'Scroll effects, ' +
        (touch ? 'touch and swipe' : 'hover and keyboard') +
        ' and live reduced motion passed.',
    )
  } finally {
    await page.close()
  }
}

const server = await preview({ preview: { host: '127.0.0.1', port: 4189, open: false } })
try {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' })
  try {
    const url = server.resolvedUrls.local[0]
    await journey(browser, url)
    await journey(browser, url, true)
    await responsive(browser, url)
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
