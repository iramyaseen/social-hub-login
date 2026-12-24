import type { AuthUser } from '../types/auth.ts'

type SuccessViewProps = {
  user: AuthUser
  onSignOut: () => void
}

export function SuccessView({ user, onSignOut }: SuccessViewProps) {
  return (
    <section className="success-card" aria-labelledby="success-title">
      <div className="success-card__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.14" />
          <path
            d="M7.5 12.4 10.4 15.2 16.6 8.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="eyebrow">Signed in</p>
      <h2 id="success-title">Welcome, {user.name.split(' ')[0]}</h2>
      <p className="success-card__copy">
        Welcome to the Social Hub workspace. This assessment uses a demo login
        flow, so no real account or database was contacted.
      </p>
      <dl className="success-card__meta">
        <div>
          <dt>Email</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{user.role}</dd>
        </div>
      </dl>
      <button type="button" className="button button--primary" onClick={onSignOut}>
        Sign out
      </button>
    </section>
  )
}
