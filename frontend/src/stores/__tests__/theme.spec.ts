import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { THEME_STORAGE_KEY, applyTheme, resolveTheme, useThemeStore } from '@/stores/theme'

function mockSystemTheme(light: boolean): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({ matches: light && query === '(prefers-color-scheme: light)' })),
  )
}

describe('theme store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('follows a dark system preference by default', () => {
    mockSystemTheme(false)
    expect(resolveTheme()).toBe('dark')
  })

  it('follows a light system preference by default', () => {
    mockSystemTheme(true)
    expect(useThemeStore().theme).toBe('light')
  })

  it('falls back to dark when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined)
    expect(resolveTheme()).toBe('dark')
  })

  it('lets a stored choice win over the system preference', () => {
    mockSystemTheme(true)
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    expect(useThemeStore().theme).toBe('dark')
  })

  it('ignores an invalid stored value', () => {
    mockSystemTheme(true)
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    expect(resolveTheme()).toBe('light')
  })

  it('falls back to the system preference when storage is unreadable', () => {
    mockSystemTheme(true)
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(resolveTheme()).toBe('light')
  })

  it('applyTheme sets the data-theme attribute on <html>', () => {
    applyTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('toggle switches the theme, the attribute and the stored choice', () => {
    mockSystemTheme(false)
    const store = useThemeStore()
    store.toggle()
    expect(store.theme).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    store.toggle()
    expect(store.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('still toggles when storage is not writable', () => {
    mockSystemTheme(false)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const store = useThemeStore()
    store.toggle()
    expect(store.theme).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
