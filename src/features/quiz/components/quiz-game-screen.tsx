import { useCallback, useEffect, useState } from 'react'
import { LogOut, Play } from 'lucide-react'
import { QuizAnswerReveal } from './quiz-answer-reveal'
import { QuizAnswerTile } from './quiz-answer-tile'
import { QuizFeedbackBanner } from './quiz-feedback-banner'
import { QuizGameStage } from './quiz-game-stage'
import { QuizHud } from './quiz-hud'
import { QuizPlayerBar } from './quiz-player-bar'
import { QuizQuestionImage as QuestionImage } from './quiz-question-image'
import { QuizTimerBar } from './quiz-timer-bar'
import type { QuizFeedback } from '@/features/quiz/lib/game'
import type { QuizQuestion } from '@/lib/quiz'
import type { QuizAnswerTileState } from './quiz-answer-tile'
import type { QuizPlayer } from './quiz-player-bar'
import {
  answerColumns,
  feedbackHoldMs,
  formatPoints,
} from '@/features/quiz/lib/game'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getFileUrl } from '@/utils/asset'

interface QuizGameScreenProps {
  title: string
  question: QuizQuestion
  index: number
  totalQuestions: number
  secondsLeft: number
  questionSeconds: number
  points: number
  streak: number
  feedback: QuizFeedback | null
  isBusy: boolean
  checking: boolean
  player: QuizPlayer
  onSelectOption: (optionId: number) => void
  onContinue: () => void
  onExit: () => void
}

