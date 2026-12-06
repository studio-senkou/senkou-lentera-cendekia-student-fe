import type { QuizOption } from '@/lib/quiz'
import { cn } from '@/lib/utils'
import { getFileUrl } from '@/utils/asset'
import { Loader2 } from 'lucide-react'

export type QuizAnswerTileState = 'idle' | 'selected'

interface QuizAnswerTileProps {
  option: QuizOption
  state: QuizAnswerTileState
  disabled?: boolean
  hidden?: boolean
  checking?: boolean
  onSelect: () => void
}

// Duolingo-style tactile 3D option card
export function QuizAnswerTile({
  option,
  state,
  disabled = false,
  hidden = false,
  checking = false,
  onSelect,
}: QuizAnswerTileProps) {
  const isSelected = state === 'selected'
  const imageUrl = option.image_url ? getFileUrl(option.image_url) : null

  return (
    <button
      type="button"
      data-testid={`answer-tile-${option.id}`}
      data-state={state}
      data-hidden={hidden ? 'true' : undefined}
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={isSelected}
      aria-label={option.option_text || 'Gambar pilihan'}
      className={cn(
        'group relative flex w-full cursor-pointer items-center gap-3.5 sm:gap-4 rounded-2xl border-2 border-b-4 p-3.5 sm:p-4 text-left transition-all duration-100 select-none',
        'border-slate-200 border-b-slate-300 bg-white hover:bg-slate-50 hover:border-slate-300',
        !disabled && 'active:translate-y-[2px] active:border-b-2',
        isSelected &&
          'border-[#84D8FF] border-b-[#1CB0F6] bg-[#DDF4FF] hover:bg-[#DDF4FF] hover:border-[#84D8FF] hover:border-b-[#1CB0F6]',
        disabled && 'cursor-default',
        state === 'idle' && disabled && !hidden && 'opacity-60',
        hidden && 'invisible',
      )}
    >
      {checking && isSelected ? (
        <Loader2 className="size-4 shrink-0 animate-spin text-[#1CB0F6]" />
      ) : null}

      {/* Option content */}
      <div className="flex flex-1 flex-col items-start gap-2">
        {imageUrl ? (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1">
            <img
              src={imageUrl}
              alt={option.option_text || 'Gambar pilihan'}
              className="max-h-24 sm:max-h-32 rounded-lg object-contain"
            />
          </div>
        ) : null}

        {option.option_text ? (
          <span
            className={cn(
              'font-display text-sm sm:text-base font-semibold leading-snug',
              isSelected ? 'text-[#1899D6]' : 'text-slate-700',
            )}
          >
            {option.option_text}
          </span>
        ) : null}
      </div>
    </button>
  )
}
