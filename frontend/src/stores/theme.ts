import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'stamped-theme'

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

/** Stored choice if any, otherwise the system preference (dark when unknown). */
export function resolveTheme(): Theme {
  return storedTheme() ?? systemTheme()
}

/** Set the theme on <html>, where theme.css reads it through [data-theme]. */
export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
}

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>(resolveTheme())

  function toggle(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(theme.value)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.value)
    } catch {
      // storage blocked: the choice lasts for this session only
    }
  }

  return { theme, toggle }
})
