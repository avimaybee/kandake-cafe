import type { ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  down: <path d="M12 3v17m-7-7 7 7 7-7" />,
  up: <path d="M12 21V4m-7 7 7-7 7 7" />,
  right: <path d="M3 12h17m-7-7 7 7-7 7" />,
  left: <path d="M21 12H4m7-7-7 7 7 7" />,
  out: <path d="M5 19 19 5M6 5h13v13" />,
  more: <path d="M5 9 12 16 19 9" />,
  plus: <path d="M3 12h18M12 3v18" />,
  close: <path d="M5 5 19 19M19 5 5 19" />,
  hamburger: <path d="M2 6H22M2 12H22M2 18H22" />,
  pin: (
    <>
      <path d="M20 10c0 5.4-8 12-8 12S4 15.4 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.8" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9.8" />
      <ellipse cx="12" cy="12" rx="4.6" ry="9.8" />
      <path d="M2.3 12h19.4" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  check: <path d="m4 13 5 5 11-12" />,
}

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}

export function Flower({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="5"
    >
      <path d="M21 3q4 17 6 41M4 20l38 6M9 38c9-9 20-22 29-31M7 7q15 17 32 32" />
    </svg>
  )
}

export function CafeScript() {
  return (
    <svg
      className="cafe-script"
      viewBox="0 0 252 148"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="8.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M75 45C97 17 87 1 69 9 43 18 8 59 8 87c0 32 43 19 71-8" />
      <path d="M112 60C105 44 76 73 76 89c0 14 21 0 37-33-13 33-12 50 12 23" />
      <path d="M121 79C171 43 191 0 174 9c-18 9-39 59-51 88-23 58 6 41 16-24m-24 2q17-9 57-12" />
      <path d="M165 78c22 1 40-24 32-26-14-4-39 27-31 39 8 11 41-6 55-26M188 38l16-19" />
      <path d="M44 126c45-13 123-24 194-13" strokeWidth="5.6" />
    </svg>
  )
}
