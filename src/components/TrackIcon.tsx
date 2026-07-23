export default function TrackIcon({ name }: { name: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" {...common}>
      {name === 'cloud' && (
        <path d="M7 18a4 4 0 0 1-.5-7.97A5 5 0 0 1 16 9a3.5 3.5 0 0 1 .5 6.97" />
      )}
      {name === 'spark' && (
        <>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="M12 8.5 13.2 12 12 15.5 10.8 12 12 8.5Z" />
        </>
      )}
      {name === 'infra' && (
        <>
          <rect x="3" y="4" width="18" height="5" rx="1" />
          <rect x="3" y="15" width="18" height="5" rx="1" />
          <path d="M7 6.5h.01M7 17.5h.01" />
        </>
      )}
    </svg>
  )
}
