// From frontend: npm run build, then node tests/geko-smoke.mjs.
// Use installed playwright-core or set GEKO_PLAYWRIGHT to its absolute directory.
// GEKO_CHROMIUM optionally points to a local Chromium executable.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { preview } from 'vite'

const { chromium } = process.env.GEKO_PLAYWRIGHT
  ? createRequire(import.meta.url)(process.env.GEKO_PLAYWRIGHT)
  : await import('playwright-core')

// Test-only records have deliberately distinct IDs, labels and response shapes.
const contacts = { email: 'test@example.invalid', phone: '+123', map: 'https://example.invalid/map' }
const guest = { full_name: 'QA', email: contacts.email, whatsapp: '+123' }
const statuses = ['completed', 'happening', 'upcoming']
const posts = []
const failures = []
let releaseContact
const pendingContact = new Promise(resolve => { releaseContact = resolve })
let failEvents = false

function fixture(path, query) {
  const language = query.get('language')
  if (!['en', 'am', 'ru'].includes(language)) failures.push(`Missing language on ${path}`)
  const categories = [1, 2].map(id => ({ id, translations: [{ language, text: `D${id}-${language}` }] }))
  const courses = Array.from({ length: 8 }, (_, i) => ({
    id: i + 11, category: categories[i % 2],
    translations: [{ language, title: `C${i + 11}-${language}` }],
  }))
  const events = statuses.map((status, i) => ({
    id: i + 21, status, date: '2026-08-01',
    translations: [{ language, title: `E${i}-${language}` }],
    gallery: [{ id: 1, image: '/images/logo.webp' }, { id: 2, image: '/images/mer_masin.webp' }],
  }))
  switch (path) {
    case 'ui-blocks': return [{ key: 'footer', payload: contacts }]
    case 'categories': return categories
    case 'categories/2': return categories[1]
    case 'popular_courses': return { results: courses }
    case 'courses/2': return courses.filter(course => course.category.id === 2)
    case 'popular_courses/12': return courses[1]
    case 'comments': {
      const target = query.get('category') || query.get('popular_course')
      if (query.has('category') === query.has('popular_course')) failures.push('Invalid comment target')
      return [{ id: 9, full_name: 'QA', text: `Approved ${target}`, is_approved: true }]
    }
    case 'events': return events.filter(event => event.status === query.get('status'))
    case 'events/23': return events[2]
    case 'teams':
    case 'lesson_info':
    case 'reviews': return []
    default: failures.push(`Unexpected GET ${path}`); return []
  }
}

