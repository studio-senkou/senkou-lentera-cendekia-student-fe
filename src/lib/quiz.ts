import { http } from './api'

export interface QuizOption {
  id: number
  option_text: string
  image_url?: string | null
}

export interface QuizQuestion {
  id: number
  image_url?: string
  question_text: string
  options: Array<QuizOption>
}

export interface QuizNavigation {
  current_index: number
  total_questions: number
  has_prev: boolean
  has_next: boolean
}

export interface QuizQuestionPayload {
  navigation: QuizNavigation
  question: QuizQuestion
}

export interface QuizAttemptStatus {
  id: number
  status: string
  score: number | null
  started_at: string
  submitted_at: string | null
}

export interface QuizStatusPayload {
  has_attempt: boolean
  attempt: QuizAttemptStatus | null
}

export interface QuizAnswerPayload {
  question_id: number
  option_id?: number
  option_ids?: number[]
}

export interface QuizSubmitPayload {
  attempt_id: number
  score: number
  passing_score: number
  passed: boolean
  submitted_at: string
}

export interface QuizAnswerResultPayload {
  question_id: number
  option_id: number
  option_ids?: number[]
  is_correct: boolean
  correct_option_id: number | null
  correct_option_ids?: number[]
  points_awarded: number
  total_points: number
  current_streak: number
  max_streak: number
  answered_count: number
  total_questions: number
  already_answered: boolean
}

export interface QuizFinishPayload {
  attempt_id: number
  score: number | null
  passing_score: number
  passed: boolean
  submitted_at: string | null
  points: number
  max_streak: number
  correct_count: number
  answered_count: number
  total_questions: number
}

export interface QuizResultAnswer {
  question_id: number
  question_text: string
  question_image_url?: string | null
  option_id: number
  option_text: string
  option_image_url?: string | null
  correct_option_id: number | null
  correct_option_ids?: number[]
  correct_option_text?: string | null
  correct_option_image_url?: string | null
  is_correct: boolean
  points: number
}

export interface QuizResultsPayload {
  quiz_id: number
  attempt_id: number
  status: string
  score: number | null
  scoring_method?: 'standard' | 'tka_irt_2pl'
  estimated_theta?: number | null
  transformed_score?: number | null
  achievement_category?: string | null
  calibration_version?: string | null
  passing_score: number
  passed: boolean
  points: number
  current_streak: number
  max_streak: number
  started_at: string
  submitted_at: string | null
  question_started_at: string | null
  total_questions: number
  answered_count: number
  correct_count: number
  answers: Array<QuizResultAnswer>
}

export interface QuizInfo {
  id: number
  code?: string
  title?: string
  description?: string | null
  thumbnail_url?: string | null
  time_limit_minutes?: number | null
  passing_score?: number
}

export interface QuizAttemptPayload {
  id: number
  status: string
  started_at?: string
  score?: number | null
  submitted_at?: string | null
}

export interface QuizLoadPayload {
  quiz: QuizInfo
  attempt: QuizAttemptPayload
  questions: Array<QuizQuestion> | null
}

export interface QuizHistory {
  id: number
  quiz_id: number
  status: string
  score: number
  started_at: string
  submitted_at?: string | null
  reset_at?: string | null
  reset_by?: number | null
}

export interface QuizHistoriesPayload {
  histories: Array<QuizHistory>
  total: number
}

export interface QuizActivity {
  quizId: number
  title: string
  thumbnailUrl: string | null
  totalQuestions: number
  correctCount: number
  accuracy: number
  submittedAt: string | null
}

function getErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallbackMessage
}

async function fetchQuizQuestionDataWithGet(
  endpoint: string,
  fallbackMessage: string,
): Promise<QuizQuestionPayload> {
  try {
    const response = await http.get(endpoint)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizQuestionPayload
    }

    throw new Error(response.data?.message || fallbackMessage)
  } catch (error) {
    throw new Error(getErrorMessage(error, fallbackMessage))
  }
}

async function fetchQuizQuestionDataWithPost(
  endpoint: string,
  fallbackMessage: string,
): Promise<QuizQuestionPayload> {
  try {
    const response = await http.post(endpoint)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizQuestionPayload
    }

    throw new Error(response.data?.message || fallbackMessage)
  } catch (error) {
    throw new Error(getErrorMessage(error, fallbackMessage))
  }
}

