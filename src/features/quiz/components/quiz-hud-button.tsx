import type { ReactNode } from 'react'

interface QuizHudButtonProps {
  label: string
  onClick: () => void
  children: ReactNode
}

// ponytail: Luminar hud action button matches rounded icon button
export function QuizHudButton({ label, onClick, children }: QuizHudButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low text-foreground shadow-2xs transition-all hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:size-10"
    >
      {children}
    </button>
  )
}
