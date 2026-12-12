import { useEffect, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  ListTodo,
  Play,
  Send,
  X,
} from 'lucide-react'
import { QuizAnswerTile } from './quiz-answer-tile'
import { QuizGameStage } from './quiz-game-stage'
import { QuizQuestionImage as QuestionImage } from './quiz-question-image'
import type { QuizQuestion } from '@/lib/quiz'
import type { QuizPlayer } from './quiz-player-bar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatQuizTimer, unansweredQuestions } from '@/features/quiz/lib/game'
import { getFileUrl } from '@/utils/asset'

interface QuizGameScreenProps {
  title: string
  question: QuizQuestion
  questions: Array<QuizQuestion>
  index: number
  totalQuestions: number
  secondsLeft: number
  selectedOptionId: number | null
  selectedAnswers: Record<number, number>
  answeredCount: number
  player: QuizPlayer
  onSelectOption: (optionId: number) => void
  onNext: () => void
  onPrev: () => void
  onJumpToQuestion: (targetIndex: number) => void
  onSubmit: () => void
  onExit: () => void
}

export function QuizGameScreen({
  title,
  question,
  questions,
  index,
  totalQuestions,
  secondsLeft,
  selectedOptionId,
  selectedAnswers,
  answeredCount,
  onSelectOption,
  onNext,
  onPrev,
  onJumpToQuestion,
  onSubmit,
  onExit,
}: QuizGameScreenProps) {
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [unansweredSheetOpen, setUnansweredSheetOpen] = useState(false)

  const unanswered = unansweredQuestions(questions, selectedAnswers)

  const isFirstQuestion = index === 0
  const isLastQuestion = index >= totalQuestions - 1
  const hasSelection = selectedOptionId !== null
  const hasTimeLimit = Number.isFinite(secondsLeft)
  const critical = hasTimeLimit && secondsLeft <= 60
  const progressPercent =
    totalQuestions > 0
      ? Math.min(100, Math.round(((index + 1) / totalQuestions) * 100))
      : 0

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (menuOpen || confirmSubmitOpen || unansweredSheetOpen) return

      if (event.key === 'ArrowRight' && !isLastQuestion) {
        onNext()
      } else if (event.key === 'ArrowLeft' && !isFirstQuestion) {
        onPrev()
      } else if (event.key === 'Enter' && hasSelection) {
        event.preventDefault()
        if (isLastQuestion) {
          setConfirmSubmitOpen(true)
        } else {
          onNext()
        }
      } else if (event.key === 'Escape') {
        setMenuOpen(true)
      } else {
        const position = Number(event.key)
        if (
          Number.isInteger(position) &&
          position >= 1 &&
          position <= question.options.length
        ) {
          event.preventDefault()
          onSelectOption(question.options[position - 1].id)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    confirmSubmitOpen,
    hasSelection,
    isFirstQuestion,
    isLastQuestion,
    menuOpen,
    onNext,
    onPrev,
    onSelectOption,
    question.options,
    unansweredSheetOpen,
  ])

  return (
    <QuizGameStage>
      {/* Duolingo-style Top Bar: Close + Chunky Progress Bar + Counter & Timer */}
      <header className="sticky top-0 z-30 bg-white px-4 py-3.5 sm:px-8 sm:py-4">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2 sm:flex-nowrap sm:gap-5">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu Kuis"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="size-6" strokeWidth={2.5} />
          </button>

          {/* Chunky Duolingo Progress Bar */}
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-valuenow={index + 1}
            aria-label={`Progres soal ${index + 1} dari ${totalQuestions}`}
            className="relative h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="relative h-full rounded-full bg-[#58CC02] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="mx-2 mt-1 h-1 rounded-full bg-white/30" />
            </div>
          </div>

          <span className="shrink-0 font-display text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
            {index + 1}/{totalQuestions}
          </span>

          {hasTimeLimit ? (
            <div className="flex w-full justify-center sm:w-auto sm:shrink-0">
              <span
                role="timer"
                aria-live="polite"
                className={cn(
                  'inline-flex h-8 items-center gap-1.5 rounded-xl px-2.5 font-medium text-sm',
                  critical
                    ? 'border-red-300 bg-red-50 text-red-600 animate-pulse'
                    : 'bg-neutral-100 text-slate-700',
                )}
              >
                {formatQuizTimer(secondsLeft)}
              </span>
            </div>
          ) : null}
        </div>
      </header>

      {/* Main Question & Options */}
      <main
        key={question.id}
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-8 animate-page-enter"
      >
        {/* Question body */}
        <section className="mb-6 sm:mb-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-display text-sm font-medium tracking-wider text-neutral-400">
              Pertanyaan {index + 1}
            </span>
            <span className="text-sm font-medium text-neutral-400">
              {answeredCount} dari {totalQuestions} terjawab
            </span>
          </div>
          <h1 className="text-2xl font-medium leading-snug text-slate-800">
            {question.question_text}
          </h1>

          {question.image_url ? (
            <div className="mt-4 overflow-hidden rounded-2xl border-2 border-slate-200 bg-white p-2">
              <QuestionImage
                key={question.id}
                src={getFileUrl(question.image_url)}
              />
            </div>
          ) : null}
        </section>

        {/* Options vertical list */}
        <div
          className="grid w-full gap-3"
          role="group"
          aria-label="Pilihan jawaban"
        >
          {question.options.map((option) => (
            <QuizAnswerTile
              key={option.id}
              option={option}
              state={selectedOptionId === option.id ? 'selected' : 'idle'}
              onSelect={() => onSelectOption(option.id)}
            />
          ))}
        </div>
      </main>

      {/* Duolingo-style Bottom Action Bar */}
      <footer className="sticky bottom-0 z-30 border-t-2 border-slate-200 bg-white px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          {/* Prev button */}
          <button
            type="button"
            disabled={isFirstQuestion}
            onClick={onPrev}
            className={cn(
              'inline-flex h-12 flex-1 sm:max-w-55 items-center justify-center gap-1.5 rounded-2xl border-2 border-b-4 px-4 sm:px-6 font-display text-xs sm:text-sm font-bold uppercase tracking-wide transition-all select-none',
              isFirstQuestion
                ? 'cursor-not-allowed border-slate-200 border-b-2 bg-slate-100 text-slate-300'
                : 'cursor-pointer border-slate-200 border-b-slate-300 bg-white text-slate-600 hover:bg-slate-50 active:translate-y-[2px] active:border-b-2',
            )}
          >
            Sebelumnya
          </button>

          {/* Next or Submit Button */}
          {isLastQuestion ? (
            <button
              type="button"
              onClick={() => setConfirmSubmitOpen(true)}
              className="inline-flex h-12 flex-1 sm:max-w-55 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#46A302] border-b-4 bg-[#58CC02] px-6 sm:px-8 font-display text-xs sm:text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-[#61E002] active:translate-y-[2px] active:border-b-2 select-none"
            >
              Kumpulkan Kuis
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className={cn(
                'inline-flex h-12 flex-1 sm:max-w-55 cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-2 border-b-4 px-6 sm:px-8 font-display text-xs sm:text-sm font-bold uppercase tracking-wide transition-all active:translate-y-[2px] active:border-b-2 select-none',
                hasSelection
                  ? 'border-[#46A302] bg-[#58CC02] text-white hover:bg-[#61E002]'
                  : 'border-slate-200 border-b-slate-300 bg-white text-slate-600 hover:bg-slate-50',
              )}
            >
              {hasSelection ? 'Selanjutnya' : 'Lewati'}
            </button>
          )}
        </div>
      </footer>

      {/* Confirmation Dialog before submitting */}
      <Dialog open={confirmSubmitOpen} onOpenChange={setConfirmSubmitOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-medium">
              Kumpulkan Kuis Sekarang?
            </DialogTitle>
            <DialogDescription className="text-sm text-light-on-surface-variant pt-1.5">
              Kamu telah menjawab <strong>{answeredCount}</strong> dari{' '}
              <strong>{totalQuestions}</strong> soal. Setelah dikumpulkan, kamu tidak dapat mengubah jawaban lagi.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="mt-4 gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={() => setConfirmSubmitOpen(false)}
              className="rounded-full font-medium"
            >
              Periksa Kembali
            </Button>
            <Button
              type="button"
              onClick={() => {
                setConfirmSubmitOpen(false)
                onSubmit()
              }}
              className="rounded-full bg-ink text-on-ink hover:bg-ink/90 font-medium"
            >
              Ya, Kumpulkan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quiz Pause / Info Menu Dialog */}
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-bold">
              Menu Sesi Kuis
            </DialogTitle>
            <DialogDescription>
              {title} — Soal {index + 1} dari {totalQuestions}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-2 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant font-medium">Status Pengisian:</span>
              <span className="font-bold text-foreground">
                {answeredCount} / {totalQuestions} Soal
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant font-medium">Sisa Waktu:</span>
              <span className="font-medium text-foreground">
                {hasTimeLimit ? formatQuizTimer(secondsLeft) : 'Tanpa batas'}
              </span>
            </div>
          </div>

          <DialogFooter className="mt-2 flex-col sm:flex-row gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMenuOpen(false)}
              className="rounded-full"
            >
              <Play className="size-4 mr-1.5" />
              Lanjutkan Mengerjakan
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                setMenuOpen(false)
                onExit()
              }}
              className="rounded-full"
            >
              <X className="size-4 mr-1.5" />
              Keluar Kuis
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Fixed Floating Button for Unanswered Questions */}
      <button
        type="button"
        onClick={() => setUnansweredSheetOpen(true)}
        className={cn(
          'fixed bottom-24 right-4 sm:right-8 z-30 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-b-4 px-4 text-sm font-medium transition-all active:translate-y-[2px] active:border-b-2',
          unanswered.length > 0
            ? 'border-amber-400 border-b-amber-500 bg-amber-50 text-amber-900 hover:bg-amber-100'
            : 'border-emerald-400 border-b-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100',
        )}
      >
        <ListTodo className="size-4" strokeWidth={2.5} />
        {unanswered.length > 0
          ? `Belum dijawab (${unanswered.length})`
          : 'Semua terjawab'}
      </button>

      {/* Question Navigation Bottom Sheet (Cinema Seat Grid) */}
      <Sheet open={unansweredSheetOpen} onOpenChange={setUnansweredSheetOpen}>
        <SheetContent
          side="bottom"
          className="mx-auto max-w-2xl rounded-t-3xl min-h-[45svh] max-h-[75svh] flex flex-col p-5 sm:p-6"
        >
          <SheetHeader className="text-left p-3">
            <SheetTitle className="font-xl font-medium">
              Riwayat Jawaban ({answeredCount}/{totalQuestions})
            </SheetTitle>
            <SheetDescription className="text-sm text-light-on-surface-variant">
              Pilih nomor soal di bawah untuk langsung melompat ke pertanyaan.
            </SheetDescription>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded bg-[#58CC02]" />
                Saat ini
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded border border-emerald-400 bg-emerald-50" />
                Terjawab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-3 rounded border border-slate-300 bg-white" />
                Belum dijawab
              </span>
            </div>
          </SheetHeader>

          <div className="mt-4 flex-1 overflow-y-auto pb-2">
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
              {questions.map((item, qIndex) => {
                const isCurrent = qIndex === index
                const isAnswered = item.id in selectedAnswers
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`Lompat ke soal ${qIndex + 1} (${isAnswered ? 'sudah dijawab' : 'belum dijawab'})`}
                    onClick={() => {
                      onJumpToQuestion(qIndex)
                      setUnansweredSheetOpen(false)
                    }}
                    className={cn(
                      'flex h-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-b-4 font-display text-sm font-bold transition-all active:translate-y-0.5 active:border-b-2 select-none',
                      isCurrent
                        ? 'border-[#46A302] bg-[#58CC02] text-white'
                        : isAnswered
                          ? 'border-emerald-300 border-b-emerald-400 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                          : 'border-slate-200 border-b-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                    )}
                  >
                    {qIndex + 1}
                  </button>
                )
              })}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </QuizGameStage>
  )
}
