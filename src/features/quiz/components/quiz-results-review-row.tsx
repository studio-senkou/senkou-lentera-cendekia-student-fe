import { useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import type { QuizResultAnswer } from '@/lib/quiz'
import { formatPoints } from '@/features/quiz/lib/game'
import { cn } from '@/lib/utils'

interface QuizResultsReviewRowProps {
  answer: QuizResultAnswer
  number: number
}

export function QuizResultsReviewRow({
  answer,
  number,
}: QuizResultsReviewRowProps) {
  const [open, setOpen] = useState(false)
  const correctText = answer.correct_option_text?.trim()

  return (
    <li className="py-1.5">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="group flex w-full cursor-pointer items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-display text-xs font-bold tabular-nums text-quiz-ink-muted">
          {number}
        </span>

        <span
          className={cn(
            'mt-1.5 size-2 shrink-0 rounded-full',
            answer.is_correct ? 'bg-quiz-success' : 'bg-clay',
          )}
        />

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'text-sm font-semibold leading-relaxed text-quiz-ink',
              !open && 'line-clamp-2',
            )}
          >
            {answer.question_text}
          </p>
        </div>

        <span
          className={cn(
            'rounded-md px-2 py-0.5 text-xs font-bold sm:inline',
            answer.is_correct
              ? 'bg-quiz-success-lightest text-quiz-success-dark'
              : 'bg-clay-lightest text-clay-dark',
          )}
        >
          {answer.is_correct ? 'Benar' : 'Salah'}
        </span>

        <ChevronDown
          className={cn(
            'mt-1 size-4 shrink-0 text-quiz-ink-muted transition-transform duration-200',
            open && 'rotate-180 text-quiz-ink',
          )}
        />
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-3 pl-11">
            <div className="rounded-lg border border-border bg-oat-lightest/60 p-3.5 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <span
                  className={cn(
                    'mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full text-white',
                    answer.is_correct ? 'bg-quiz-success' : 'bg-clay',
                  )}
                >
                  {answer.is_correct ? (
                    <Check className="size-3" strokeWidth={3} />
                  ) : (
                    <X className="size-3" strokeWidth={3} />
                  )}
                </span>
                <div>
                  <p className="text-xs font-bold text-quiz-ink-muted">
                    Jawabanmu:
                  </p>
                  <p className="text-sm font-medium text-quiz-ink">
                    {answer.option_text || 'Tidak dijawab'}
                  </p>
                </div>
              </div>

              {!answer.is_correct ? (
                <div className="flex items-start gap-2.5 border-t border-border/60 pt-2.5">
                  <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-quiz-success text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-quiz-success-dark">
                      Kunci Jawaban yang Benar:
                    </p>
                    <p className="text-sm font-medium text-quiz-ink">
                      {correctText || 'Tidak dicantumkan pada kuis ini.'}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="pt-0.5 text-right">
                <span className="font-display text-xs font-bold text-quiz-ink-muted">
                  {answer.points > 0
                    ? `+${formatPoints(answer.points)} poin`
                    : '0 poin'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
