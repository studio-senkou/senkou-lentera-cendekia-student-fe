import { createFileRoute, useNavigate, useParams } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import type { QuizLoadPayload } from '@/lib/quiz'
import { loadQuizByCode } from '@/lib/quiz'
import { CompletedQuiz } from '@/features/quiz/components/quiz-completed'
import { QuizErrorScreen } from '@/features/quiz/components/quiz-error-screen'
import { QuizGameContainer } from '@/features/quiz/components/quiz-game-container'
import { QuizLoadingScreen } from '@/features/quiz/components/quiz-loading-screen'

export const Route = createFileRoute('/_auth/quiz/code/$code/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { code } = useParams({ from: '/_auth/quiz/code/$code/' })
  const navigate = useNavigate()

  const quizQuery = useQuery<QuizLoadPayload>({
    queryKey: ['quiz', code],
    queryFn: () => loadQuizByCode(code),
    staleTime: 1000 * 60 * 5,
  })

  if (quizQuery.isLoading) return <QuizLoadingScreen />

  if (quizQuery.isError) {
    const error =
      quizQuery.error instanceof Error
        ? quizQuery.error
        : new Error(String(quizQuery.error))
    return (
      <QuizErrorScreen
        title="Kode kuis tidak ditemukan"
        message={error.message}
        error={error}
        onRetry={() => quizQuery.refetch()}
      />
    )
  }

  const data = quizQuery.data
  if (!data) return <QuizLoadingScreen />

  const onBack = () => navigate({ to: '/', params: {} })

  if (data.attempt.status === 'completed') {
    return <CompletedQuiz quiz={data.quiz} onBack={onBack} />
  }

  return <QuizGameContainer data={data} onExit={onBack} />
}
