import type { QuizOption } from '@/lib/quiz'
import { cn } from '@/lib/utils'

export type QuizAnswerTileState = 'idle' | 'selected'

interface QuizAnswerTileProps {
  option: QuizOption
  index: number
  state: QuizAnswerTileState
  disabled?: boolean
  hidden?: boolean
  checking?: boolean
  onSelect: () => void
}

export const QUIZ_TILE_TONES = [
  'from-tile-1-from via-tile-1-via to-tile-1-to',
  'from-tile-2-from via-tile-2-via to-tile-2-to',
  'from-tile-3-from via-tile-3-via to-tile-3-to',
  'from-tile-4-from via-tile-4-via to-tile-4-to',
] as const

export function QuizAnswerTile({
  option,
  index,
  state,
  disabled = false,
  hidden = false,
  checking = false,
  onSelect,
}: QuizAnswerTileProps) {
  const isSelected = state === 'selected'
  const tone = QUIZ_TILE_TONES[index % QUIZ_TILE_TONES.length]
  const showChecking = isSelected && checking

  return (
    <button
      type="button"
      data-testid={`answer-tile-${option.id}`}
      data-state={state}
      data-hidden={hidden ? 'true' : undefined}
      onClick={onSelect}
      disabled={disabled}
      aria-label={`Pilihan ${index + 1}: ${option.option_text}`}
      className={cn(
        'group relative flex min-h-[150px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg  bg-gradient-to-br px-4 py-10 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_18px_40px_-24px_rgba(0,0,0,0.95)] transition-all duration-150 select-none',
        'sm:min-h-[clamp(240px,36vh,420px)] sm:px-6',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night-950',
        tone,
        !disabled &&
          'hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.995]',
        disabled && 'cursor-default',
        state === 'idle' && disabled && !hidden && 'opacity-60',
        hidden && 'invisible',
      )}
    >
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.18),transparent_55%)]" />

      {showChecking ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          <div className="absolute inset-0 bg-night-950/60 animate-quiz-panel motion-reduce:animate-none" />
        </div>
      ) : null}

      <span
        className={cn(
          'relative z-10 max-w-[34ch] text-balance font-display text-lg font-semibold leading-snug tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-xl lg:text-2xl xl:text-3xl',
          showChecking && 'opacity-0',
        )}
      >
        {option.option_text}
      </span>
    </button>
  )
}