export async function loadQuizByCode(code: string) {
  try {
    const response = await http.get(`/quiz/code/${code}`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizLoadPayload
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz'))
  }
}

export async function getQuizByCode(code: string) {
  try {
    const response = await http.get(`/quiz/code/${code}`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data.quiz as QuizInfo
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz'))
  }
}

export async function getQuizStatus(quizId: number) {
  try {
    const response = await http.get(`/quiz/${quizId}/status`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizStatusPayload
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz status')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz status'))
  }
}

export async function getCurrentQuizQuestion(quizId: number) {
  return fetchQuizQuestionDataWithGet(
    `/quiz/${quizId}/questions/current`,
    'Failed to fetch current quiz question',
  )
}

export async function getNextQuizQuestion(quizId: number) {
  return fetchQuizQuestionDataWithPost(
    `/quiz/${quizId}/questions/next`,
    'Failed to fetch next quiz question',
  )
}

export async function getPreviousQuizQuestion(quizId: number) {
  return fetchQuizQuestionDataWithPost(
    `/quiz/${quizId}/questions/prev`,
    'Failed to fetch previous quiz question',
  )
}

export async function submitQuizAnswers(
  quizId: number,
  answers: Array<QuizAnswerPayload>,
) {
  try {
    const response = await http.post(`/quiz/${quizId}/submit`, {
      answers,
    })

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizSubmitPayload
    }

    throw new Error(response.data?.message || 'Failed to submit quiz')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to submit quiz'))
  }
}

export async function submitQuizAnswer(
  quizId: number,
  answer: QuizAnswerPayload,
) {
  try {
    const response = await http.post(`/quiz/${quizId}/answer`, answer)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizAnswerResultPayload
    }

    throw new Error(response.data?.message || 'Failed to save answer')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to save answer'))
  }
}

export async function finishQuizAttempt(quizId: number) {
  try {
    const response = await http.post(`/quiz/${quizId}/finish`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizFinishPayload
    }

    throw new Error(response.data?.message || 'Failed to finish quiz')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to finish quiz'))
  }
}

export async function getQuizResults(quizId: number) {
  try {
    const response = await http.get(`/quiz/${quizId}/results`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizResultsPayload
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz results')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz results'))
  }
}

export async function getQuizHistories() {
  try {
    const response = await http.get('/quiz/histories')

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data as QuizHistoriesPayload
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz histories')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz histories'))
  }
}

export async function getQuizById(quizId: number) {
  try {
    const response = await http.get(`/quiz/${quizId}`)

    if (response.status === 200 && response.data?.status === 'success') {
      return response.data.data.quiz as QuizInfo
    }

    throw new Error(response.data?.message || 'Failed to fetch quiz')
  } catch (error) {
    throw new Error(getErrorMessage(error, 'Failed to fetch quiz'))
  }
}

/**
 * Builds the activity feed from quizzes the student has actually completed.
 * Only `completed` histories are used so that loading a quiz never creates a
 * new attempt for a quiz that was reset by an admin.
 */
export async function getQuizActivities(limit = 8): Promise<Array<QuizActivity>> {
  const { histories } = await getQuizHistories()

  const seenQuizIds = new Set<number>()
  const completed = histories
    .filter((history) => history.status === 'completed')
    .filter((history) => {
      if (seenQuizIds.has(history.quiz_id)) return false
      seenQuizIds.add(history.quiz_id)
      return true
    })
    .slice(0, limit)

  const activities = await Promise.all(
    completed.map(async (history): Promise<QuizActivity | null> => {
      try {
        const quiz = await getQuizById(history.quiz_id)

        let totalQuestions = 0
        let correctCount = 0
        let submittedAt = history.submitted_at ?? null
        let resultScore: number | null = null

        try {
          const results = await getQuizResults(history.quiz_id)
          totalQuestions = results.total_questions
          correctCount = results.correct_count
          submittedAt = results.submitted_at ?? submittedAt
          resultScore = results.score
        } catch {
          // The quiz metadata is still useful even if results fail to load.
        }

        const rawScore =
          typeof history.score === 'number' ? history.score : resultScore
        const accuracy =
          typeof rawScore === 'number'
            ? Math.round(rawScore * 10) / 10
            : totalQuestions > 0
              ? Math.round((correctCount / totalQuestions) * 1000) / 10
              : 0

        return {
          quizId: history.quiz_id,
          title: quiz.title?.trim() || 'Untitled quiz',
          thumbnailUrl: quiz.thumbnail_url ?? null,
          totalQuestions,
          correctCount,
          accuracy,
          submittedAt,
        }
      } catch {
        return null
      }
    }),
  )

  return activities.filter(
    (activity): activity is QuizActivity => activity !== null,
  )
}

