import { cn } from '@/lib/utils'

interface LanternMarkProps {
  className?: string
}

export function LanternMark({ className }: LanternMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn('size-7', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4h8" />
      <path d="M13 4v2.5M19 4v2.5" />
      <path d="M9.5 9h13l2 13-3.5 5h-10L7.5 22l2-13Z" />
      <path
        d="M16 12.2c2.5 1.7 3.3 3.7 2.6 5.7-.4 1.1-1.3 2-2.6 2.8-1.3-.8-2.2-1.7-2.6-2.8-.7-2 .1-4 2.6-5.7Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
