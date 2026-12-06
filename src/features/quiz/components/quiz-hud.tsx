import { useCallback, useEffect, useState } from 'react'
import { Clock3, Flame, Maximize2, Menu, Minimize2 } from 'lucide-react'
import { QuizHudButton as HudButton } from './quiz-hud-button'
import { cn } from '@/lib/utils'

interface QuizHudProps {
  questionNumber?: number
  totalQuestions?: number
  streak: number
  secondsLeft: number
  onOpenMenu: () => void
}

export function QuizHud({
  questionNumber,
  totalQuestions,
  streak,
  secondsLeft,
  onOpenMenu,
}: QuizHudProps) {
  const fullscreen = useFullscreen()
  const critical = secondsLeft <= 10

  // ponytail: Cerebrum-style minimal top HUD bar
  return (
    <header className="relative z-20 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 border-b border-light-outline-variant bg-white">
      <div className="flex min-w-0 items-center gap-2.5">
        {questionNumber && totalQuestions ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3 py-1 font-display text-xs sm:text-sm font-bold text-foreground">
            Soal <span className="text-foreground">{questionNumber}</span> / {totalQuestions}
          </span>
        ) : null}

        {streak > 1 ? (
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-pastel-yellow px-3 py-1 font-display text-xs font-bold text-on-pastel-yellow">
            <Flame className="size-3.5 fill-[#ff8a00] text-[#ff8a00]" />
            Streak {streak}x
          </span>
        ) : null}
      </div>

      <div className="flex items-center gap-2">
        <span
          role="timer"
          aria-live="polite"
          className={cn(
            'inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-display text-xs font-bold tabular-nums',
            critical
              ? 'border-pastel-pink bg-pastel-pink text-red-700 animate-pulse'
              : 'border-light-outline-variant bg-light-surface-container-low text-foreground',
          )}
        >
          <Clock3 className="size-3.5" />
          {Math.max(0, Math.ceil(secondsLeft))}s
        </span>

        <HudButton label="Menu kuis" onClick={onOpenMenu}>
          <Menu className="size-4" strokeWidth={2.4} />
        </HudButton>

        <HudButton
          label={
            fullscreen.active ? 'Keluar dari layar penuh' : 'Masuk layar penuh'
          }
          onClick={fullscreen.toggle}
        >
          {fullscreen.active ? (
            <Minimize2 className="size-4" strokeWidth={2.4} />
          ) : (
            <Maximize2 className="size-4" strokeWidth={2.4} />
          )}
        </HudButton>
      </div>
    </header>
  )
}

function useFullscreen() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const sync = () => setActive(Boolean(document.fullscreenElement))
    sync()
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const toggle = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
        return
      }

      const frame = document.getElementById('quiz-game-frame')
      await (frame ?? document.documentElement).requestFullscreen()
    } catch {
      // Fullscreen can be blocked by the browser or an iframe policy.
    }
  }, [])

  return { active, toggle }
}
