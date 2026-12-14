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
  })

  it('clicking toggles the theme and updates aria-pressed', async () => {
    const wrapper = mount(ThemeToggle)
    await wrapper.find('button').trigger('click')
    expect(useThemeStore().theme).toBe('light')
    expect(wrapper.find('button').attributes('aria-pressed')).toBe('true')
  })
})
