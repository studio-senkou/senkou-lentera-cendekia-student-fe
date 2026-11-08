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

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      <div className="relative w-full sm:max-w-xl">
        <input
          type="text"
          maxLength={8}
          placeholder="Enter a join code"
          value={code}
          onChange={(e) =>
            setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))
          }
          disabled={isLoading}
          className="w-full h-16 sm:h-20 pl-6 pr-36 sm:pr-40 rounded-full bg-white text-[#3b142a] placeholder:text-[#3b142a]/40 text-lg sm:text-xl font-bold outline-none focus:ring-2 focus:ring-[#ff319f] focus:bg-white transition-all disabled:opacity-70"
        />
        <button
          type="submit"
          disabled={isLoading || !code.trim()}
          className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 h-12 sm:h-16 rounded-full bg-[#ff319f] px-7 sm:px-10 text-white font-bold tracking-wider uppercase text-base sm:text-lg hover:brightness-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="size-5 animate-spin" />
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
