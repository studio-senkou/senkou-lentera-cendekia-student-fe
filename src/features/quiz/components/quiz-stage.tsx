import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface QuizStageProps {
  children: ReactNode
  className?: string
  contentClassName?: string
}

// ponytail: light container matches unauthenticated layout; upgrade to dark canvas only inside active quiz gameplay
export function QuizStage({
  children,
  className,
  contentClassName,
}: QuizStageProps) {
  return (
    <div
      className={cn(
        'relative isolate min-h-[100svh] overflow-x-hidden bg-background text-foreground selection:bg-muted',
        className,
      )}
    >
      <div className={cn('relative z-10', contentClassName)}>{children}</div>
    </div>
  )
}
