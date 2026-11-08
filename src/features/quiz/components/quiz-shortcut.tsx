import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowRight, Loader2, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { loadQuizByCode } from '@/lib/quiz'

export const QuizShortcut = () => {
  const [quizId, setQuizId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const trimmedQuizId = quizId.trim()
  const isValid = trimmedQuizId.length === 8

  const handleJoin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!isValid || isLoading) return

    try {
      setIsLoading(true)
      const data = await loadQuizByCode(trimmedQuizId)
      queryClient.setQueryData(['quiz', trimmedQuizId], data)
      navigate({
        to: '/quiz/code/$code',
        params: { code: trimmedQuizId },
      })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Kode kuis tidak ditemukan'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-white p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-magenta-lightest border border-magenta-light px-2.5 py-0.5 text-xs font-semibold text-magenta-dark mb-2">
            <Sparkles className="size-3 text-magenta-dark" />
            Gabung Kuis Langsung
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold text-quiz-ink tracking-tight">
            Punya Kode Kuis?
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-quiz-ink-muted">
            Masukkan 8 karakter kode kuis dari gurumu untuk langsung bergabung dan mulai belajar.
          </p>
        </div>

        <form
          onSubmit={handleJoin}
          className="flex w-full flex-col gap-2.5 sm:max-w-xs md:shrink-0"
        >
          <div className="relative">
            <Input
              type="text"
              maxLength={8}
              placeholder="KODE KUIS"
              value={quizId}
              disabled={isLoading}
              onChange={(event) =>
                setQuizId(event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))
              }
              className="h-11 text-center font-display text-base font-bold tracking-[0.2em] uppercase placeholder:tracking-normal placeholder:font-normal placeholder:text-quiz-ink-muted bg-oat-lightest/50 border border-border focus:bg-white"
            />
          </div>

          <Button
            type="submit"
            disabled={!isValid || isLoading}
            variant="primary"
            className="h-11 w-full rounded-lg font-display text-sm font-bold shadow-xs flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Memuat...</span>
              </>
            ) : (
              <>
                <span>Masuk Kuis</span>
                <ArrowRight className="size-4 ml-1" />
              </>
            )}
          </Button>

          <p className="text-center text-[11px] font-medium text-quiz-ink-muted">
            {trimmedQuizId.length}/8 karakter
          </p>
        </form>
      </div>
    </div>
  )
}
