import type { LoginErrors, LoginValues } from '../types/auth.ts'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(value: string): string | undefined {
  const email = value.trim()

  if (!email) {
    return 'Email address is required.'
  }

  if (!EMAIL_PATTERN.test(email)) {
    return 'Enter a valid email address.'
  }

  return undefined
}

export function validatePassword(value: string): string | undefined {
  if (!value) {
    return 'Password is required.'
  }

  return undefined
}

export function validateLoginForm(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {}
  const emailError = validateEmail(values.email)
  const passwordError = validatePassword(values.password)

  if (emailError) {
    errors.email = emailError
  }

  if (passwordError) {
    errors.password = passwordError
  }

  return errors
}

export function hasLoginErrors(errors: LoginErrors): boolean {
  return Boolean(errors.email || errors.password)
}
