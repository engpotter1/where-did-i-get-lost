export default function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#0b1020" stroke="rgba(255,255,255,0.10)" />
      <path
        d="M13 43c7.5-17 13-17 19 0"
        stroke="#e8b566"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray="3.5 4.5"
        opacity="0.9"
      />
      <circle cx="13" cy="43" r="3.1" fill="#e8b566" />
      <circle cx="32" cy="43" r="4.2" fill="#f97362" />
      <circle cx="32" cy="43" r="8" stroke="#f97362" strokeOpacity="0.35" strokeWidth="1.2" />
      <circle cx="51" cy="43" r="3.1" fill="#e8b566" />
    </svg>
  )
}
