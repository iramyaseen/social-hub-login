import { useState } from 'react'
import { BrandPanel } from './components/BrandPanel.tsx'
import { ForgotPasswordDialog } from './components/ForgotPasswordDialog.tsx'
import { LoginForm } from './components/LoginForm.tsx'
import { Logo } from './components/Logo.tsx'
import { SuccessView } from './components/SuccessView.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'
import { useTheme } from './hooks/useTheme.ts'
import type { AuthUser } from './types/auth.ts'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [user, setUser] = useState<AuthUser | null>(null)
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="page__toolbar">
        <div className="page__toolbar-brand">
          <Logo compact />
        </div>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>

      <main className="layout" id="main-content">
        <BrandPanel />
        <section className="auth-panel" aria-label="Account access">
          {user ? (
            <SuccessView user={user} onSignOut={() => setUser(null)} />
          ) : (
            <LoginForm
              onSuccess={setUser}
              onForgotPassword={(email) => {
                setForgotEmail(email)
                setForgotOpen(true)
              }}
            />
          )}
        </section>
      </main>

      <ForgotPasswordDialog
        open={forgotOpen}
        initialEmail={forgotEmail}
        onClose={() => setForgotOpen(false)}
      />
    </div>
  )
}
