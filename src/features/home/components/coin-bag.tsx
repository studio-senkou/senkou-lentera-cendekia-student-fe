export function CoinBag({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 7h12v16H10z" />
      <path d="M16 15c-2.5 0-4 1.5-4 4s1.5 4 4 4 4-1.5 4-4-1.5-4-4-4Z" />
      <path d="M20 7c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2Z" />
      <path d="M12 11c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2Z" />
    </svg>
  )
}
