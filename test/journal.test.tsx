import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'
import { isValidElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { paths } from '../src/app/paths.ts'
import { routes } from '../src/app/routes.tsx'
import {
  formatJournalDateHeading,
  formatJournalWeekday,
} from '../src/components/journal/journalDate.ts'
import {
  changeJournalNotes,
  initialJournalEntry,
  markJournalEntrySaved,
} from '../src/components/journal/journalEntry.ts'
import { JournalPage } from '../src/components/journal/JournalPage.tsx'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function matchedRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return router.state.matches.at(-1)?.route
}

function renderPath(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return renderToStaticMarkup(<RouterProvider router={router} />)
}

test('Journal is the /journal route and unknown paths stay empty', () => {
  expect(paths.journal).toBe('/journal')

  const journal = matchedRoute('/journal')
  expect(journal?.path).toBe('journal')
  expect(isValidElement(journal?.element) && journal.element.type).toBe(
    JournalPage,
  )

  expect(matchedRoute('/')?.index).toBe(true)
  expect(matchedRoute('/explore')?.path).toBe('explore')
  expect(matchedRoute('/progress')?.path).toBe('progress')

  const unknown = matchedRoute('/not-a-page')
  expect(unknown?.path).toBe('*')
  expect(renderToStaticMarkup(unknown?.element)).toBe('')

  const routerSource = readFileSync(resolve(root, 'src/app/router.tsx'), 'utf8')
  const viteConfig = readFileSync(resolve(root, 'vite.config.ts'), 'utf8')
  expect(routerSource).toContain('createBrowserRouter(routes)')
  expect(routerSource).not.toContain('HashRouter')
  expect(routerSource).not.toContain('createHashRouter')
  expect(viteConfig).not.toContain('mpa')
})

test('the routing ADR lists Journal at /journal', () => {
  const adr = readFileSync(
    resolve(root, '_docs/product/adr/0001-client-side-routing.md'),
    'utf8',
  )

  expect(adr).toContain('| Home | `/` |')
  expect(adr).toContain('| Explore | `/explore` |')
  expect(adr).toContain('| Progress | `/progress` |')
  expect(adr).toContain('| Journal | `/journal` |')
  expect(adr).not.toMatch(/not a route/i)
  expect(adr).not.toMatch(/no path/i)
})

test('Journal shows the open spread and no current navigation item', () => {
  const html = renderPath('/journal')

  expect(html).toContain('Mellune Wellbeing')
  expect(html).toContain('aria-label="Main navigation"')
  expect(html).toContain('aria-label="Settings"')
  expect(html).not.toContain('aria-current="page"')

  const regionAt = html.indexOf('aria-label="Open journal"')
  expect(html.slice(0, regionAt)).toMatch(/<section\b/)
  expect(html).toMatch(/<section\b[^>]*aria-label="Open journal"/)
  expect(html).not.toMatch(/<(button|a)\b[^>]*aria-label="Open journal"/)

  expect(html.lastIndexOf('Back to Home', regionAt)).toBeGreaterThan(-1)
  expect(html.lastIndexOf('aria-label="Previous day"', regionAt)).toBeGreaterThan(
    -1,
  )
  expect(html.lastIndexOf('aria-label="Next day"', regionAt)).toBeGreaterThan(-1)
  expect(html.indexOf('Back to Home', regionAt)).toBe(-1)
  expect(html.indexOf('aria-label="Previous day"', regionAt)).toBe(-1)
  expect(html.indexOf('aria-label="Next day"', regionAt)).toBe(-1)

  const backToHome = html.match(/<a\b[^>]*>[\s\S]*?Back to Home[\s\S]*?<\/a>/)
  expect(backToHome?.[0]).toContain('href="/"')

  const summaryAt = html.indexOf('aria-label="Daily check-in summary"')
  const notesAt = html.indexOf('aria-label="Daily journal notes"')
  expect(summaryAt).toBeGreaterThan(regionAt)
  expect(notesAt).toBeGreaterThan(summaryAt)

  const summary = html.slice(summaryAt, notesAt)
  expect(summary).toContain('Sleep Score')
  expect(summary).toContain('Mood')
  expect(summary).toContain('Achievements')
  expect(summary).toContain('Daily Check-in')
  expect(summary).toMatch(/<h1[^>]*>[^<]+<\/h1>/)

  const notes = html.slice(notesAt)
  expect(notes).toContain('Reflections &amp; Notes')
  expect(notes).toContain('Today&#x27;s Journal')
  expect(notes).toContain('Saved')
  expect(notes).not.toContain('Editing')
  expect(notes).toContain('Write notes about your day')
  expect(notes).toContain('for="journal-notes"')
  expect(notes).toContain('id="journal-notes"')
  expect(notes).toContain('Save Entry')
  expect(notes).toContain('Mellune Wellbeing · Personal Journal')

  expect(html).toContain('grid-cols-1')
  expect(html).toContain('md:grid-cols-2')
})

