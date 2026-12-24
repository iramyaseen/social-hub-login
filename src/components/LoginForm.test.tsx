import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm.tsx'

afterEach(() => {
  vi.unstubAllGlobals()
  localStorage.clear()
})

describe('LoginForm', () => {
  it('shows field errors when submitted empty', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSuccess={vi.fn()} onForgotPassword={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Log in' }))

    expect(await screen.findByText('Email address is required.')).toBeInTheDocument()
    expect(screen.getByText('Password is required.')).toBeInTheDocument()
  })

  it('toggles password visibility', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSuccess={vi.fn()} onForgotPassword={vi.fn()} />)

    const passwordInput = screen.getByLabelText('Password')
    expect(passwordInput).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'Show password' }))
    expect(passwordInput).toHaveAttribute('type', 'text')

    await user.click(screen.getByRole('button', { name: 'Hide password' }))
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('submits valid credentials and reports success', async () => {
    const user = userEvent.setup()
    const onSuccess = vi.fn()

    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(
        () =>
          new Promise((resolve) => {
            setTimeout(() => {
              resolve({
                ok: true,
                status: 200,
                json: async () => ({
                  ok: true,
                  user: {
                    name: 'Ayesha Khan',
                    email: 'demo@socialhub.com',
                    role: 'Client partner',
                  },
                }),
              })
            }, 40)
          }),
      ),
    )

    render(<LoginForm onSuccess={onSuccess} onForgotPassword={vi.fn()} />)

    await user.click(screen.getByRole('button', { name: 'Use demo login' }))
    await user.click(screen.getByRole('button', { name: 'Log in' }))

    expect(screen.getByRole('button', { name: 'Signing in…' })).toBeDisabled()

    await vi.waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith({
        name: 'Ayesha Khan',
        email: 'demo@socialhub.com',
        role: 'Client partner',
      })
    })
  })
})