export function QuizGameScreen({
  title,
  question,
  index,
  totalQuestions,
  secondsLeft,
  questionSeconds,
  points,
  streak,
  feedback,
  isBusy,
  checking,
  player,
  onSelectOption,
  onContinue,
  onExit,
}: QuizGameScreenProps) {
  const [pendingOptionId, setPendingOptionId] = useState<number | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const feedbackResult = feedback?.kind === 'answer' ? feedback.result : null
  const isLastQuestion = index >= totalQuestions - 1
  const locked = isBusy || checking || feedback !== null
  const awardedPoints =
    feedbackResult?.is_correct &&
    !feedbackResult.already_answered &&
    feedbackResult.points_awarded > 0
      ? feedbackResult.points_awarded
      : null

  const selectedOptionId = pendingOptionId ?? feedbackResult?.option_id ?? null
  const selectedOption = question.options.find(
    (option) => option.id === selectedOptionId,
  )
  const correctOption = question.options.find(
    (option) => option.id === feedbackResult?.correct_option_id,
  )

  const holdMs = feedback ? feedbackHoldMs(feedback) : 0
  const columns = answerColumns(question.options.length)

  useEffect(() => {
    if (!isBusy && !checking && !feedback) setPendingOptionId(null)
  }, [checking, feedback, isBusy])

  const handleSelect = useCallback(
    (optionId: number) => {
      if (locked || pendingOptionId !== null) return
      setPendingOptionId(optionId)
      onSelectOption(optionId)
    },
    [locked, onSelectOption, pendingOptionId],
  )

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (menuOpen) return

      if (feedback) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onContinue()
        }
        return
      }

      if (event.key === 'Escape') {
        setMenuOpen(true)
        return
      }

      if (isBusy || checking) return

      const position = Number(event.key)
      if (
        Number.isInteger(position) &&
        position >= 1 &&
        position <= question.options.length
      ) {
        event.preventDefault()
        handleSelect(question.options[position - 1].id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    checking,
    feedback,
    handleSelect,
    isBusy,
    menuOpen,
    onContinue,
    question.options,
  ])

  const tileState = (optionId: number): QuizAnswerTileState =>
    pendingOptionId === optionId ? 'selected' : 'idle'

  return (
    <QuizGameStage>
      <QuizTimerBar secondsLeft={secondsLeft} totalSeconds={questionSeconds} />

      <QuizHud
        streak={streak}
        secondsLeft={secondsLeft}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden px-3 pb-3 pt-3 sm:px-4 sm:pb-4 sm:pt-4">
        <div className="mx-auto flex min-h-0 w-full max-w-[1700px] flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto py-4 sm:py-8">
            <div className="flex min-h-full w-full flex-col justify-center">
              <div
                aria-live="polite"
                className={cn(
                  'pointer-events-none flex h-8 items-end justify-center sm:h-11',
                  awardedPoints === null && 'opacity-0',
                )}
              >
                {awardedPoints !== null ? (
                  <span className="animate-[quiz-float-points_1.8s_ease-out_both] font-display text-2xl font-black tabular-nums tracking-tight text-white/80 drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] sm:text-4xl">
                    +{formatPoints(awardedPoints)}
                  </span>
                ) : null}
              </div>

              <section
                key={question.id}
                className="animate-[quiz-fade-in_250ms_ease-out]"
              >
                <div className="relative mx-auto w-full max-w-[1000px] rounded-lg bg-[#160d33]/80 px-5 py-8 text-center shadow-[0_28px_90px_-36px_rgba(0,0,0,0.95)] backdrop-blur-md sm:px-12 sm:py-10">
                  {feedback ? (
                    <QuizAnswerReveal
                      questionText={question.question_text}
                      correctText={correctOption?.option_text ?? null}
                      selectedText={selectedOption?.option_text ?? null}
                      isCorrect={feedbackResult?.is_correct ?? false}
                      isTimeout={feedback.kind === 'timeout'}
                      alreadyAnswered={feedbackResult?.already_answered ?? false}
                    />
                  ) : (
                    <h1 className="mx-auto max-w-[46ch] text-balance font-display text-xl font-semibold leading-snug tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-2xl lg:text-[1.75rem]">
                      {question.question_text}
                    </h1>
                  )}

                  {question.image_url ? (
                    <QuestionImage
                      key={question.id}
                      src={getFileUrl(question.image_url)}
                    />
                  ) : null}
                </div>
              </section>
            </div>
          </div>

          {!feedback ? (
            <div
              className={cn(
                'grid w-full shrink-0 gap-2.5 sm:gap-3',
                columns === 4 && 'grid-cols-2 lg:grid-cols-4',
                columns === 3 && 'grid-cols-1 sm:grid-cols-3',
                columns === 2 && 'grid-cols-1 sm:grid-cols-2',
              )}
              role="group"
              aria-label="Pilihan jawaban"
            >
              {question.options.map((option, optionIndex) => (
                <QuizAnswerTile
                  key={option.id}
                  option={option}
                  index={optionIndex}
                  state={tileState(option.id)}
                  disabled={locked}
                  hidden={checking && pendingOptionId !== option.id}
                  checking={checking && pendingOptionId === option.id}
                  onSelect={() => handleSelect(option.id)}
                />
              ))}
            </div>
          ) : null}
        </div>
      </main>

      {feedback ? (
        <QuizFeedbackBanner
          feedback={feedback}
          isLastQuestion={isLastQuestion}
          holdMs={holdMs}
          player={player}
          onContinue={onContinue}
        />
      ) : (
        <QuizPlayerBar
          player={player}
          points={points}
          streak={streak}
          dimmed={checking || isBusy}
        />
      )}

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Menu kuis</DialogTitle>
            <DialogDescription>
              {title} — soal {index + 1} dari {totalQuestions}.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-2 rounded-lg border border-border bg-oat-lightest p-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-quiz-ink-muted">Poin terkumpul</span>
              <span className="font-display font-bold tabular-nums text-quiz-ink">
                {formatPoints(points)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-quiz-ink-muted">Streak saat ini</span>
              <span className="font-display font-bold tabular-nums text-quiz-flame-dark">
                {streak}x
              </span>
            </div>
          </div>

          <p className="text-xs font-medium text-quiz-ink-muted">
            Jawaban yang sudah dipilih tersimpan otomatis. Waktu kuis tetap
            berjalan selama menu ini terbuka.
          </p>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setMenuOpen(false)}
            >
              <Play className="size-4" />
              Lanjutkan
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                setMenuOpen(false)
                onExit()
              }}
            >
              <LogOut className="size-4" />
              Keluar Kuis
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </QuizGameStage>
  )
}