const server = await preview({
  root: fileURLToPath(new URL('../', import.meta.url)), configFile: false,
  preview: { host: '127.0.0.1', port: 0 },
})
const baseURL = server.resolvedUrls.local[0]
let browser
try {
  browser = await chromium.launch({ headless: true, executablePath: process.env.GEKO_CHROMIUM })
  const page = await browser.newPage({
    baseURL, viewport: { width: 375, height: 812 },
    serviceWorkers: 'block', reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(8000)
  page.on('pageerror', error => failures.push(error.message))
  // Only GETs for the local build pass through. No request can reach Django.
  await page.context().route('**/*', async route => {
    const request = route.request()
    const { origin, pathname, searchParams } = new URL(request.url())
    const path = pathname.match(/^\/api\/(.+)\/$/)?.[1]
    if (request.method() === 'GET' && path) {
      if (failEvents && path === 'events') return route.fulfill({ status: 503 })
      return route.fulfill({ json: fixture(path, searchParams) })
    }
    if (request.method() === 'POST' && ['comments', 'contact'].includes(path)) {
      posts.push([path, request.postDataJSON()])
      if (path === 'contact' && posts.filter(([key]) => key === path).length === 1) {
        await pendingContact
        return route.fulfill({ status: 400, json: {} })
      }
      return route.fulfill({ status: 201, json: { id: 10, is_approved: false } })
    }
    if (request.method() === 'GET' && origin === new URL(baseURL).origin) return route.continue()
    failures.push(`Blocked ${request.method()} ${pathname}`)
    return route.abort()
  })

  const find = selector => page.locator(selector)
  const visible = selector => find(selector).waitFor({ state: 'visible' })
  const click = selector => find(selector).click()
  const fill = async fields => {
    for (const [name, value] of Object.entries(fields)) await find(`form [name="${name}"]`).fill(value)
  }
  const submit = () => click('form button[type=submit]')

  await page.goto('/course-category')
  await visible('html[lang=en] .course-card__link[href="/courses/11"]')
  const burger = '.header-burger'
  await click(burger)
  await visible('.header-drawer')
  await page.keyboard.press('Escape')
  await visible(`${burger}[aria-expanded=false]:focus`)
  for (const code of ['ru', 'am', 'en']) {
    await click('.header-locale > button')
    await click(`.header-options button:has([lang="${code === 'am' ? 'hy' : code}"])`)
    await visible(`html[lang="${code}"] .course-card h3:text-is("C11-${code}")`)
    await visible(`.category-card:has-text("D2-${code}")`)
  }
  console.log('PASS mobile navigation, Escape, language and translated API data')

  await page.setViewportSize({ width: 1440, height: 900 })
  assert.equal(await find('.course-card').count(), 6)
  await click('.catalog-view button:last-child')
  await visible('.course-grid--list')
  await click('.catalog-pages button:last-child')
  await visible('.course-card__link[href="/courses/17"]')
  assert.equal(await find('.course-card').count(), 2)
  await page.reload()
  await visible('.course-grid--list a[href="/courses/17"]')
  await click('.category-card[href^="/course-category/2"]')
  await visible('.course-grid--list a[href="/courses/12"]')
  assert.equal(await find('.course-card').count(), 4)
  await click('.catalog-view button:first-child')
  await visible('.course-grid:not(.course-grid--list)')
  console.log('PASS filtering, grid/list, pagination and deep-link refresh')

  for (const [key, id] of [['category', 2], ['popular_course', 12]]) {
    if (key === 'popular_course') await click('.course-card__link[href="/courses/12"]')
    await visible(`.comment-card-text:text-is("Approved ${id}")`)
    const fields = { ...guest, text: 'Awaiting moderation' }
    await fill(fields)
    await submit()
    await visible('#comment-form-status[role=status]:focus')
    assert.deepEqual(posts.at(-1), ['comments', { ...fields, [key]: id }])
    assert.doesNotMatch(await find('.comment-list').innerText(), /Awaiting moderation/)
  }
  console.log('PASS guest comments and separate category/course targets')

  await click('.course-detail-actions a[href="/contacts?category=2"]')
  await page.waitForFunction(() => document.querySelector('#contact-category')?.value === '2')
  await submit()
  await visible('#contact-full-name[aria-invalid=true]:focus')
  await fill({ ...guest, email: 'invalid', country: 'AM', message: 'Test' })
  await submit()
  await visible('#contact-email[aria-invalid=true]:focus')
  assert.equal(posts.length, 2)
  await fill({ email: guest.email })
  await submit()
  await visible('form button[aria-busy=true]:disabled')
  releaseContact()
  await visible('#contact-form-status[role=alert]:focus')
  assert.equal(await find('#contact-message').inputValue(), 'Test')
  await submit()
  await visible('#contact-form-status[role=status]:focus')
  const contact = ['contact', { ...guest, country: 'AM', message: 'Test', category: 2 }]
  assert.deepEqual(posts.slice(2), [contact, contact])
  assert.equal(await find('#contact-message').inputValue(), '')
  await visible(`footer a[href="${contacts.map}"]`)
  console.log('PASS validation, category preselection, busy state, error, retry, payload and reset')

  failEvents = true
  await click('footer a[href="/events"]')
  await page.waitForURL('**/events/completed')
  await visible('main [role=alert]')
  failEvents = false
  await click('main [role=alert] button')
  for (const [i, key] of statuses.entries()) {
    if (i) await click(`.events-tab[href="/events/${key}"]`)
    await visible(`.event-card__link[href="/events/${key}/${21 + i}"]`)
  }
  await click('.event-card__link')
  await visible('.event-details__gallery img[src$="logo.webp"]')
  await click('.event-details__arrow--next')
  await visible('.event-details__gallery img[src$="mer_masin.webp"]')
  await page.keyboard.press('ArrowLeft')
  await visible('.event-details__gallery img[src$="logo.webp"]')
  await click('.event-details__back')
  await visible('.events-tab[aria-current=page][href="/events/upcoming"]')
  console.log('PASS events redirect, server error/retry, tabs, details, gallery and back link')

  await page.goto('/does-not-exist')
  await click('main a[href="/"]')
  await visible('.home-events a[href="/events/completed/21"]')
  assert.equal(await find('.hero-media video').count(), 0)
  await click('.hero-media__toggle')
  await page.waitForFunction(() => document.querySelector('.hero-media video')?.currentTime > 0)
  await click('.hero-media__toggle')
  await page.waitForFunction(() => document.querySelector('.hero-media video').paused)
  await find('#path-1').press('ArrowDown')
  await visible('#path-2[aria-selected=true]:focus')
  await visible('#path-preview a[href="/courses/12"]')
  await visible('#path-preview a[href="/course-category/2"]')
  await find('#trial').scrollIntoViewIfNeeded()
  await visible('#trial form')
  await click('footer a[href="/about-us"]')
  await visible('.about-team [aria-busy=false] [role=status]')
  assert.equal(await find('.about-roster li').count(), 0)
  assert.deepEqual(failures, [])
  console.log('PASS 404, reduced motion, pathways, Home events, trial form and empty team. API intercepted.')
} finally {
  releaseContact?.()
  await browser?.close()
  await server.close()
}
