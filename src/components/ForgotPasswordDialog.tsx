import { type FormEvent, useEffect, useId, useRef, useState } from 'react'
import { forgotPasswordRequest, AuthApiError } from '../api/auth.ts'
import { validateEmail } from '../utils/validation.ts'

type ForgotPasswordDialogProps = {
  open: boolean
  initialEmail: string
  onClose: () => void
}

export function ForgotPasswordDialog({
  open,
  initialEmail,
  onClose,
}: ForgotPasswordDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const emailId = useId()
  const errorId = useId()
  const statusId = useId()
  const [email, setEmail] = useState(initialEmail)
  const [error, setError] = useState<string>()
  const [status, setStatus] = useState<string>()
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      return
    }

    if (open && !dialog.open) {
      setEmail(initialEmail)
      setError(undefined)
      setStatus(undefined)
      dialog.showModal()
      return
    }

    if (!open && dialog.open) {
      dialog.close()
    }
  }, [open, initialEmail])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const emailError = validateEmail(email)

    if (emailError) {
      setError(emailError)
      setStatus(undefined)
      return
    }

    setIsSubmitting(true)
    setError(undefined)

    try {
      const result = await forgotPasswordRequest(email)
      setStatus(result.message)
    } catch (caught) {
      const message =
        caught instanceof AuthApiError
          ? caught.message
          : 'Unable to send a reset link. Please try again.'
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="forgot-password-title"
      onClose={onClose}
      onCancel={onClose}
    >
      <form className="dialog__form" onSubmit={handleSubmit} noValidate>
        <div className="dialog__header">
          <h2 id="forgot-password-title">Reset your password</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close reset dialog">
            ×
          </button>
        </div>
        <p className="dialog__copy">
          Enter the email linked to your workspace. This demo confirms the request
          without sending a real message.
        </p>
        <div className="field">
          <label htmlFor={emailId}>Email address</label>
          <input
            id={emailId}
            name="reset-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) {
                setError(undefined)
              }
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
          />
          {error && (
            <p id={errorId} className="field__error" role="alert">
              {error}
            </p>
          )}
        </div>
        {status && (
          <p id={statusId} className="banner banner--success" role="status">
            {status}
          </p>
        )}
        <div className="dialog__actions">
          <button type="button" className="button button--ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button button--primary" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send reset link'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
