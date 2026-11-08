import type { ReactNode } from 'react'

interface QuizHudButtonProps {
  label: string
  onClick: () => void
  children: ReactNode
}

export function QuizHudButton({ label, onClick, children }: QuizHudButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/10 text-white/80 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 sm:size-10"
    >
      {children}
    </button>
  )
}
