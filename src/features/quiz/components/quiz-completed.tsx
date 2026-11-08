import { useQuery } from '@tanstack/react-query'
import { QuizErrorScreen } from './quiz-error-screen'
import { QuizLoadingScreen } from './quiz-loading-screen'
import { QuizResultsScreen } from './quiz-results-screen'
import type { QuizInfo, QuizResultsPayload } from '@/lib/quiz'
import { getQuizResults } from '@/lib/quiz'

interface CompletedQuizProps {
  quiz: QuizInfo
  onBack: () => void
}

export function CompletedQuiz({ quiz, onBack }: CompletedQuizProps) {
  const resultsQuery = useQuery<QuizResultsPayload>({
    queryKey: ['quiz', quiz.id, 'results'],
    queryFn: () => getQuizResults(quiz.id),
    staleTime: 0,
  })

  if (resultsQuery.isLoading) return <QuizLoadingScreen />

  if (resultsQuery.isError) {
    const error =
      resultsQuery.error instanceof Error
        ? resultsQuery.error
        : new Error(String(resultsQuery.error))
    return (
      <QuizErrorScreen
        title="Gagal memuat hasil kuis"
        message={error.message}
        error={error}
        onRetry={() => resultsQuery.refetch()}
      />
    )
  }

  if (!resultsQuery.data) return <QuizLoadingScreen />

  return (
    <QuizResultsScreen
      results={resultsQuery.data}
      title={quiz.title}
      onBack={onBack}
    />
  )
}
