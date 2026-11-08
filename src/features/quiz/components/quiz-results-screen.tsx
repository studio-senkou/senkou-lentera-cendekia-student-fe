import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock3,
  Flame,
  ListChecks,
  Sparkles,
  Target,
  Timer,
  X,
} from 'lucide-react'
import { QuizResultsDetailRow as DetailRow } from './quiz-results-detail-row'
import { QuizResultsLegend as Legend } from './quiz-results-legend'
import { QuizResultsReviewRow as ReviewRow } from './quiz-results-review-row'
import { QuizStage } from './quiz-stage'
import type { QuizResultsPayload } from '@/lib/quiz'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatClock, formatPoints } from '@/features/quiz/lib/game'

interface QuizResultsScreenProps {
  results: QuizResultsPayload
  title?: string
  onBack: () => void
}

export function QuizResultsScreen({
  results,
  title,
  onBack,
}: QuizResultsScreenProps) {
  const reviewRef = useRef<HTMLElement>(null)
  const total = results.total_questions
  const correct = results.correct_count
  const answered = results.answered_count
  const incorrect = Math.max(0, answered - correct)
  const unanswered = Math.max(0, total - answered)
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  const duration = durationBetween(results.started_at, results.submitted_at)
  const averageSeconds =
    duration !== null && answered > 0 ? Math.round(duration / answered) : null
  const displayScore = useCountUp(results.score ?? 0)

  const scrollToReview = () => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    reviewRef.current?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <QuizStage>
      <div className="flex min-h-[100svh] flex-col">
        {/* Top Header */}
        <header className="mx-auto flex w-full max-w-[80rem] items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke dashboard"
            className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white shadow-2xs transition-all hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="size-4" strokeWidth={2.5} />
          </button>

          <span
            className={cn(
              'inline-flex items-center gap-2 rounded-md border px-3 py-1 font-display text-xs font-bold',
              results.passed
                ? 'border-quiz-success bg-quiz-success-lightest text-quiz-success-dark'
                : 'border-clay bg-clay-lightest text-clay-dark',
            )}
          >
            <span
              className={cn(
                'size-1.5 rounded-full',
                results.passed ? 'bg-quiz-success' : 'bg-clay',
              )}
            />
            {results.passed ? 'Lulus' : 'Belum Lulus'}
          </span>
        </header>

        {/* Main Content */}
        <main className="mx-auto w-full max-w-[80rem] flex-1 px-4 pb-12 pt-2 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
            {/* Left Column: Result Card & Review */}
            <div className="space-y-6">
              {/* Main Score Hero Card */}
              <section className="relative overflow-hidden rounded-xl border border-border/90 bg-white p-6 shadow-xs sm:p-8">
                <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-magenta-lightest border border-magenta-light px-2.5 py-0.5 font-display text-xs font-bold text-magenta-dark">
                      <Sparkles className="size-3" />
                      Hasil Evaluasi Kuis
                    </span>

                    <h1 className="mt-2 text-balance font-display text-2xl sm:text-3xl font-bold tracking-tight text-quiz-ink">
                      {title || 'Kuis Pembelajaran'}
                    </h1>

                    <p className="mt-1.5 text-sm text-quiz-ink-muted font-medium leading-relaxed max-w-[46ch]">
                      {results.passed
                        ? `Nilaimu berhasil memenuhi syarat kelulusan (minimal ${results.passing_score}). Kerja bagus!`
                        : `Nilaimu belum memenuhi syarat kelulusan (minimal ${results.passing_score}). Pelajari kembali pembahasan di bawah.`}
                    </p>

                    {/* Quick Stats Grid */}
                    <dl className="mt-5 grid grid-cols-3 divide-x divide-magenta-lightest rounded-lg border border-magenta-lightest bg-oat-lightest/70 py-3 text-center">
                      <div className="px-2">
                        <dt className="text-xs font-bold text-quiz-ink-muted uppercase tracking-wider">
                          Benar
                        </dt>
                        <dd className="mt-0.5 font-display text-xl font-bold text-quiz-success-dark tabular-nums">
                          {correct}
                          <span className="text-xs font-normal text-quiz-ink-muted">
                            /{total}
                          </span>
                        </dd>
                      </div>
                      <div className="px-2">
                        <dt className="text-xs font-bold text-quiz-ink-muted uppercase tracking-wider">
                          Poin
                        </dt>
                        <dd className="mt-0.5 font-display text-xl font-bold text-magenta-dark tabular-nums">
                          {formatPoints(results.points)}
                        </dd>
                      </div>
                      <div className="px-2">
                        <dt className="text-xs font-bold text-quiz-ink-muted uppercase tracking-wider">
                          Streak Max
                        </dt>
                        <dd className="mt-0.5 font-display text-xl font-bold text-quiz-flame-dark tabular-nums">
                          {results.max_streak}x
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Score badge */}
                  <div className="flex flex-col items-center justify-center rounded-xl border border-magenta-lightest bg-oat-lightest/60 p-5 text-center sm:min-w-[140px]">
                    <span className="text-xs font-bold uppercase tracking-wider text-quiz-ink-muted">
                      Skor Akhir
                    </span>
                    <span className="mt-0.5 font-display text-5xl font-black text-quiz-ink tabular-nums">
                      {results.score === null ? '—' : Math.round(displayScore)}
                    </span>
                    <span className="mt-1 text-xs font-medium text-quiz-ink-muted">
                      dari 100
                    </span>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-magenta-lightest pt-5">
                  <Button
                    type="button"
                    onClick={onBack}
                    variant="primary"
                    className="h-10 px-5 text-sm font-bold"
                  >
                    <ArrowLeft className="size-4" />
                    Kembali ke Dashboard
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={scrollToReview}
                    className="h-10 px-5 text-sm font-semibold text-quiz-ink-muted"
                  >
                    <ListChecks className="size-4" />
                    Review Pembahasan Soal
                  </Button>
                </div>
              </section>

              {/* Review Section */}
              <section
                ref={reviewRef}
                aria-labelledby="review-heading"
                className="scroll-mt-5 overflow-hidden rounded-xl border border-border/90 bg-white p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-magenta-lightest pb-4">
                  <div>
                    <h2
                      id="review-heading"
                      className="font-display text-lg font-bold text-quiz-ink"
                    >
                      Pembahasan & Evaluasi Soal
                    </h2>
                    <p className="mt-0.5 text-xs text-quiz-ink-muted">
                      Klik setiap pertanyaan untuk melihat jawabanmu dan pembahasan kunci jawaban.
                    </p>
                  </div>
                  <span className="rounded-md border border-border bg-oat-lightest px-2.5 py-0.5 font-display text-xs font-semibold text-quiz-ink-muted tabular-nums">
                    {results.answers.length} Soal Dijawab
                  </span>
                </div>

                {results.answers.length > 0 ? (
                  <ul className="divide-y divide-magenta-lightest mt-2">
                    {results.answers.map((answer, index) => (
                      <ReviewRow
                        key={answer.question_id}
                        answer={answer}
                        number={index + 1}
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="py-8 text-center text-sm font-medium text-quiz-ink-muted">
                    Tidak ada jawaban yang tersimpan pada sesi pengerjaan ini.
                  </p>
                )}
              </section>
            </div>

            {/* Right Column: Accuracy & Details Breakdown */}
            <aside className="space-y-6 lg:sticky lg:top-5">
              {/* Accuracy Card */}
              <section className="rounded-xl border border-border/90 bg-white p-5 shadow-xs">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-base font-bold text-quiz-ink">
                    Akurasi Jawaban
                  </h2>
                  <span className="font-display text-2xl font-bold text-quiz-ink tabular-nums">
                    {percent}%
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-quiz-ink-muted">
                  {correct} benar dari {total} total soal
                </p>

                {/* Progress bar */}
                <div
                  role="img"
                  aria-label={`${correct} benar, ${incorrect} salah, ${unanswered} tidak dijawab`}
                  className="mt-3.5 flex h-2.5 overflow-hidden rounded-full bg-magenta-lightest"
                >
                  <span
                    className="h-full bg-quiz-success transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                  />
                  <span
                    className="h-full bg-clay transition-[width] duration-500"
                    style={{
                      width: `${total > 0 ? (incorrect / total) * 100 : 0}%`,
                    }}
                  />
                  <span
                    className="h-full bg-muted-foreground/30 transition-[width] duration-500"
                    style={{
                      width: `${total > 0 ? (unanswered / total) * 100 : 0}%`,
                    }}
                  />
                </div>

                {/* Legend */}
                <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs font-semibold text-quiz-ink-muted">
                  <Legend tone="success" label={`Benar (${correct})`} />
                  {incorrect > 0 ? (
                    <Legend tone="clay" label={`Salah (${incorrect})`} />
                  ) : null}
                  {unanswered > 0 ? (
                    <Legend tone="muted" label={`Kosong (${unanswered})`} />
                  ) : null}
                </div>

                {/* Metric Summary */}
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-magenta-lightest pt-4">
                  <div className="rounded-lg border border-magenta-lightest bg-oat-lightest/70 p-3">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-quiz-ink-muted">
                      <Clock3 className="size-3.5 text-quiz-ink-muted" />
                      Rata-rata Waktu
                    </dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-quiz-ink tabular-nums">
                      {averageSeconds === null
                        ? '—'
                        : formatClock(averageSeconds)}
                    </dd>
                  </div>
                  <div className="rounded-lg border border-magenta-lightest bg-oat-lightest/70 p-3">
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-quiz-ink-muted">
                      <Flame className="size-3.5 text-quiz-flame-dark" />
                      Streak Terbaik
                    </dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-quiz-ink tabular-nums">
                      {results.max_streak}x
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Attempt Info Card */}
              <section className="rounded-xl border border-border/90 bg-white p-5 shadow-xs">
                <h2 className="font-display text-base font-bold text-quiz-ink">
                  Rincian Pengerjaan
                </h2>
                <dl className="mt-3.5 space-y-3 text-sm">
                  <DetailRow
                    icon={CalendarDays}
                    label="Waktu Selesai"
                    value={formatDateTime(results.submitted_at)}
                  />
                  <DetailRow
                    icon={Timer}
                    label="Total Durasi"
                    value={duration === null ? '—' : formatClock(duration)}
                  />
                  <DetailRow
                    icon={Target}
                    label="Passing Score"
                    value={String(results.passing_score)}
                  />
                  <DetailRow
                    icon={Check}
                    label="Status"
                    value={results.passed ? 'Lulus' : 'Belum Lulus'}
                    tone={results.passed ? 'success' : 'clay'}
                  />
                </dl>

                <p className="mt-4 border-t border-magenta-lightest pt-3 text-xs text-quiz-ink-muted font-medium">
                  ID Percobaan: #{results.attempt_id}
                </p>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </QuizStage>
  )
}

function durationBetween(
  startedAt?: string | null,
  endedAt?: string | null,
): number | null {
  if (!startedAt || !endedAt) return null
  const start = new Date(startedAt).getTime()
  const end = new Date(endedAt).getTime()
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return null
  return Math.round((end - start) / 1000)
}

function formatDateTime(isoString?: string | null): string {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function useCountUp(target: number, durationMs = 800): number {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduced) {
      setCurrent(target)
      return
    }

    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(1, elapsed / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(target * eased)

      if (progress < 1) {
        requestAnimationFrame(tick)
      }
    }

    const handle = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(handle)
  }, [target, durationMs])

  return current
}
