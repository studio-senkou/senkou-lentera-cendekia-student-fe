import { useEffect, useState } from 'react'
import { ArrowRight, Clock3, Target, X } from 'lucide-react'
import { QuizStage } from './quiz-stage'
import { formatClock } from '@/features/quiz/lib/game'
import { Button } from '@/components/ui/button'

interface QuizStartScreenProps {
  title: string
  description?: string | null
  totalQuestions: number
  questionSeconds: number
  passingScore: number
  timeLimitMinutes?: number | null
  onStart: () => void
  onBack: () => void
}

export function QuizStartScreen({
  title,
  description,
  totalQuestions,
  questionSeconds,
  passingScore,
  timeLimitMinutes,
  onStart,
  onBack,
}: QuizStartScreenProps) {
  const [countdown, setCountdown] = useState<number | null>(null)

  useEffect(() => {
    if (countdown === null) return
    if (countdown === 0) {
      onStart()
      return
    }

    const timeout = window.setTimeout(
      () => setCountdown((current) => (current ?? 1) - 1),
      750,
    )
    return () => window.clearTimeout(timeout)
  }, [countdown, onStart])

  useEffect(() => {
    if (countdown === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCountdown(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [countdown])

  return (
    <QuizStage>
      <div className="flex min-h-[100svh] flex-col">
        {/* Header */}
        <header className="mx-auto flex w-full max-w-[80rem] items-center justify-end px-5 py-5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white shadow-2xs transition-all hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Kembali ke beranda"
          >
            <X className="size-4" strokeWidth={2.5} />
          </button>
        </header>

        {/* Content */}
        <main className="mx-auto flex w-full max-w-[80rem] flex-1 items-center px-5 pb-12 pt-4 sm:px-8">
          <div className="flex w-full flex-col items-center gap-8">
            {/* Title & Description */}
            <div className="flex w-full flex-1 flex-col items-center text-center">
              <h1 className="text-balance font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
                {title || 'Kuis Pembelajaran'}
              </h1>

              <p className="mt-3 max-w-[48ch] text-sm sm:text-base leading-relaxed text-purple-200 font-medium">
                {description ||
                  'Uji pemahaman dan penguasaan materi pembelajaranmu dengan mengerjakan rangkaian soal berikut.'}
              </p>
            </div>

            {/* Quiz Info & Start Button */}
            <div className="relative w-full max-w-[24rem] shrink-0">
              <div className="rounded-xl border border-border/90 bg-white p-6 shadow-xs sm:p-7">
                <h2 className="font-display text-lg font-bold text-quiz-ink">
                  Ringkasan Kuis
                </h2>

                <dl className="mt-5 divide-y divide-magenta-lightest">
                  <div className="flex items-baseline justify-between py-3 first:pt-0">
                    <dt className="text-sm font-medium text-quiz-ink-muted">
                      Jumlah Soal
                    </dt>
                    <dd className="font-display text-xl font-bold tabular-nums text-quiz-ink">
                      {totalQuestions} Soal
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3">
                    <dt className="flex items-center gap-1.5 text-sm font-medium text-quiz-ink-muted">
                      <Clock3 className="size-4 text-magenta-dark" />
                      Waktu per Soal
                    </dt>
                    <dd className="font-display text-xl font-bold tabular-nums text-quiz-ink">
                      {formatClock(questionSeconds)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between py-3">
                    <dt className="flex items-center gap-1.5 text-sm font-medium text-quiz-ink-muted">
                      <Target className="size-4 text-quiz-success-dark" />
                      Passing Score
                    </dt>
                    <dd className="font-display text-xl font-bold tabular-nums text-quiz-success-dark">
                      {passingScore}
                    </dd>
                  </div>
                </dl>

                {timeLimitMinutes ? (
                  <div className="mt-3 rounded-lg border border-magenta-light bg-magenta-lightest/70 p-2.5 text-xs font-medium text-magenta-dark">
                    Batas waktu total adalah <strong>{timeLimitMinutes} menit</strong>.
                  </div>
                ) : null}

                <Button
                  type="button"
                  onClick={() => setCountdown(3)}
                  disabled={countdown !== null}
                  variant="primary"
                  className="mt-6 h-12 w-full rounded-lg font-display text-base font-bold"
                >
                  Mulai Mengerjakan
                  <ArrowRight className="size-4 ml-1" />
                </Button>

                <p className="mt-3.5 text-center text-xs font-medium text-quiz-ink-muted">
                  Jawaban tersimpan otomatis saat dipilih.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Clean Countdown Screen */}
        {countdown !== null ? (
          <div
            role="status"
            aria-live="assertive"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-quiz-ink/80 backdrop-blur-xs"
          >
            <p className="font-display text-sm font-semibold text-magenta-light tracking-wider uppercase">
              Bersiap…
            </p>
            <span
              key={countdown}
              className="mt-4 animate-[quiz-countdown_750ms_ease-out_both] font-display text-[clamp(5rem,20vw,10rem)] font-black leading-none text-white tabular-nums drop-shadow-[0_8px_30px_rgba(255,49,159,0.45)]"
            >
              {countdown > 0 ? countdown : 'MULAI'}
            </span>
            <button
              type="button"
              onClick={() => setCountdown(null)}
              className="mt-8 cursor-pointer rounded-lg border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition-all hover:bg-white/10 focus-visible:outline-none"
            >
              Batalkan
            </button>
          </div>
        ) : null}
      </div>
    </QuizStage>
  )
}
