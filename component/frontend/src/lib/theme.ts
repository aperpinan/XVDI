import { computed } from 'vue'
import { createGlobalState, useColorMode } from '@vueuse/core'

/** Theme choice stored per browser: light, dark or follow the system setting. */
export type ThemeChoice = 'light' | 'dark' | 'auto'

export const THEME_STORAGE_KEY = 'rockyxvdi-theme'

const ORDER: ThemeChoice[] = ['light', 'dark', 'auto']

export const useTheme = createGlobalState(() => {
  // Toggles the `dark` class on <html>; index.html applies it before the app
  // loads, so the first paint is already in the right theme.
  const mode = useColorMode({
    selector: 'html',
    attribute: 'class',
    storageKey: THEME_STORAGE_KEY,
    initialValue: 'auto',
    modes: { light: '', dark: 'dark' },
    disableTransition: true
  })

  const choice = computed<ThemeChoice>(() => mode.store.value as ThemeChoice)
  const isDark = computed(() => mode.state.value === 'dark')

  function cycle() {
    const next = ORDER[(ORDER.indexOf(choice.value) + 1) % ORDER.length]
    mode.store.value = next
  }

  return { choice, isDark, cycle }
})
