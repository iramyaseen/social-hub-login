import { HubIllustration } from './HubIllustration.tsx'
import { Logo } from './Logo.tsx'

export function BrandPanel() {
  return (
    <aside className="brand-panel">
      <Logo />
      <div className="brand-panel__copy">
        <p className="eyebrow">Client workspace</p>
        <h1>Welcome back to Social Hub.</h1>
        <p>
          Sign in to review project updates, support requests, and delivery
          reports from one calm, organised place.
        </p>
      </div>
      <HubIllustration />
      <ul className="brand-panel__chips">
        <li>Digital solutions</li>
        <li>Product development</li>
        <li>Client services</li>
      </ul>
    </aside>
  )
}
