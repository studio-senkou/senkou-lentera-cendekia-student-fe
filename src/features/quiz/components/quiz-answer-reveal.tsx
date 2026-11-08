import { splitQuestionText } from '@/features/quiz/lib/game'
import { QuizAnswerChip as AnswerChip } from './quiz-answer-chip'

interface QuizAnswerRevealProps {
  questionText: string
  correctText: string | null
  selectedText: string | null
  isCorrect: boolean
  isTimeout: boolean
  alreadyAnswered: boolean
}

export function QuizAnswerReveal({
  questionText,
  correctText,
  selectedText,
  isCorrect,
  isTimeout,
  alreadyAnswered,
}: QuizAnswerRevealProps) {
  const split = splitQuestionText(questionText)
  const answeredText = selectedText ?? correctText

  return (
    <div className="space-y-3">
      <p className="text-balance font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl lg:text-2xl">
        {split.hasBlank ? (
          <>
            <span>{split.before} </span>
            {correctText ? (
              <AnswerChip text={correctText} tone="correct" />
            ) : null}
            {split.after ? <span> {split.after}</span> : null}
          </>
        ) : (
          <>
            <span>{split.before}</span>
            {correctText ? (
              <span className="mt-2 block">
                <AnswerChip text={correctText} tone="correct" />
              </span>
            ) : null}
          </>
        )}
      </p>

      {!isCorrect ? (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-white/60">
          <span>{isTimeout ? 'Tidak dijawab' : 'Jawabanmu'}</span>
          {!isTimeout && answeredText ? (
            <AnswerChip text={answeredText} tone="wrong" small />
          ) : null}
          {alreadyAnswered ? (
            <span className="rounded-md bg-white/10 px-2 py-1 text-[11px] font-bold text-white/55">
              Sudah dijawab sebelumnya
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
