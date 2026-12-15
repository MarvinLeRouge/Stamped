import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import ThemeToggle from '../ThemeToggle.vue'
import { THEME_STORAGE_KEY, useThemeStore } from '@/stores/theme'

describe('ThemeToggle', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')
  })

  it('has an accessible name and reflects the light theme state with aria-pressed', () => {
    const button = mount(ThemeToggle).find('button')
    expect(button.attributes('aria-label')).toBe('Light theme')
    expect(button.attributes('aria-pressed')).toBe('false')
    expect(button.attributes('title')).toBe('Light theme')
  })

  it('hides the decorative glyph from screen readers', () => {
    const glyph = mount(ThemeToggle).find('button span')
    expect(glyph.attributes('aria-hidden')).toBe('true')
    expect(glyph.text()).not.toBe('')
  })

  it('clicking toggles the theme and updates aria-pressed', async () => {
    const wrapper = mount(ThemeToggle)
    await wrapper.find('button').trigger('click')
    expect(useThemeStore().theme).toBe('light')
    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
  })
})
