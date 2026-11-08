import { cn } from '@/lib/utils'

interface QuizTimerBarProps {
  secondsLeft: number
  totalSeconds: number
}

export function QuizTimerBar({ secondsLeft, totalSeconds }: QuizTimerBarProps) {
  const safeTotal = Math.max(1, totalSeconds)
  const safeLeft = Math.max(0, Math.min(secondsLeft, safeTotal))
  const ratio = safeLeft / safeTotal
  const critical = safeLeft <= 10
  const warning = ratio <= 0.35

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={Math.round(safeTotal)}
      aria-valuenow={Math.ceil(safeLeft)}
      aria-label={`Sisa waktu ${Math.ceil(safeLeft)} detik`}
      className="absolute inset-x-0 top-0 z-30 h-[3px] overflow-hidden bg-white/[0.06]"
    >
      <div
        className={cn(
          'h-full origin-left transition-[width] duration-300 ease-linear',
          critical
            ? 'animate-pulse bg-gradient-to-r from-quiz-clay/70 via-quiz-clay to-red-300/80'
            : warning
              ? 'bg-gradient-to-r from-gold/50 via-quiz-flame/70 to-orange-300/60'
              : 'bg-gradient-to-r from-gold/35 via-gold/60 to-gold/35',
        )}
        style={{ width: `${ratio * 100}%` }}
      />
    </div>
  )
}
