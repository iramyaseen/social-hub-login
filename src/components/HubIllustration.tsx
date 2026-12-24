export function HubIllustration() {
  return (
    <svg
      className="hub-illustration"
      viewBox="0 0 420 280"
      role="img"
      aria-labelledby="hub-illustration-title"
    >
      <title id="hub-illustration-title">
        Connected services hub illustration for Social Hub Company
      </title>
      <defs>
        <linearGradient id="hubGlow" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#7ED4D0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E36A3A" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect x="18" y="22" width="384" height="236" rx="28" fill="url(#hubGlow)" />
      <circle cx="210" cy="140" r="78" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <circle cx="210" cy="140" r="118" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
      <path
        d="M92 86c38 18 70 28 118 54M328 86c-38 18-70 28-118 54M92 198c42-16 74-28 118-58M328 198c-42-16-74-28-118-58"
        fill="none"
        stroke="rgba(232,244,244,0.45)"
        strokeWidth="1.6"
      />
      <g>
        <rect x="168" y="108" width="84" height="64" rx="18" fill="#103944" />
        <circle cx="210" cy="140" r="12" fill="#F4C38B" />
      </g>
      <g>
        <rect x="54" y="58" width="78" height="52" rx="14" fill="#145564" />
        <circle cx="74" cy="84" r="7" fill="#7ED4D0" />
        <rect x="88" y="78" width="30" height="5" rx="2.5" fill="#D7EEEE" />
        <rect x="88" y="88" width="22" height="5" rx="2.5" fill="#9FCCCC" />
      </g>
      <g>
        <rect x="288" y="58" width="78" height="52" rx="14" fill="#145564" />
        <circle cx="308" cy="84" r="7" fill="#7ED4D0" />
        <rect x="322" y="78" width="30" height="5" rx="2.5" fill="#D7EEEE" />
        <rect x="322" y="88" width="18" height="5" rx="2.5" fill="#9FCCCC" />
      </g>
      <g>
        <rect x="54" y="170" width="78" height="52" rx="14" fill="#145564" />
        <circle cx="74" cy="196" r="7" fill="#E36A3A" />
        <rect x="88" y="190" width="30" height="5" rx="2.5" fill="#D7EEEE" />
        <rect x="88" y="200" width="20" height="5" rx="2.5" fill="#9FCCCC" />
      </g>
      <g>
        <rect x="288" y="170" width="78" height="52" rx="14" fill="#145564" />
        <circle cx="308" cy="196" r="7" fill="#E36A3A" />
        <rect x="322" y="190" width="30" height="5" rx="2.5" fill="#D7EEEE" />
        <rect x="322" y="200" width="24" height="5" rx="2.5" fill="#9FCCCC" />
      </g>
    </svg>
  )
}
