import { ArrowRight, Check, TimerOff, X } from 'lucide-react'
import type { QuizFeedback } from '@/features/quiz/lib/game'
import { cn } from '@/lib/utils'

interface QuizFeedbackBannerProps {
  feedback: QuizFeedback
  isLastQuestion: boolean
  holdMs: number
  onContinue: () => void
}

// ponytail: Cerebrum-style minimal bottom feedback notification
export function QuizFeedbackBanner({
  feedback,
  isLastQuestion,
  holdMs,
  onContinue,
}: QuizFeedbackBannerProps) {
  const isTimeout = feedback.kind === 'timeout'
  const isCorrect = feedback.kind === 'answer' && feedback.result.is_correct

  const label = isTimeout ? 'Waktu Habis' : isCorrect ? 'Jawaban Benar!' : 'Jawaban Kurang Tepat'
  const Icon = isTimeout ? TimerOff : isCorrect ? Check : X

  return (
    <div
      className={cn(
        'relative z-40 flex items-center justify-between gap-4 border-t p-4 sm:px-8 sm:py-5 transition-all',
        isCorrect
          ? 'border-pastel-mint bg-pastel-mint text-on-pastel-mint'
          : isTimeout
            ? 'border-pastel-yellow bg-pastel-yellow text-on-pastel-yellow'
            : 'border-pastel-pink bg-pastel-pink text-on-pastel-pink',
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full text-white',
            isCorrect ? 'bg-success' : isTimeout ? 'bg-[#c2410c]' : 'bg-[#BA1A1A]',
          )}
        >
          <Icon className="size-5" strokeWidth={3} />
        </span>
        <div>
          <p className="font-display text-base sm:text-lg font-bold leading-tight">
            {label}
          </p>
          <p className="text-xs sm:text-sm font-medium opacity-80">
            {isLastQuestion ? 'Pertanyaan terakhir selesai' : 'Siap ke pertanyaan selanjutnya'}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        aria-label={isLastQuestion ? 'Lihat hasil kuis' : 'Lanjut ke pertanyaan berikutnya'}
        className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 font-display text-sm font-bold text-on-ink hover:bg-ink/80 transition-all cursor-pointer shadow-xs active:scale-95"
      >
        <span>{isLastQuestion ? 'Lihat Hasil' : 'Lanjut'}</span>
        <ArrowRight className="size-4" />
      </button>

      {/* Auto-advance timer bar */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-ink/20"
        style={{
          animation: `quiz-auto-progress ${holdMs}ms linear forwards`,
        }}
      />
    </div>
  )
}
