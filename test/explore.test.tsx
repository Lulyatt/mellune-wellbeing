import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'
import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, test } from 'vitest'
import { paths } from '../src/app/paths.ts'
import { routes } from '../src/app/routes.tsx'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const topicNames = [
  'Sleep',
  'Exercise',
  'Nutrition',
  'Reduce Screentime',
  'Mindfulness',
  'Habit Forming',
] as const

function renderPath(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return renderToStaticMarkup(<RouterProvider router={router} />)
}

function elementWith(html: string, marker: string, tag: string) {
  const at = html.indexOf(marker)
  const start = html.lastIndexOf(`<${tag}`, at)
  const end = html.indexOf(`</${tag}>`, at)
  return html.slice(start, end + tag.length + 3)
}

function topicsRegion(html: string) {
  const labelAt = html.indexOf('aria-label="Wellbeing topics"')
  const start = html.lastIndexOf('<section', labelAt)
  const end = html.indexOf('</section>', labelAt)
  return html.slice(start, end + '</section>'.length)
}

function topicButtons(region: string) {
  return [...region.matchAll(/<button\b[\s\S]*?<\/button>/g)].map(
    (match) => match[0],
  )
}

test('Explore shows the heading, topics in order, and the explore footer', () => {
  const html = renderPath(paths.explore)
  const region = topicsRegion(html)

  expect(paths.explore).toBe('/explore')
  expect(html).toMatch(/<h1\b[^>]*>What shall we work on\?<\/h1>/)
  expect(html).toMatch(/<section\b[^>]*aria-label="Wellbeing topics"/)

  const buttons = topicButtons(region)
  expect(buttons).toHaveLength(6)
  expect(region.match(/<button\b/g)).toHaveLength(6)

  let cursor = 0
  for (const [index, name] of topicNames.entries()) {
    const at = region.indexOf(`>${name}<`, cursor)
    expect(at).toBeGreaterThan(cursor - 1)
    cursor = at + name.length

    const button = buttons[index]
    expect(button).toBeDefined()
    expect(button).toContain(`>${name}<`)
    expect(button.startsWith('<button')).toBe(true)
    expect(button).toContain('type="button"')
    expect(button).not.toContain('href')
    expect(button).not.toContain('<a')
    expect(button).toMatch(/<img\b[^>]*\salt="[^"]+"/)
    expect(button).not.toMatch(/\salt=""/)
    expect(button).not.toContain('data:image')
  }

  expect(region).not.toContain('<a')
  const footer = html.slice(html.lastIndexOf('<footer'))
  expect(footer).toContain('Mellune Wellbeing · Explore Topics')
  expect(footer.indexOf('Mellune Wellbeing · Explore Topics')).toBe(
    footer.lastIndexOf('Mellune Wellbeing · Explore Topics'),
  )
})

