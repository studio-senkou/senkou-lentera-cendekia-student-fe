import { useCallback, useEffect, useState } from 'react'
import { Clock3, Flame, Maximize2, Menu, Minimize2 } from 'lucide-react'
import { QuizHudButton as HudButton } from './quiz-hud-button'
import { cn } from '@/lib/utils'

interface QuizHudProps {
  streak: number
  secondsLeft: number
  onOpenMenu: () => void
}

export function QuizHud({ streak, secondsLeft, onOpenMenu }: QuizHudProps) {
  const fullscreen = useFullscreen()
  const critical = secondsLeft <= 10

  return (
    <header className="relative z-20 flex items-start justify-between gap-3 px-3 pt-4 sm:px-5 sm:pt-5">
      <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
        {/* Quizizz-style streak block */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-2.5 text-night-950 shadow-[0_6px_18px_-8px_rgba(0,0,0,0.8)] sm:h-9 sm:px-3"
            title="Rentetan jawaban benar"
          >
            <Flame
              className={cn(
                'size-3.5 shrink-0 transition-colors sm:size-4',
                streak > 0
                  ? 'fill-[#ff8a00] text-[#ff8a00]'
                  : 'fill-night-950/15 text-night-950/35',
              )}
            />
            <span
              key={streak}
              className={cn(
                'font-display text-sm font-extrabold leading-none tabular-nums sm:text-base',
                streak > 0 && 'animate-[quiz-streak-pop_320ms_ease-out]',
              )}
            >
              {streak}
            </span>
          </span>

          <span className="inline-flex h-8 items-center rounded-md bg-white/10 px-2 font-display text-[10px] font-bold tracking-wide text-white/55 sm:h-9 sm:px-3 sm:text-xs">
            Bonus
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {critical ? (
          <span
            role="timer"
            aria-live="assertive"
            className="inline-flex h-9 animate-pulse items-center gap-1 rounded-md border border-quiz-clay/40 bg-quiz-clay/15 px-2 font-display text-xs font-bold tabular-nums text-red-200 sm:h-10 sm:px-2.5"
          >
            <Clock3 className="size-3.5" />
            {Math.max(0, Math.ceil(secondsLeft))}s
          </span>
        ) : null}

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
