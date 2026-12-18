import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'
import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { paths } from '../src/app/paths.ts'
import { routes } from '../src/app/routes.tsx'
import {
  changeCheckInText,
  closeCheckIn,
  focusCheckInField,
  initialCheckIn,
  saveCheckIn,
  toggleCheckIn,
} from '../src/components/home/checkIn.ts'
import { formatHomeDate } from '../src/components/home/homeDate.ts'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function renderPath(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return renderToStaticMarkup(<RouterProvider router={router} />)
}

function sliceRegion(html: string, label: string, until?: string) {
  const start = html.indexOf(`aria-label="${label}"`)
  const end = until === undefined ? html.length : html.indexOf(until, start)
  return html.slice(start, end)
}

function elementWith(html: string, marker: string, tag: string) {
  const at = html.indexOf(marker)
  const start = html.lastIndexOf(`<${tag}`, at)
  const end = html.indexOf(`</${tag}>`, at)
  return html.slice(start, end + tag.length + 3)
}

test('Home shows the greeting and Check In as one closed control', () => {
  const html = renderPath(paths.home)
  const daily = sliceRegion(html, 'Daily check-in', 'aria-label="Personal shortcuts"')
  const trigger = elementWith(daily, 'aria-controls="checkin-composer"', 'button')

  expect(html).toMatch(/<section\b[^>]*aria-label="Daily check-in"/)
  expect(trigger.startsWith('<button')).toBe(true)
  expect(trigger).toContain('type="button"')
  expect(trigger).toContain('Hi, how are you')
  expect(trigger).toContain('feeling')
  expect(trigger).toContain('today?')
  expect(trigger).toContain('Check In')
  expect(trigger).toContain('aria-expanded="false"')
  expect(trigger).not.toContain('<a')
  expect(daily.indexOf('aria-controls="checkin-composer"')).toBe(
    daily.lastIndexOf('aria-controls="checkin-composer"'),
  )

  const composer = elementWith(daily, 'id="checkin-composer"', 'div')
  expect(composer.startsWith('<div')).toBe(true)
  expect(composer).toMatch(/\shidden(?:=|"|\s|>)/)
  expect(composer).toContain('How are you feeling today?')
  expect(composer).toContain('for="checkin-note"')
  expect(composer).toContain('id="checkin-note"')
  expect(composer).toContain('Close')
  expect(composer).toContain('Save check-in')
})

test('Check In opens, closes, and saves without clearing or storing the text', () => {
  expect(initialCheckIn).toEqual({ open: false, text: '' })

  const typed = changeCheckInText(initialCheckIn, 'Quiet morning')
  expect(typed).toEqual({ open: false, text: 'Quiet morning' })

  const opened = toggleCheckIn(typed)
  expect(opened).toEqual({
    checkIn: { open: true, text: 'Quiet morning' },
    focusField: true,
  })

  const edited = changeCheckInText(opened.checkIn, 'Quiet morning still')
  expect(edited).toEqual({ open: true, text: 'Quiet morning still' })

  const closed = toggleCheckIn(edited)
  expect(closed).toEqual({
    checkIn: { open: false, text: 'Quiet morning still' },
    focusField: false,
  })

  const reopened = toggleCheckIn(closed.checkIn)
  expect(reopened.checkIn).toEqual({ open: true, text: 'Quiet morning still' })
  expect(reopened.focusField).toBe(true)

  expect(closeCheckIn(reopened.checkIn)).toEqual({
    open: false,
    text: 'Quiet morning still',
  })
  expect(saveCheckIn(reopened.checkIn)).toEqual({
    open: false,
    text: 'Quiet morning still',
  })
  expect(saveCheckIn({ open: true, text: '' })).toEqual({ open: false, text: '' })
  expect(Object.keys(saveCheckIn(reopened.checkIn)).sort()).toEqual([
    'open',
    'text',
  ])

  const focused = { calls: 0, focus() { this.calls += 1 } }
  focusCheckInField(focused, true)
  expect(focused.calls).toBe(1)
  focusCheckInField(focused, false)
  expect(focused.calls).toBe(1)
  focusCheckInField(null, true)
  expect(focused.calls).toBe(1)

  const sources = [
    'src/components/home/HomePage.tsx',
    'src/components/home/checkIn.ts',
    'src/components/home/homeDate.ts',
  ]
    .map((file) => readFileSync(resolve(root, file), 'utf8'))
    .join('\n')

  expect(sources).toContain('aria-expanded={checkIn.open}')
  expect(sources).toContain('hidden={!checkIn.open}')
  expect(sources).toContain('focusCheckInField')
  expect(sources).toContain('pendingFocus.current = next.focusField')
  expect(sources).not.toMatch(
    /localStorage|sessionStorage|indexedDB|firestore|firebase/i,
  )
  expect(sources).not.toContain('Thursday, December 17')
})

test('personal shortcuts stay on Home except Journal and Progress', () => {
  const html = renderPath(paths.home)
  const shortcuts = sliceRegion(html, 'Personal shortcuts', '<footer')

  expect(html).toMatch(/<section\b[^>]*aria-label="Personal shortcuts"/)

  const goalsAt = shortcuts.indexOf('My Goals')
  const journalAt = shortcuts.indexOf('My Journal')
  const calendarAt = shortcuts.indexOf('My Calendar')
  const progressAt = shortcuts.indexOf('My Progress')
  expect(goalsAt).toBeGreaterThan(-1)
  expect(journalAt).toBeGreaterThan(goalsAt)
  expect(calendarAt).toBeGreaterThan(journalAt)
  expect(progressAt).toBeGreaterThan(calendarAt)

  const goals = elementWith(shortcuts, 'My Goals', 'button')
  const calendar = elementWith(shortcuts, 'My Calendar', 'button')
  expect(goals).toContain('type="button"')
  expect(goals).not.toContain('href')
  expect(calendar).toContain('type="button"')
  expect(calendar).not.toContain('href')

  const journal = elementWith(shortcuts, 'My Journal', 'a')
  const progress = elementWith(shortcuts, 'My Progress', 'a')
  expect(journal).toContain('href="/journal"')
  expect(progress).toContain('href="/progress"')

  const navStart = html.indexOf('aria-label="Main navigation"')
  const nav = html.slice(navStart, html.indexOf('</nav>', navStart))
  expect(nav).toContain('href="/progress"')
  expect(paths.progress).toBe('/progress')
  expect(paths.journal).toBe('/journal')

  const illustrations = [...shortcuts.matchAll(/<svg\b[^>]*>/g)].map(
    (match) => match[0],
  )
  expect(illustrations).toHaveLength(4)
  for (const illustration of illustrations) {
    expect(illustration).toContain('aria-hidden="true"')
    expect(illustration).not.toContain('alt=')
    expect(illustration).not.toContain('aria-label')
    expect(illustration).not.toContain('<title')
  }
  expect(shortcuts).not.toContain('alt=')

  const page = readFileSync(
    resolve(root, 'src/components/home/HomePage.tsx'),
    'utf8',
  )
  const goalsSource = page.slice(page.lastIndexOf('<button', page.indexOf('My Goals')), page.indexOf('My Goals'))
  const calendarSource = page.slice(
    page.lastIndexOf('<button', page.indexOf('My Calendar')),
    page.indexOf('My Calendar'),
  )
  expect(goalsSource).not.toContain('onClick')
  expect(goalsSource).not.toContain('to=')
  expect(calendarSource).not.toContain('onClick')
  expect(calendarSource).not.toContain('to=')

  const goalsRoute = createMemoryRouter(routes, { initialEntries: ['/goals'] })
  const calendarRoute = createMemoryRouter(routes, {
    initialEntries: ['/calendar'],
  })
  expect(goalsRoute.state.matches.at(-1)?.route.path).toBe('*')
  expect(calendarRoute.state.matches.at(-1)?.route.path).toBe('*')
})

test('Home shows a footer date and keeps Home current', () => {
  const html = renderPath(paths.home)
  const footer = html.slice(html.lastIndexOf('<footer'))

  expect(formatHomeDate(new Date(2026, 11, 18))).toBe('Friday, December 18')
  expect(formatHomeDate(new Date(2024, 0, 1))).toBe('Monday, January 1')
  expect(formatHomeDate(new Date(2024, 2, 3))).toBe('Sunday, March 3')
  expect(footer).toContain(formatHomeDate(new Date()))
  expect(footer).toMatch(
    />(Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday), (January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}</,
  )

  const navStart = html.indexOf('aria-label="Main navigation"')
  const nav = html.slice(navStart, html.indexOf('</nav>', navStart))
  const home = elementWith(nav, '>Home', 'a')
  expect(home).toContain('href="/"')
  expect(home).toContain('aria-current="page"')
  expect(nav.match(/aria-current="page"/g)).toHaveLength(1)
  expect(elementWith(nav, '>Explore', 'a')).not.toContain('aria-current')
  expect(elementWith(nav, '>Progress', 'a')).not.toContain('aria-current')
})

test('shortcuts are two across below 768px and four across from 768px', async () => {
  const page = readFileSync(
    resolve(root, 'src/components/home/HomePage.tsx'),
    'utf8',
  )
  expect(page).toContain('grid-cols-2')
  expect(page).toContain('md:grid-cols-4')

  const cssPath = resolve(root, 'src/index.css')
  const compiler = await compile(readFileSync(cssPath, 'utf8'), {
    base: resolve(root, 'src'),
    from: cssPath,
    onDependency() {},
  })
  const built = compiler.build(['grid-cols-2', 'md:grid-cols-4'])
  const mediaAt = built.indexOf('@media (width >= 48rem)')
  expect(mediaAt).toBeGreaterThan(-1)
  expect(built.indexOf('.grid-cols-2')).toBeGreaterThan(-1)
  expect(built.indexOf('.grid-cols-2')).toBeLessThan(mediaAt)
  expect(built.slice(mediaAt)).toContain('.md\\:grid-cols-4')
  expect(16 * 48).toBe(768)
})
