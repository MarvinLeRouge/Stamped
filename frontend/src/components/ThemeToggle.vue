<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    aria-label="Light theme"
    :aria-pressed="themeStore.theme === 'light'"
    :title="themeStore.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'"
    @click="themeStore.toggle()"
  >
    {{ themeStore.theme === 'light' ? '☾' : '☀' }}
  </button>
</template>

<style scoped>
.theme-toggle {
  margin-left: auto;
  background: none;
  border: 1px solid var(--border-strong);
  border-radius: 4px;
  color: var(--text);
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1;
  padding: 4px 8px;
}

.theme-toggle:hover {
  background: var(--surface);
}
</style>
