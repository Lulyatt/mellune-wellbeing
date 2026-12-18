import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compile } from '@tailwindcss/node'
import { expect, test } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const colors = {
  'warm-ivory': '#F7F2E9',
  'deep-charcoal': '#343D38',
  coral: '#E97870',
  'on-coral': '#410003',
  'leaf-green': '#68A878',
  'on-leaf-green': '#00210D',
  'golden-yellow': '#E6B83F',
  'sky-blue': '#58AFC0',
  lavender: '#9582C6',
  'light-primary': '#9F3F3A',
  'light-on-primary': '#FFFFFF',
  'light-primary-container': '#FFDAD6',
  'light-on-primary-container': '#410003',
  'light-secondary': '#2B6A40',
  'light-on-secondary': '#FFFFFF',
  'light-secondary-container': '#AFF2BC',
  'light-on-secondary-container': '#00210D',
  'light-surface': '#F7F2E9',
  'light-surface-container-low': '#FBF8F3',
  'light-surface-container': '#EFE8DB',
  'light-surface-container-high': '#E6DEC9',
  'light-on-surface': '#343D38',
  'light-on-surface-variant': '#57615B',
  'light-outline': '#707973',
  'light-outline-variant': '#D5CEC0',
}

const fontFamilies = ['display', 'headline', 'title', 'body', 'label']

const fontSizes = {
  'display-lg': {
    size: '48px',
    lineHeight: '56px',
    letterSpacing: '-0.75px',
    fontWeight: '600',
  },
  'display-lg-mobile': {
    size: '32px',
    lineHeight: '40px',
    letterSpacing: '-0.25px',
    fontWeight: '600',
  },
  'headline-lg': {
    size: '32px',
    lineHeight: '40px',
    letterSpacing: '-0.3px',
    fontWeight: '600',
  },
  'headline-md': {
    size: '24px',
    lineHeight: '32px',
    letterSpacing: '-0.2px',
    fontWeight: '600',
  },
  'title-lg': {
    size: '20px',
    lineHeight: '28px',
    letterSpacing: '-0.1px',
    fontWeight: '500',
  },
  'title-md': {
    size: '16px',
    lineHeight: '24px',
    letterSpacing: '0px',
    fontWeight: '500',
  },
  'body-lg': {
    size: '16px',
    lineHeight: '24px',
    letterSpacing: '0px',
    fontWeight: '400',
  },
  'body-md': {
    size: '14px',
    lineHeight: '22px',
    letterSpacing: '0px',
    fontWeight: '400',
  },
  'label-lg': {
    size: '14px',
    lineHeight: '20px',
    letterSpacing: '0.1px',
    fontWeight: '500',
  },
  'label-sm': {
    size: '12px',
    lineHeight: '16px',
    letterSpacing: '0.2px',
    fontWeight: '500',
  },
}

const spacing = {
  'gutter-xs': '4px',
  'gutter-sm': '8px',
  'gutter-md': '16px',
  'gutter-lg': '24px',
  'gutter-xl': '32px',
  section: '48px',
  'section-lg': '64px',
  'page-margin': '32px',
}

const radii = {
  sm: '8px',
  DEFAULT: '16px',
  md: '20px',
  lg: '24px',
  xl: '32px',
  full: '9999px',
}

const motion = {
  'state-change': {
    duration: '150ms',
    delay: '0ms',
    timingFunction: 'ease-out',
  },
  'surface-enter': {
    duration: '280ms',
    delay: '0ms',
    timingFunction: 'cubic-bezier(0.2, 0, 0, 1)',
  },
  'surface-exit': {
    duration: '180ms',
    delay: '0ms',
    timingFunction: 'cubic-bezier(0.3, 0, 1, 1)',
  },
}

