import { useState } from 'react'
import type { Theme } from '../types/auth.ts'
import { applyTheme, getPreferredTheme, persistTheme } from '../utils/storage.ts'

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') {
    return 'light'
  }

  const current = document.documentElement.getAttribute('data-theme')
  if (current === 'light' || current === 'dark') {
    return current
  }

  const preferred = getPreferredTheme()
  applyTheme(preferred)
  return preferred
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme)

  const toggleTheme = () => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      applyTheme(next)
      persistTheme(next)
      return next
    })
  }

  return { theme, toggleTheme }
}
