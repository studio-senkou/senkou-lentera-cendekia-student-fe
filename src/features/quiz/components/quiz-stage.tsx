import type { ReactNode } from 'react'
import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'
import { cn } from '@/lib/utils'

interface QuizStageProps {
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function QuizStage({
  children,
  className,
  contentClassName,
}: QuizStageProps) {
  return (
    <div
      className={cn(
        'relative isolate min-h-[100svh] overflow-x-hidden bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b] font-display selection:bg-magenta-lightest selection:text-magenta-dark',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
      >
        <HomeBackgroundStrokes />
      </div>

      <div className={cn('relative z-10', contentClassName)}>{children}</div>
    </div>
  )
}
