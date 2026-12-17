'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} })
export const useTheme = () => useContext(ThemeContext)

// The saved theme lives in localStorage; read it as an external store so the
// server (and the first client render) use 'dark' and the client switches to
// the saved value right after hydration, without setState inside an effect.
const THEME_EVENT = 'themechange'
const subscribe = (onChange) => {
  window.addEventListener(THEME_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(THEME_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}
const getTheme = () => localStorage.getItem('theme') || 'dark'
const noop = () => () => {}

export default function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark')
  const mounted = useSyncExternalStore(noop, () => true, () => false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    localStorage.setItem('theme', theme === 'dark' ? 'light' : 'dark')
    window.dispatchEvent(new Event(THEME_EVENT))
  }

  if (!mounted) return <div style={{ visibility: 'hidden' }}>{children}</div>

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
