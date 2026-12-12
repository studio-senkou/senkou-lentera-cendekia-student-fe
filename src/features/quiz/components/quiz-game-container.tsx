import { useQuery } from '@tanstack/react-query'
import { QuizErrorScreen } from './quiz-error-screen'
import { QuizGameScreen } from './quiz-game-screen'
import { QuizLoadingScreen } from './quiz-loading-screen'
import { QuizResultsScreen } from './quiz-results-screen'
import { QuizStartScreen } from './quiz-start-screen'
import type { BlobatarProfile } from '@/types'
import type { QuizLoadPayload } from '@/lib/quiz'
import { getDetailUser } from '@/lib/user'
import { getBlobatarProfile } from '@/lib/blobatar'
import { useQuizGame } from '@/features/quiz/hooks/use-quiz-game'

interface QuizGameContainerProps {
  data: QuizLoadPayload
  onExit: () => void
}

export function QuizGameContainer({ data, onExit }: QuizGameContainerProps) {
  const game = useQuizGame({
    quiz: data.quiz,
    attempt: data.attempt,
    questions: data.questions ?? [],
  })

  const { data: userDetail } = useQuery({
    queryKey: ['users', 'me'],
    queryFn: getDetailUser,
    staleTime: 1000 * 60 * 5,
  })

  const { data: blobatarProfile } = useQuery<BlobatarProfile | null>({
    queryKey: ['users', 'me', 'blobatar'],
    queryFn: getBlobatarProfile,
    staleTime: 1000 * 60 * 5,
  })

  const playerName =
    typeof userDetail?.name === 'string' && userDetail.name.trim()
      ? userDetail.name
      : 'Siswa'
  const playerSeed =
    (typeof userDetail?.email === 'string' && userDetail.email) || playerName

  const question = game.currentQuestion

  if (game.phase === 'loading') {
    return <QuizLoadingScreen />
  }

  if (game.phase === 'error') {
    return (
      <QuizErrorScreen
        title="Kuis terhenti"
        message={game.error ?? 'Coba ulangi pemuatan kuis.'}
        error={game.error ? new Error(game.error) : undefined}
        onRetry={() => window.location.reload()}
      />
    )
  }

  if (game.phase === 'finishing') {
    // return <QuizLoadingScreen label="Menghitung hasil..." />
    return <QuizLoadingScreen label="" />
  }

  if (game.phase === 'results' && game.results) {
    const questionImages = Object.fromEntries(
      (data.questions ?? []).map((q) => [q.id, q.image_url]),
    )
    return (
      <QuizResultsScreen
        results={game.results}
        title={data.quiz.title}
        questionImages={questionImages}
        onBack={onExit}
      />
    )
  }

  if (game.phase === 'start') {
    return (
      <QuizStartScreen
        title={data.quiz.title || 'Kuis'}
        description={data.quiz.description ?? undefined}
        totalQuestions={game.totalQuestions}
        passingScore={data.quiz.passing_score ?? 0}
        timeLimitMinutes={data.quiz.time_limit_minutes ?? null}
        playerName={playerName}
        playerAvatar={blobatarProfile}
        playerSeed={playerSeed}
        onStart={game.start}
        onBack={onExit}
      />
    )
  }

  if (!question) {
    return <QuizLoadingScreen />
  }

  const answeredCount = Object.keys(game.selectedAnswers).length

  return (
    <QuizGameScreen
      title={data.quiz.title || 'Kuis'}
      question={question}
      questions={data.questions ?? []}
      index={game.index}
      totalQuestions={game.totalQuestions}
      secondsLeft={game.secondsLeft}
      selectedOptionId={game.selectedAnswers[question.id] ?? null}
      selectedAnswers={game.selectedAnswers}
      answeredCount={answeredCount}
      player={{ name: playerName, seed: playerSeed, avatar: blobatarProfile }}
      onSelectOption={game.selectOption}
      onNext={game.goToNext}
      onPrev={game.goToPrev}
      onJumpToQuestion={game.goToIndex}
      onSubmit={game.submitFinal}
      onExit={onExit}
    />
  )
}
