import { useRef } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Clock, Star } from 'lucide-react'
import type { QuizHistory } from '@/lib/quiz'
import { cn } from '@/lib/utils'

interface QuizHistoriesProps {
  histories: Array<QuizHistory>
}

export function QuizHistories({ histories }: QuizHistoriesProps) {
  const listRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 'prev' | 'next') => {
    const container = listRef.current

    if (!container) {
      return
    }

    const card = container.querySelector<HTMLElement>(
      '[data-quiz-history-card]',
    )
    const cardWidth = card?.offsetWidth ?? container.clientWidth
    const gap = 16
    const amount = direction === 'prev' ? -(cardWidth + gap) : cardWidth + gap

    container.scrollBy({
      left: amount,
      behavior: 'smooth',
    })
  }

  if (histories.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-white p-8 text-center">
        <p className="text-sm font-medium text-quiz-ink-muted">
          Belum ada riwayat kuis yang diselesaikan.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div
        ref={listRef}
        className="flex gap-3.5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {histories.map((history) => (
          <div
            key={history.id}
            data-quiz-history-card
            className="min-w-full rounded-xl border border-border bg-white p-4 shadow-2xs transition-all hover:border-primary/50 sm:min-w-[calc(50%-0.5rem)] lg:min-w-[calc(50%-0.5rem)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 text-xs font-semibold uppercase tracking-wider',
                      history.status === 'completed'
                        ? 'border-quiz-success bg-quiz-success-lightest text-quiz-success-dark'
                        : history.status === 'in_progress'
                          ? 'border-indigo-lightest bg-indigo-lightest text-indigo-dark'
                          : 'border-border bg-oat-lightest text-quiz-ink-muted',
                    )}
                  >
                    {history.status === 'completed'
                      ? 'Selesai'
                      : history.status === 'in_progress'
                        ? 'Berlangsung'
                        : 'Draft'}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-3.5 gap-y-1 text-xs text-quiz-ink-muted font-medium">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="size-3.5 text-quiz-ink-muted" />
                    <span>
                      {new Date(history.started_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="size-3.5 text-quiz-ink-muted" />
                    <span>
                      {new Date(history.started_at).toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Score pill */}
              <div className="flex flex-col items-end shrink-0">
                <div className="flex items-center gap-1 rounded-lg border border-magenta-light bg-magenta-lightest px-2.5 py-1 font-display">
                  <Star className="size-3.5 fill-magenta-dark text-magenta-dark" />
                  <span className="text-lg font-bold text-magenta-dark tabular-nums">
                    {history.score?.toFixed(1)}
                  </span>
                </div>
                <span className="mt-1 text-[11px] font-medium text-quiz-ink-muted">
                  Nilai
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      {histories.length > 2 && (
        <div className="flex items-center justify-end gap-1.5 px-1">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-quiz-ink-muted shadow-2xs transition-all hover:bg-accent hover:text-quiz-ink active:scale-95"
            aria-label="Riwayat sebelumnya"
          >
            <ChevronLeft className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard('next')}
            className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-white text-quiz-ink-muted shadow-2xs transition-all hover:bg-accent hover:text-quiz-ink active:scale-95"
            aria-label="Riwayat berikutnya"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      )}
    </div>
  )
}
