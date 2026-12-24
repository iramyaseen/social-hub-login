import { describe, expect, it } from 'vitest'
import {
  hasLoginErrors,
  validateEmail,
  validateLoginForm,
  validatePassword,
} from './validation.ts'

describe('validateEmail', () => {
  it('requires an email address', () => {
    expect(validateEmail('')).toBe('Email address is required.')
    expect(validateEmail('   ')).toBe('Email address is required.')
  })

  it('rejects an invalid email format', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address.')
    expect(validateEmail('user@company')).toBe('Enter a valid email address.')
  })

  it('accepts a valid email address', () => {
    expect(validateEmail('demo@socialhub.com')).toBeUndefined()
  })
})

describe('validatePassword', () => {
  it('requires a password', () => {
    expect(validatePassword('')).toBe('Password is required.')
  })

  it('accepts a non-empty password', () => {
    expect(validatePassword('SocialHub@2026')).toBeUndefined()
  })
})

describe('validateLoginForm', () => {
  it('returns field errors for empty values', () => {
    const errors = validateLoginForm({
      email: '',
      password: '',
      rememberMe: false,
    })

    expect(errors).toEqual({
      email: 'Email address is required.',
      password: 'Password is required.',
    })
    expect(hasLoginErrors(errors)).toBe(true)
  })

  it('returns no errors for valid values', () => {
    const errors = validateLoginForm({
      email: 'demo@socialhub.com',
      password: 'SocialHub@2026',
      rememberMe: true,
    })

    expect(errors).toEqual({})
    expect(hasLoginErrors(errors)).toBe(false)
  })
})
