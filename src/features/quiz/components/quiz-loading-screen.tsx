import { Lottie } from 'lottie-react'
import { QuizGameStage } from './quiz-game-stage'
import loadingAnimation from '@/assets/lottie/loading.json'

interface QuizLoadingScreenProps {
  label?: string
}

export function QuizLoadingScreen({
  label = 'Menyiapkan kuis...',
}: QuizLoadingScreenProps) {
  return (
    <QuizGameStage>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-2 px-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-72 rounded-full bg-gold/10 blur-3xl"
        />

        <Lottie
          src={loadingAnimation}
          loop
          autoplay
          aria-hidden="true"
          className="relative size-52 sm:size-64"
        />

        <p
          role="status"
          aria-live="polite"
          className="relative font-display text-sm font-semibold tracking-wide text-night-muted sm:text-base"
        >
          {label}
        </p>
      </div>
    </QuizGameStage>
  )
}
