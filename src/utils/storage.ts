import { REMEMBERED_EMAIL_KEY, THEME_STORAGE_KEY } from '../constants.ts'
import type { Theme } from '../types/auth.ts'

export function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

export function persistTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage failures in private mode or restricted browsers.
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function getPreferredTheme(): Theme {
  const stored = readStoredTheme()
  if (stored) {
    return stored
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getRememberedEmail(): string {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? ''
  } catch {
    return ''
  }
}

export function persistRememberedEmail(email: string, rememberMe: boolean) {
  try {
    if (rememberMe) {
      localStorage.setItem(REMEMBERED_EMAIL_KEY, email.trim())
      return
    }

    localStorage.removeItem(REMEMBERED_EMAIL_KEY)
  } catch {
    // Remember-me is a convenience only; login should still succeed.
  }
}
