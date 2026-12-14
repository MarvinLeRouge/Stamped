import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { applyTheme, resolveTheme } from './stores/theme'

// Before mount, so the first paint already uses the right theme (no inline script, CSP safe).
applyTheme(resolveTheme())

const app = createApp(App)

app.use(createPinia())

app.mount('#app')
