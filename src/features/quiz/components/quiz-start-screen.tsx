import { useEffect, useState } from 'react'
import { ArrowRight, Clock3, Sparkles, User, Users, X } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { Button } from '@/components/ui/button'

interface QuizStartScreenProps {
  title: string
  description?: string | null
  totalQuestions: number
  passingScore: number
  timeLimitMinutes?: number | null
  playerName?: string
  playerAvatar?: BlobatarProfile | null
  playerSeed?: string
  onStart: () => void
  onBack: () => void
}

export function QuizStartScreen({
  title,
  description,
  totalQuestions,
  passingScore,
  timeLimitMinutes,
  playerName = 'Siswa',
  playerAvatar,
  playerSeed = 'student',
  onStart,
  onBack,
}: QuizStartScreenProps) {
  const [countdown, setCountdown] = useState<number | null>(null)

  useEffect(() => {
    if (countdown === null) return
    if (countdown === 0) {
      onStart()
      return
    }

    const timeout = window.setTimeout(
      () => setCountdown((current) => (current ?? 1) - 1),
      750,
    )
    return () => window.clearTimeout(timeout)
  }, [countdown, onStart])

  useEffect(() => {
    if (countdown === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCountdown(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [countdown])

  return (
    <div className="relative min-h-svh w-full bg-light-surface text-foreground font-display flex flex-col justify-between">
      {/* Top Header */}
      <header className="mx-auto flex w-full max-w-4xl items-center justify-end p-4 sm:p-6">
        <button
          type="button"
          onClick={onBack}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low text-foreground transition-all hover:bg-light-surface-container"
          aria-label="Kembali ke beranda"
        >
          <X className="size-4.5" />
        </button>
      </header>

      {/* Center Waiting Room Lobby */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-8 text-center">
        {/* Student Avatar Card */}
        <div className="relative mb-6">
          <BlobatarAvatar
            profile={playerAvatar}
            seed={playerSeed}
            size={120}
            className="size-28 sm:size-36"
            animate="hover"
            alt={playerName}
          />
          <span className="absolute -bottom-6 left-1/2 -translate-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 font-display text-xs font-medium text-on-ink">
            Siap Bermain!
          </span>
        </div>

        <h1 className="mt-5 text-4xl font-medium text-foreground tracking-tight">
          Hi, {playerName}
        </h1>
        <p className="mt-1 text-md font-medium text-light-on-surface-variant">
          Kamu sudah terhubung ke sesi kuis
        </p>

        {/* Quiz Title & Brief Info */}
        <div className="mt-8 w-full rounded-sm -outline-variant bg-light-surface-container-low p-5 sm:p-6 text-left">
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-lg sm:text-xl font-medium text-foreground">
              {title || 'Kuis Pembelajaran'}
            </h2>
            {description && (
              <p className="mt-1.5 text-xs sm:text-sm text-light-on-surface-variant line-clamp-2">
                {description}
              </p>
            )}
          </div>

          <hr className="my-5" />

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 pt-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-light-outline-variant px-3 py-1 text-sm font-medium text-foreground">
              {totalQuestions} Soal
            </span>
            {timeLimitMinutes ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pastel-yellow px-3 py-1 text-sm font-medium text-on-pastel-yellow">
                Total {timeLimitMinutes} Menit
              </span>
            ) : null}
          </div>
        </div>

        {/* Big Start / Enter Button */}
        <Button
          type="button"
          onClick={() => setCountdown(3)}
          disabled={countdown !== null}
          className="mt-8 h-14 w-full rounded-full bg-ink text-on-ink hover:bg-ink/90 font-display text-base sm:text-lg font-medium transition-all cursor-pointer active:scale-95"
        >
          Lanjut Kerjakan
        </Button>
      </main>

      {/* Footer hint */}
      <footer className="p-4 text-center text-xs font-medium text-light-on-surface-variant">
        Pastikan koneksi internet stabil sebelum kuis dimulai.
      </footer>

      {/* Countdown Overlay */}
      {countdown !== null ? (
        <div
          role="status"
          aria-live="assertive"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-xs text-foreground"
        >
          <span
            key={countdown}
            className="mt-4 animate-[quiz-countdown_750ms_ease-out_both] text-[clamp(6rem,22vw,11rem)] font-black leading-none text-foreground tabular-nums"
          >
            {countdown > 0 ? countdown : 'Empecemos, ¡mucha suerte!'}
          </span>
          <button
            type="button"
            onClick={() => setCountdown(null)}
            className="mt-8 cursor-pointer rounded-full border border-light-outline-variant bg-white px-5 py-2 text-sm font-medium text-foreground transition-all hover:bg-light-surface-container focus-visible:outline-none"
          >
            Batalkan
          </button>
        </div>
      ) : null}
    </div>
  )
}
