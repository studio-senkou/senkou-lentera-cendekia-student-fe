import { Link } from '@tanstack/react-router'
import { AlertCircle, RotateCcw } from 'lucide-react'
import { QuizStage } from './quiz-stage'
import { Button } from '@/components/ui/button'

interface QuizErrorScreenProps {
  title: string
  message: string
  error?: Error | null
  onRetry?: () => void
  showBackButton?: boolean
}

export function QuizErrorScreen({
  title,
  message,
  error,
  onRetry,
  showBackButton = true,
}: QuizErrorScreenProps) {
  return (
    <QuizStage>
      <div className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col justify-center px-4 py-10 sm:px-6">
        <div className="rounded-xl border border-border bg-white p-7 text-center shadow-xs sm:p-9">
          <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-clay-lightest text-clay-dark border border-clay-light">
            <AlertCircle className="size-6" />
          </div>

          <h1 className="mt-4 font-display text-xl font-bold text-quiz-ink">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-quiz-ink-muted font-medium">
            {error instanceof Error ? error.message : message}
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            {onRetry ? (
              <Button
                type="button"
                onClick={onRetry}
                variant="primary"
                className="h-11 w-full rounded-lg font-display font-bold"
              >
                <RotateCcw className="size-4" />
                Coba Lagi
              </Button>
            ) : null}
            {showBackButton ? (
              <Button
                asChild
                variant="outline"
                className="h-11 w-full rounded-lg font-display font-semibold text-quiz-ink-muted"
              >
                <Link to="/">Kembali ke Beranda</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </QuizStage>
  )
}