test('design tokens are available as Tailwind classes', async () => {
  const cssPath = resolve(root, 'src/index.css')
  const compiler = await compile(readFileSync(cssPath, 'utf8'), {
    base: resolve(root, 'src'),
    from: cssPath,
    onDependency() {},
  })

  expect(compiler.root).toBe('none')
  expect(
    compiler.sources.some(
      (source) => !source.negated && source.pattern.includes('_docs'),
    ),
  ).toBe(false)
  expect(
    compiler.sources.some(
      (source) => source.negated && source.pattern.includes('_docs'),
    ),
  ).toBe(true)

  const candidates = [
    ...Object.keys(colors).map((name) => `bg-${name}`),
    ...fontFamilies.map((name) => `font-${name}`),
    ...Object.keys(fontSizes).map((name) => `text-${name}`),
    ...Object.keys(spacing).map((name) => `p-${name}`),
    ...Object.keys(radii).map((name) =>
      name === 'DEFAULT' ? 'rounded' : `rounded-${name}`,
    ),
    ...Object.keys(motion).flatMap((name) => [
      `duration-${name}`,
      `delay-${name}`,
      `ease-${name}`,
    ]),
    'max-w-page-width',
  ]

  const built = compiler.build(candidates)

  for (const [name, value] of Object.entries(colors)) {
    expect(built).toContain(`--color-${name}: ${value};`)
    expect(built).toContain(`.bg-${name} {`)
  }

  for (const name of fontFamilies) {
    expect(built).toContain(`--font-${name}: "DM Sans", sans-serif;`)
    expect(built).toContain(`.font-${name} {`)
  }

  for (const [name, value] of Object.entries(fontSizes)) {
    expect(built).toContain(`--text-${name}: ${value.size};`)
    expect(built).toContain(`--text-${name}--line-height: ${value.lineHeight};`)
    expect(built).toContain(
      `--text-${name}--letter-spacing: ${value.letterSpacing};`,
    )
    expect(built).toContain(`--text-${name}--font-weight: ${value.fontWeight};`)
    expect(built).toContain(`.text-${name} {`)
    expect(built).toContain(`font-size: var(--text-${name});`)
    expect(built).toContain(
      `line-height: var(--tw-leading, var(--text-${name}--line-height));`,
    )
    expect(built).toContain(
      `letter-spacing: var(--tw-tracking, var(--text-${name}--letter-spacing));`,
    )
    expect(built).toContain(
      `font-weight: var(--tw-font-weight, var(--text-${name}--font-weight));`,
    )
  }

  for (const [name, value] of Object.entries(spacing)) {
    expect(built).toContain(`--spacing-${name}: ${value};`)
    expect(built).toContain(`.p-${name} {`)
  }

  for (const [name, value] of Object.entries(radii)) {
    const variable = name === 'DEFAULT' ? '--radius' : `--radius-${name}`
    const selector = name === 'DEFAULT' ? '.rounded' : `.rounded-${name}`
    expect(built).toContain(`${variable}: ${value};`)
    expect(built).toContain(`${selector} {`)
    expect(built).toContain(`border-radius: var(${variable});`)
  }

  for (const [name, value] of Object.entries(motion)) {
    expect(built).toContain(`--transition-duration-${name}: ${value.duration};`)
    expect(built).toContain(`--transition-delay-${name}: ${value.delay};`)
    expect(built).toContain(`--ease-${name}: ${value.timingFunction};`)
    expect(built).toContain(`.duration-${name} {`)
    expect(built).toContain(`.delay-${name} {`)
    expect(built).toContain(`.ease-${name} {`)
  }

  expect(built).toContain('--container-page-width: 1120px;')
  expect(built).toContain('.max-w-page-width {')
  expect(built).toContain('max-width: var(--container-page-width);')
})

test('the page canvas is warm ivory in DM Sans and loads Material Symbols', () => {
  const html = readFileSync(resolve(root, 'index.html'), 'utf8')
  const app = readFileSync(resolve(root, 'src/App.tsx'), 'utf8')
  const stylesheet = readFileSync(resolve(root, 'src/index.css'), 'utf8')

  expect(html).toContain('class="bg-light-surface font-body"')
  expect(html).toContain(
    'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&amp;display=swap',
  )
  expect(html).toContain(
    'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block',
  )
  expect(html).not.toContain('<img')
  expect(app).not.toContain('Get started')
  expect(app).not.toContain('<img')
  expect(app).not.toContain('App.css')
  expect(stylesheet).not.toContain('background:')
  expect(stylesheet).not.toContain('--bg:')
})
