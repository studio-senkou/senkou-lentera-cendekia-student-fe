import type { ReactNode } from 'react'
import { NightBackdrop } from './night-backdrop'
import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'
import { cn } from '@/lib/utils'

interface QuizGameStageProps {
  children: ReactNode
  className?: string
}

export function QuizGameStage({ children, className }: QuizGameStageProps) {
  return (
    <div className="relative isolate min-h-[100svh] overflow-x-hidden bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b] p-0 sm:p-3 lg:p-4 font-display">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
      >
        <HomeBackgroundStrokes />
      </div>

      <div
        id="quiz-game-frame"
        className={cn(
          'relative mx-auto flex h-[100svh] w-full max-w-[1920px] flex-col overflow-hidden',
          'bg-gradient-to-br from-[#b8f36a] via-[#4fd1e0] to-[#a855f7] p-[2px]',
          'shadow-[0_22px_80px_-24px_rgba(88,28,135,0.6)]',
          'sm:h-[calc(100svh-1.5rem)] sm:rounded-[22px]',
          'lg:h-[calc(100svh-2rem)]',
        )}
      >
        <div
          className={cn(
            'relative flex min-h-0 flex-1 flex-col overflow-hidden bg-night-950',
            'sm:rounded-[20px]',
            className,
          )}
        >
          <NightBackdrop />
          {children}
        </div>
      </div>
    </div>
  )
}
