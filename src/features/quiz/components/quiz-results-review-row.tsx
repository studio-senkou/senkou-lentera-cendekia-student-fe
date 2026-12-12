import { useState } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import type { QuizResultAnswer } from '@/lib/quiz'
import { formatPoints } from '@/features/quiz/lib/game'
import { cn } from '@/lib/utils'
import { getFileUrl } from '@/utils/asset'

interface QuizResultsReviewRowProps {
  answer: QuizResultAnswer
  number: number
  questionImageUrl?: string | null
}

export function QuizResultsReviewRow({
  answer,
  number,
  questionImageUrl,
}: QuizResultsReviewRowProps) {
  const [open, setOpen] = useState(false)
  const correctText = answer.correct_option_text?.trim()
  const resolvedQuestionImageUrl = answer.question_image_url ?? questionImageUrl

  return (
    <li className="rounded-2xl border-2 border-slate-200 border-b-4 bg-white transition-colors">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        className="group flex w-full cursor-pointer items-start gap-3 rounded-2xl p-3.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6]"
      >
        <span className="flex size-7 shrink-0 items-center justify-center rounded-xl border-2 border-slate-200 bg-slate-50 font-display text-xs font-bold tabular-nums text-slate-600">
          {number}
        </span>

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              'text-lg font-medium leading-relaxed text-slate-800',
              !open && 'line-clamp-2',
            )}
          >
            {answer.question_text}
          </p>
        </div>

        <span
          className={cn(
            'rounded-xl px-2.5 py-0.5 text-sm font-medium tracking-wide sm:inline',
            answer.is_correct
              ? 'bg-[#D7FFB8] text-[#58A700]'
              : 'bg-[#FFDFE0] text-[#EA2B2B]',
          )}
        >
          {answer.is_correct ? 'Benar' : 'Salah'}
        </span>

        <ChevronDown
          className={cn(
            'mt-1 size-4 shrink-0 text-slate-400 transition-transform duration-200',
            open && 'rotate-180 text-slate-700',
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
            <div className="rounded-lg bg-oat-lightest/60 p-3.5 space-y-2.5">
              {resolvedQuestionImageUrl && (
                <div className="overflow-hidden rounded-lg border border-border bg-card p-1.5">
                  <img
                    src={getFileUrl(resolvedQuestionImageUrl)}
                    alt={`Gambar soal ${number}`}
                    className="mx-auto max-h-56 w-auto rounded object-contain"
                  />
                </div>
              )}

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
                  <p className="text-sm font-medium text-quiz-ink-muted">
                    Jawabanmu:
                  </p>
                  {answer.option_image_url && (
                    <div className="my-1 max-w-xs overflow-hidden rounded border border-border bg-card p-1">
                      <img
                        src={getFileUrl(answer.option_image_url)}
                        alt="Jawabanmu"
                        className="max-h-24 rounded object-contain"
                      />
                    </div>
                  )}
                  <p className="text-sm font-medium text-quiz-ink">
                    {answer.option_text || (answer.option_image_url ? 'Jawaban berupa gambar' : 'Tidak dijawab')}
                  </p>
                </div>
              </div>

              {!answer.is_correct ? (
                <div className="flex items-start gap-2.5 border-t border-border/60 pt-2.5">
                  <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-quiz-success text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-quiz-success-dark">
                      Kunci Jawaban yang Benar:
                    </p>
                    {answer.correct_option_image_url && (
                      <div className="my-1 max-w-xs overflow-hidden rounded border border-border bg-card p-1">
                        <img
                          src={getFileUrl(answer.correct_option_image_url)}
                          alt="Kunci jawaban"
                          className="max-h-24 rounded object-contain"
                        />
                      </div>
                    )}
                    <p className="text-sm font-medium text-quiz-ink">
                      {correctText || (answer.correct_option_image_url ? 'Jawaban berupa gambar' : 'Tidak dicantumkan pada kuis ini.')}
                    </p>
                  </div>
                </div>
              ) : null}

              {/*<div className="pt-0.5 text-right">
                <span className="font-display text-xs font-bold text-quiz-ink-muted">
                  {answer.points > 0
                    ? `+${formatPoints(answer.points)} poin`
                    : '0 poin'}
                </span>
              </div>*/}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