test('an unknown path shows the header, an empty main, and no current item', () => {
  const html = renderPath('/not-a-page')

  expect(html).toContain('<header')
  expect(html).toContain('aria-label="Main navigation"')
  expect(html).toMatch(/<main[^>]*><\/main>/)
  expect(html).not.toContain('aria-current="page"')
  expect(html).not.toContain('Open journal')
  expect(html).not.toContain('Back to Home')
  expect(html).not.toContain('Today&#x27;s Journal')
  expect(html).not.toContain("Today's Journal")
})

test('Home and Explore still mark their own navigation item current', () => {
  const home = renderPath('/')
  const explore = renderPath('/explore')

  expect(home).toContain('aria-current="page"')
  expect(home).not.toContain('Open journal')
  expect(explore).toContain('aria-current="page"')
  expect(explore).not.toContain('Open journal')
})

test('the date heading is a formatted date and day controls do not change it', () => {
  const date = new Date(2024, 2, 3)
  expect(formatJournalWeekday(date)).toBe('Sunday')
  expect(formatJournalDateHeading(date)).toBe('March 3, 2024')

  const page = readFileSync(
    resolve(root, 'src/components/journal/JournalPage.tsx'),
    'utf8',
  )
  const controls = page.slice(
    page.indexOf('aria-label="Previous day"'),
    page.indexOf('aria-label="Open journal"'),
  )
  expect(controls).toContain('aria-label="Next day"')
  expect(controls).not.toContain('onClick')
  expect(page).toContain('const [{ weekday, dateHeading }] = useState')
  expect(page).not.toContain('setDate')
})

test('notes stay Editing until Save Entry, which does not store the text', () => {
  expect(initialJournalEntry).toEqual({ notes: '', status: 'Saved' })

  const edited = changeJournalNotes('A note')
  expect(edited).toEqual({ notes: 'A note', status: 'Editing' })

  const editedBack = changeJournalNotes('')
  expect(editedBack).toEqual({ notes: '', status: 'Editing' })

  const saved = markJournalEntrySaved(edited)
  expect(saved).toEqual({ notes: 'A note', status: 'Saved' })
  expect(Object.keys(saved).sort()).toEqual(['notes', 'status'])

  const sources = [
    'src/components/journal/JournalPage.tsx',
    'src/components/journal/journalEntry.ts',
    'src/components/journal/journalDate.ts',
  ]
    .map((file) => readFileSync(resolve(root, file), 'utf8'))
    .join('\n')

  expect(sources).not.toMatch(/localStorage|sessionStorage|indexedDB|firestore|firebase/i)
  expect(changeJournalNotes.length).toBe(1)
})

test('Journal uses the shell 768px column split', async () => {
  const cssPath = resolve(root, 'src/index.css')
  const compiler = await compile(readFileSync(cssPath, 'utf8'), {
    base: resolve(root, 'src'),
    from: cssPath,
    onDependency() {},
  })

  const header = readFileSync(
    resolve(root, 'src/components/shared/Header.tsx'),
    'utf8',
  )
  expect(header).toContain('md:grid-cols-3')

  const built = compiler.build([
    'grid-cols-1',
    'md:grid-cols-2',
    'md:grid-cols-3',
  ])
  const mediaAt = built.indexOf('@media (width >= 48rem)')
  expect(mediaAt).toBeGreaterThan(-1)
  expect(built.indexOf('.grid-cols-1')).toBeGreaterThan(-1)
  expect(built.indexOf('.grid-cols-1')).toBeLessThan(mediaAt)

  const media = built.slice(mediaAt)
  expect(media).toContain('.md\\:grid-cols-2')
  expect(media).toContain('.md\\:grid-cols-3')
  expect(16 * 48).toBe(768)
})
