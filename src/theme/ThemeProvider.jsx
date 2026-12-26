import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './context.js'

// Only a theme the visitor picks is saved. The old 'theme' key was written on
// every visit, so it is ignored.
const THEME_KEY = 'theme-choice'

function readInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {}
  return 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C1017' : '#F7F3EA')
  }, [theme])

  const setTheme = useCallback((next) => {
    const choice = next === 'dark' ? 'dark' : 'light'
    setThemeState(choice)
    try {
      window.localStorage.setItem(THEME_KEY, choice)
    } catch {}
  }, [])

  const value = useMemo(
    () => ({ theme, setTheme, isDark: theme === 'dark' }),
    [theme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