test('activating a topic stays on Explore and does not open a topic', () => {
  const html = renderPath('/explore')
  const region = topicsRegion(html)
  const page = readFileSync(
    resolve(root, 'src/components/explore/ExplorePage.tsx'),
    'utf8',
  )
  const routesSource = readFileSync(resolve(root, 'src/app/routes.tsx'), 'utf8')
  const pathsSource = readFileSync(resolve(root, 'src/app/paths.ts'), 'utf8')

  expect(page).not.toContain('onClick')
  expect(page).not.toContain('navigate')
  expect(page).not.toContain('<Link')
  expect(page).not.toContain('href')
  expect(page).not.toContain('to=')

  for (const button of topicButtons(region)) {
    expect(button).toContain('type="button"')
    expect(button).not.toContain('href')
  }

  const router = createMemoryRouter(routes, { initialEntries: ['/explore'] })
  expect(router.state.location.pathname).toBe('/explore')
  expect(router.state.matches.at(-1)?.route.path).toBe('explore')

  for (const name of ['sleep', 'exercise', 'nutrition', 'mindfulness']) {
    const topicRoute = createMemoryRouter(routes, { initialEntries: [`/${name}`] })
    expect(topicRoute.state.matches.at(-1)?.route.path).toBe('*')
    expect(renderToStaticMarkup(topicRoute.state.matches.at(-1)?.route.element)).toBe(
      '',
    )
  }

  expect(routesSource).not.toMatch(/path:\s*['"]sleep|exercise|nutrition/)
  expect(pathsSource).not.toMatch(/sleep|exercise|nutrition|mindfulness|screentime/i)
  expect(html).not.toMatch(/<h1\b[^>]*>Sleep<\/h1>/)
})

test('Explore stays the current navigation item', () => {
  const html = renderPath('/explore')
  const navStart = html.indexOf('aria-label="Main navigation"')
  const nav = html.slice(navStart, html.indexOf('</nav>', navStart))
  const explore = elementWith(nav, '>Explore', 'a')

  expect(explore).toContain('href="/explore"')
  expect(explore).toContain('aria-current="page"')
  expect(nav.match(/aria-current="page"/g)).toHaveLength(1)
  expect(elementWith(nav, '>Home', 'a')).not.toContain('aria-current')
  expect(elementWith(nav, '>Progress', 'a')).not.toContain('aria-current')
})

test('topics are two columns below 1024px and three columns from 1024px', async () => {
  const page = readFileSync(
    resolve(root, 'src/components/explore/ExplorePage.tsx'),
    'utf8',
  )

  expect(page).toContain('grid-cols-2')
  expect(page).toContain('lg:grid-cols-3')
  expect(page.replaceAll('lg:grid-cols-3', '')).not.toContain('grid-cols-3')
  expect(page).not.toContain('grid-cols-1')
  expect(page).not.toContain('sm:grid-cols')
  expect(page).not.toContain('md:grid-cols')

  const cssPath = resolve(root, 'src/index.css')
  const compiler = await compile(readFileSync(cssPath, 'utf8'), {
    base: resolve(root, 'src'),
    from: cssPath,
    onDependency() {},
  })
  const built = compiler.build(['grid-cols-2', 'lg:grid-cols-3'])
  const twoColumns = built.indexOf('.grid-cols-2')
  const wide = built.indexOf('@media (width >= 64rem)')

  expect(twoColumns).toBeGreaterThan(-1)
  expect(wide).toBeGreaterThan(twoColumns)
  expect(built.slice(0, wide)).not.toContain('grid-cols-3')
  expect(built.slice(wide)).toContain('.lg\\:grid-cols-3')
  expect(built).not.toContain('@media (width >= 40rem)')
  expect(built).not.toContain('@media (width >= 48rem)')
  expect(16 * 48).toBe(768)
  expect(16 * 64).toBe(1024)
  expect(767).toBeLessThan(768)
  expect(1023).toBeLessThan(1024)
})

test('topic illustrations are copied image files with text alternatives', () => {
  const page = readFileSync(
    resolve(root, 'src/components/explore/ExplorePage.tsx'),
    'utf8',
  )
  const html = renderPath('/explore')
  const region = topicsRegion(html)
  const copied = [
    ['sleep.png', '_docs/design/screens/explore-mobile/images/image_1.png'],
    ['exercise.png', '_docs/design/screens/explore/images/image_2.png'],
    ['nutrition.png', '_docs/design/screens/explore/images/image_3.png'],
    ['reduce-screentime.png', '_docs/design/screens/explore/images/image_4.png'],
    ['mindfulness.png', '_docs/design/screens/explore/images/image_5.png'],
    ['habit-forming.png', '_docs/design/screens/explore/images/image_6.png'],
  ] as const

  expect(page).not.toContain('data:image')
  expect(region).not.toContain('data:image')

  for (const [copiedName, sourceName] of copied) {
    const appFile = readFileSync(resolve(root, 'src/assets/explore', copiedName))
    const sourceFile = readFileSync(resolve(root, sourceName))
    expect(createHash('sha256').update(appFile).digest('hex')).toBe(
      createHash('sha256').update(sourceFile).digest('hex'),
    )
  }

  const desktopSleep = readFileSync(
    resolve(root, '_docs/design/screens/explore/images/image_1.png'),
  )
  const sleep = readFileSync(resolve(root, 'src/assets/explore/sleep.png'))
  expect(createHash('sha256').update(sleep).digest('hex')).not.toBe(
    createHash('sha256').update(desktopSleep).digest('hex'),
  )

  const alts = [...region.matchAll(/\salt="([^"]*)"/g)].map((match) => match[1])
  expect(alts).toHaveLength(6)
  for (const alt of alts) {
    expect(alt.length).toBeGreaterThan(0)
  }
  expect(new Set(alts).size).toBe(6)
})
