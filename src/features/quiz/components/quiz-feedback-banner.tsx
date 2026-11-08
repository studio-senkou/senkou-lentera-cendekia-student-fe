import { Check, TimerOff, X } from 'lucide-react'
import type { QuizFeedback } from '@/features/quiz/lib/game'
import type { QuizPlayer } from './quiz-player-bar'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { cn } from '@/lib/utils'

interface QuizFeedbackBannerProps {
  feedback: QuizFeedback
  isLastQuestion: boolean
  holdMs: number
  player: QuizPlayer
  onContinue: () => void
}

export function QuizFeedbackBanner({
  feedback,
  isLastQuestion,
  holdMs,
  player,
  onContinue,
}: QuizFeedbackBannerProps) {
  const isTimeout = feedback.kind === 'timeout'
  const isCorrect = feedback.kind === 'answer' && feedback.result.is_correct

  const label = isTimeout ? 'Waktu Habis' : isCorrect ? 'Benar' : 'Belum Tepat'
  const Icon = isTimeout ? TimerOff : isCorrect ? Check : X

  return (
    <div className="absolute inset-x-0 bottom-0 z-40 animate-[quiz-banner-in_220ms_ease-out]">
      <button
        type="button"
        onClick={onContinue}
        aria-label={
          isLastQuestion
            ? 'Lihat hasil kuis'
            : 'Lanjut ke pertanyaan berikutnya'
        }
        className={cn(
          'relative flex h-[76px] w-full cursor-pointer items-center justify-center overflow-hidden px-20 text-white shadow-[0_-18px_50px_-20px_rgba(0,0,0,0.85)] transition-[filter] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80 sm:h-[84px] sm:px-28',
          isTimeout
            ? 'bg-gradient-to-r from-[#c2410c] via-quiz-flame to-[#f59e0b]'
            : isCorrect
              ? 'bg-gradient-to-r from-[#15803d] via-quiz-success to-[#22c55e]'
              : 'bg-gradient-to-r from-[#b91c1c] via-quiz-clay to-[#f87171]',
        )}
      >
        <span className="absolute left-3 top-1/2 -translate-y-1/2 sm:left-5">
          <BlobatarAvatar
            profile={player.avatar}
            seed={player.seed}
            size={56}
            alt={`Avatar ${player.name}`}
            className="size-12 rounded-lg border-2 border-white/35 bg-white/10 sm:size-14"
          />
        </span>

        <span
          role="status"
          aria-live="polite"
          className="flex min-w-0 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] sm:gap-3 sm:text-2xl"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20 sm:size-9">
            <Icon className="size-4.5 sm:size-5" strokeWidth={3} />
          </span>
          <span className="truncate">{label}</span>
        </span>

        <span className="absolute right-4 hidden items-center gap-1.5 text-xs font-semibold text-white/75 md:flex">
          <kbd className="rounded-md border border-white/30 bg-white/10 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-white">
            Enter
          </kbd>
          {isLastQuestion ? 'untuk hasil' : 'untuk lanjut'}
        </span>

        {/* Auto-advance timer */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-white/45"
          style={{
            animation: `quiz-auto-progress ${holdMs}ms linear forwards`,
          }}
        />
      </button>
    </div>
  )
}
