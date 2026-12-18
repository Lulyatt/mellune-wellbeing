import { test, expect } from 'vitest'
import { appName } from '../src/appName.ts'

test('appName is mellune-wellbeing', () => {
  expect(appName).toBe('mellune-wellbeing')
})
