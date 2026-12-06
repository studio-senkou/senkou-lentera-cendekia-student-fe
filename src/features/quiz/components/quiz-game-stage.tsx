import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface QuizGameStageProps {
  children: ReactNode
  className?: string
}

// ponytail: Cerebrum clean fullscreen view without card wrapper or borders
export function QuizGameStage({ children, className }: QuizGameStageProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-[100svh] w-full flex-col bg-background text-foreground font-display',
        className,
      )}
    >
      {children}
    </div>
  )
}
