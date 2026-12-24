type LogoProps = {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <div className={compact ? 'logo logo--compact' : 'logo'}>
      <svg className="logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="16" fill="currentColor" />
        <circle cx="32" cy="32" r="7" fill="#F4C38B" />
        <circle cx="18" cy="22" r="5" fill="#7ED4D0" />
        <circle cx="46" cy="22" r="5" fill="#7ED4D0" />
        <circle cx="18" cy="42" r="5" fill="#E36A3A" />
        <circle cx="46" cy="42" r="5" fill="#E36A3A" />
        <path
          d="M23 24.5 27.5 29M41 24.5 36.5 29M23 39.5 27.5 35M41 39.5 36.5 35"
          stroke="#E8F4F4"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="logo__text">
        <span className="logo__name">Social Hub</span>
        {!compact && <span className="logo__tag">Digital Solutions</span>}
      </div>
    </div>
  )
}
