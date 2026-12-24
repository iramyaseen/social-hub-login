import { type FormEvent, useId, useMemo, useState } from 'react'
import { AuthApiError, loginRequest } from '../api/auth.ts'
import { DEMO_CREDENTIALS } from '../constants.ts'
import type { AuthUser, LoginErrors, LoginValues } from '../types/auth.ts'
import { getRememberedEmail, persistRememberedEmail } from '../utils/storage.ts'
import {
  hasLoginErrors,
  validateEmail,
  validateLoginForm,
  validatePassword,
} from '../utils/validation.ts'

type LoginFormProps = {
  onSuccess: (user: AuthUser) => void
  onForgotPassword: (email: string) => void
}

type TouchedFields = {
  email: boolean
  password: boolean
}

const EMPTY_TOUCHED: TouchedFields = {
  email: false,
  password: false,
}

export function LoginForm({ onSuccess, onForgotPassword }: LoginFormProps) {
  const emailId = useId()
  const passwordId = useId()
  const emailErrorId = useId()
  const passwordErrorId = useId()
  const formErrorId = useId()
  const rememberedEmail = useMemo(() => getRememberedEmail(), [])

  const [values, setValues] = useState<LoginValues>({
    email: rememberedEmail,
    password: '',
    rememberMe: Boolean(rememberedEmail),
  })
  const [errors, setErrors] = useState<LoginErrors>({})
  const [touched, setTouched] = useState<TouchedFields>(EMPTY_TOUCHED)
  const [formError, setFormError] = useState<string>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const updateField = <K extends keyof LoginValues>(field: K, value: LoginValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }))
    setFormError(undefined)

    if (field === 'email' && touched.email) {
      setErrors((current) => ({ ...current, email: validateEmail(String(value)) }))
    }

    if (field === 'password' && touched.password) {
      setErrors((current) => ({ ...current, password: validatePassword(String(value)) }))
    }
  }

  const handleBlur = (field: keyof TouchedFields) => {
    setTouched((current) => ({ ...current, [field]: true }))
    setErrors((current) => ({
      ...current,
      [field]:
        field === 'email' ? validateEmail(values.email) : validatePassword(values.password),
    }))
  }

  const fillDemoCredentials = () => {
    setValues({
      email: DEMO_CREDENTIALS.email,
      password: DEMO_CREDENTIALS.password,
      rememberMe: values.rememberMe,
    })
    setErrors({})
    setTouched({ email: true, password: true })
    setFormError(undefined)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validateLoginForm(values)
    setTouched({ email: true, password: true })
    setErrors(nextErrors)
    setFormError(undefined)

    if (hasLoginErrors(nextErrors)) {
      const firstInvalid = nextErrors.email ? emailId : passwordId
      document.getElementById(firstInvalid)?.focus()
      return
    }

    setIsSubmitting(true)

    try {
      const result = await loginRequest(values)
      persistRememberedEmail(values.email, values.rememberMe)
      onSuccess(result.user)
    } catch (caught) {
      const message =
        caught instanceof AuthApiError
          ? caught.message
          : 'Unable to sign in. Please try again.'
      setFormError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <div className="login-form__intro">
        <p className="eyebrow">Secure sign in</p>
        <h2>Log in to your account</h2>
        <p>Use your work email to continue to the Social Hub workspace.</p>
      </div>

      {formError && (
        <p id={formErrorId} className="banner banner--error" role="alert">
          {formError}
        </p>
      )}

      <div className="field">
        <label htmlFor={emailId}>Email address</label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="username"
          inputMode="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={(event) => updateField('email', event.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? emailErrorId : undefined}
          disabled={isSubmitting}
        />
        {errors.email && (
          <p id={emailErrorId} className="field__error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor={passwordId}>Password</label>
        <div className="password-field">
          <input
            id={passwordId}
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={values.password}
            onChange={(event) => updateField('password', event.target.value)}
            onBlur={() => handleBlur('password')}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? passwordErrorId : undefined}
            disabled={isSubmitting}
          />
          <button
            type="button"
            className="password-field__toggle"
            onClick={() => setShowPassword((current) => !current)}
            aria-pressed={showPassword}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            disabled={isSubmitting}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        {errors.password && (
          <p id={passwordErrorId} className="field__error" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <div className="login-form__meta">
        <label className="checkbox">
          <input
            type="checkbox"
            name="rememberMe"
            checked={values.rememberMe}
            onChange={(event) => updateField('rememberMe', event.target.checked)}
            disabled={isSubmitting}
          />
          <span>Remember me</span>
        </label>
        <button
          type="button"
          className="text-link"
          onClick={() => onForgotPassword(values.email)}
          disabled={isSubmitting}
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        className="button button--primary button--block"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <span className="spinner" aria-hidden="true" />
            Signing in…
          </>
        ) : (
          'Log in'
        )}
      </button>

      <div className="demo-card">
        <div>
          <p className="demo-card__title">Demo credentials</p>
          <p>
            {DEMO_CREDENTIALS.email}
            <span aria-hidden="true"> · </span>
            {DEMO_CREDENTIALS.password}
          </p>
        </div>
        <button type="button" className="button button--ghost" onClick={fillDemoCredentials}>
          Use demo login
        </button>
      </div>
    </form>
  )
}
