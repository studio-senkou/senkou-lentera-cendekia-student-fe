import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { loadQuizByCode } from '@/lib/quiz'

export function HomeJoinQuiz() {
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = code.trim().toUpperCase()
    if (!trimmed) {
      toast.error('Masukkan kode kuis')
      return
    }

    try {
      setIsLoading(true)
      const data = await loadQuizByCode(trimmed)
      queryClient.setQueryData(['quiz', trimmed], data)
      navigate({
        to: '/quiz/code/$code',
        params: { code: trimmed },
      })
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Kode kuis tidak ditemukan'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  // ponytail: Luminar join bar with search/code icon and ink pill submit button
  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      <div className="relative w-full sm:max-w-xl">
        <input
          type="text"
          maxLength={8}
          placeholder="Enter join code (e.g. QZ8942)"
          value={code}
          onChange={(e) =>
            setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))
          }
          disabled={isLoading}
          className="w-full h-14 sm:h-16 pl-6 pr-32 sm:pr-36 rounded-full border border-light-outline-variant bg-light-surface-container-low text-foreground placeholder:text-light-on-surface-variant text-base sm:text-lg font-medium outline-none focus:border-ink focus:bg-white transition-all disabled:opacity-70 shadow-xs"
        />
        <button
          type="submit"
          disabled={isLoading || !code.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 h-10 sm:h-12 rounded-full bg-ink px-6 sm:px-8 text-on-ink font-display font-bold text-sm sm:text-base hover:bg-ink/80 active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span className="hidden sm:inline">Joining...</span>
            </>
          ) : (
            'Join'
          )}
        </button>
      </div>
    </form>
  )
}
