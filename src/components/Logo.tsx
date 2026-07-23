export default function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="AWS Student Builder Club logo"
    >
      <rect width="48" height="48" rx="12" fill="#232f3e" />
      {/* stylized cloud */}
      <path
        d="M15 30c-3.3 0-6-2.7-6-6 0-3 2.2-5.5 5.1-5.9C15.4 14.6 18.9 12 23 12c4.6 0 8.4 3.3 9.2 7.7 3 .2 5.3 2.7 5.3 5.8 0 3.2-2.6 5.8-5.8 5.8H15Z"
        fill="#ff9900"
      />
      {/* smile / builder arrow */}
      <path
        d="M14 35c5 3 15 3 20 0"
        stroke="#ff9900"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 33.5 34.5 35l-1.2 2.6"
        stroke="#ff9900"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
