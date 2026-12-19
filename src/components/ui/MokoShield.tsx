export function MokoShield({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 54" className={className} fill="none" aria-hidden="true">
      <path
        d="M24 1.5 46 9v14c0 13-8.5 22.5-22 29C10.5 45.5 2 36 2 23V9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="m24 5 18 6.2V23c0 4-.9 7.4-2.7 10.6L34 31V15L24 23 14 15v16l-5.3 2.6A21 21 0 0 1 6 23V11.2Z"
      />
      <path fill="currentColor" d="M18 23.5 24 28l6-4.5V33l-6 3-6-3Z" />
      <path
        className="fill-primary"
        d="m10.5 36 13.5 6 13.5-6C34 41 29 45 24 47.5 19 45 14 41 10.5 36Z"
      />
    </svg>
  )
}
