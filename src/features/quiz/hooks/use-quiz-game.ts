import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type {
  QuizAttemptPayload,
  QuizInfo,
  QuizQuestion,
  QuizResultsPayload,
} from '@/lib/quiz'
import type { AnswerState, QuizFeedback } from '@/features/quiz/lib/game'
import {
  finishQuizAttempt,
  getNextQuizQuestion,
  getQuizResults,
  submitQuizAnswer,
} from '@/lib/quiz'
import {
  answersFromResults,
  feedbackHoldMs,
  MIN_CHECK_MS,
  perQuestionSeconds,
  secondsUntil,
  totalDeadline,
} from '@/features/quiz/lib/game'

export type QuizGamePhase =
  | 'loading'
  | 'start'
  | 'playing'
  | 'checking'
  | 'feedback'
  | 'finishing'
  | 'results'
  | 'error'

interface UseQuizGameInput {
  quiz: QuizInfo
  attempt: QuizAttemptPayload
  questions: Array<QuizQuestion>
}

export function useQuizGame({ quiz, attempt, questions }: UseQuizGameInput) {
  const queryClient = useQueryClient()
  const [phase, setPhase] = useState<QuizGamePhase>('loading')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({})
  const [points, setPoints] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [feedback, setFeedback] = useState<QuizFeedback | null>(null)
  const [results, setResults] = useState<QuizResultsPayload | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isBusy, setIsBusy] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(0)

  const mountedRef = useRef(true)
  const phaseRef = useRef<QuizGamePhase>(phase)
  const busyRef = useRef(isBusy)
  const indexRef = useRef(index)
  const deadlineRef = useRef<Date | null>(null)
  const secondsLeftRef = useRef(0)
  const tickerRef = useRef<number | null>(null)

  const questionSeconds = useMemo(
    () => perQuestionSeconds(quiz, questions.length),
    [quiz, questions.length],
  )

  const quizDeadline = useMemo(
    () => totalDeadline(quiz, attempt.started_at),
    [quiz, attempt.started_at],
  )

  const clearTicker = useCallback(() => {
    if (tickerRef.current !== null) {
      window.clearInterval(tickerRef.current)
      tickerRef.current = null
    }
  }, [])

  const resetQuestionTimer = useCallback(
    (remainingOverride?: number) => {
      const now = Date.now()
      const remaining =
        remainingOverride === undefined
          ? questionSeconds
          : Math.max(0, remainingOverride)
      const perQuestionEnd = now + remaining * 1000
      const capped =
        quizDeadline === null
          ? perQuestionEnd
          : Math.min(perQuestionEnd, quizDeadline.getTime())
      const next = new Date(capped)

      deadlineRef.current = next
      const left = secondsUntil(next, now)
      secondsLeftRef.current = left
      setSecondsLeft(left)
    },
    [questionSeconds, quizDeadline],
  )

  const finish = useCallback(async () => {
    phaseRef.current = 'finishing'
    clearTicker()
    setFeedback(null)
    setPhase('finishing')

    try {
      await finishQuizAttempt(quiz.id)
    } catch {
      try {
        const existing = await getQuizResults(quiz.id)
        if (existing.status !== 'completed') {
          throw new Error('Gagal menyelesaikan kuis')
        }
      } catch (cause) {
        if (!mountedRef.current) return
        setError(
          cause instanceof Error ? cause.message : 'Gagal menyelesaikan kuis',
        )
        setPhase('error')
        return
      }
    }

    try {
      const loaded = await getQuizResults(quiz.id)
      if (!mountedRef.current) return
      setResults(loaded)
      setPhase('results')
      await queryClient.invalidateQueries({ queryKey: ['quiz', 'histories'] })
    } catch (cause) {
      if (!mountedRef.current) return
      setError(
        cause instanceof Error ? cause.message : 'Gagal memuat hasil kuis',
      )
      setPhase('error')
    }
  }, [clearTicker, queryClient, quiz.id])

  const advance = useCallback(() => {
    const nextIndex = indexRef.current + 1

    if (nextIndex >= questions.length) {
      void finish()
      return
    }

    indexRef.current = nextIndex
    phaseRef.current = 'playing'
    setIndex(nextIndex)
    setFeedback(null)
    setPhase('playing')
    resetQuestionTimer()
    void getNextQuizQuestion(quiz.id).catch(() => undefined)
  }, [finish, questions.length, quiz.id, resetQuestionTimer])

  const handleTimeout = useCallback(() => {
    if (phaseRef.current !== 'playing' || busyRef.current) return

    if (quizDeadline !== null && Date.now() >= quizDeadline.getTime()) {
      clearTicker()
      void finish()
      return
    }

    phaseRef.current = 'feedback'
    setFeedback({ kind: 'timeout' })
    setPhase('feedback')
  }, [clearTicker, finish, quizDeadline])

  const selectOption = useCallback(
    async (optionId: number) => {
      if (phaseRef.current !== 'playing' || busyRef.current) return

      const question = questions.at(indexRef.current)
      if (!question) return

      busyRef.current = true
      phaseRef.current = 'checking'
      setIsBusy(true)
      setPhase('checking')

      const startedAt = Date.now()

      try {
        const result = await submitQuizAnswer(quiz.id, {
          question_id: question.id,
          option_id: optionId,
        })

        // Keep the Quizizz-style "checking" moment visible even on fast servers.
        const elapsed = Date.now() - startedAt
        if (elapsed < MIN_CHECK_MS) {
          await new Promise((resolve) =>
            window.setTimeout(resolve, MIN_CHECK_MS - elapsed),
          )
        }

        if (!mountedRef.current) return

        setAnswers((current) => ({
          ...current,
          [question.id]: {
            questionId: question.id,
            optionId: result.option_id,
            isCorrect: result.is_correct,
            correctOptionId: result.correct_option_id,
            points: result.points_awarded,
          },
        }))
        setPoints(result.total_points)
        setStreak(result.current_streak)
        setMaxStreak(result.max_streak)
        setFeedback({ kind: 'answer', result })
        phaseRef.current = 'feedback'
        setPhase('feedback')
      } catch (cause) {
        if (!mountedRef.current) return
        phaseRef.current = 'playing'
        setFeedback(null)
        setPhase('playing')
        resetQuestionTimer(secondsLeftRef.current)
        toast.error(
          cause instanceof Error ? cause.message : 'Gagal menyimpan jawaban',
        )
      } finally {
        if (mountedRef.current) {
          busyRef.current = false
          setIsBusy(false)
        }
      }
    },
    [questions, quiz.id, resetQuestionTimer],
  )

  const continueNow = useCallback(() => {
    if (phaseRef.current !== 'feedback') return
    advance()
  }, [advance])

  // Auto-advance like Quizizz: the result banner has its own short lifetime.
  useEffect(() => {
    if (phase !== 'feedback' || !feedback) return

    const timer = window.setTimeout(() => {
      advance()
    }, feedbackHoldMs(feedback))

    return () => window.clearTimeout(timer)
  }, [advance, feedback, phase])

  const start = useCallback(() => {
    setFeedback(null)
    phaseRef.current = 'playing'
    setPhase('playing')
    resetQuestionTimer()
  }, [resetQuestionTimer])

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  useEffect(() => {
    busyRef.current = isBusy
  }, [isBusy])

  useEffect(() => {
    indexRef.current = index
  }, [index])

  useEffect(() => {
    if (phase !== 'playing') {
      clearTicker()
      return
    }

    clearTicker()
    tickerRef.current = window.setInterval(() => {
      const left = secondsUntil(deadlineRef.current)
      secondsLeftRef.current = left
      setSecondsLeft(left)
      if (left <= 0) handleTimeout()
    }, 250)

    return clearTicker
  }, [phase, handleTimeout, clearTicker])

  useEffect(() => {
    mountedRef.current = true
    let cancelled = false

    const hydrate = async () => {
      try {
        const loaded = await getQuizResults(quiz.id)
        if (cancelled || !mountedRef.current) return

        setPoints(loaded.points)
        setStreak(loaded.current_streak)
        setMaxStreak(loaded.max_streak)

        const stored = answersFromResults(loaded.answers)
        setAnswers(stored)

        if (loaded.status === 'completed') {
          setResults(loaded)
          setPhase('results')
          return
        }

        const nextIndex = questions.findIndex(
          (question) => !(question.id in stored),
        )

        if (nextIndex === -1) {
          void finish()
          return
        }

        indexRef.current = nextIndex
        setIndex(nextIndex)

        if (loaded.answers.length > 0) {
          const startedAt = loaded.question_started_at
            ? new Date(loaded.question_started_at).getTime()
            : Date.now()
          const elapsed = Number.isNaN(startedAt)
            ? 0
            : Math.max(0, (Date.now() - startedAt) / 1000)

          setPhase('playing')
          resetQuestionTimer(questionSeconds - elapsed)
          return
        }

        setPhase('start')
      } catch {
        if (cancelled || !mountedRef.current) return
        setPhase('start')
      }
    }

    void hydrate()

    return () => {
      cancelled = true
    }
  }, [finish, questions, quiz.id, questionSeconds, resetQuestionTimer])

  useEffect(() => {
    return () => {
      mountedRef.current = false
      clearTicker()
    }
  }, [clearTicker])

  const currentQuestion = questions.at(index) ?? null

  return {
    phase,
    index,
    totalQuestions: questions.length,
    currentQuestion,
    answers,
    points,
    streak,
    maxStreak,
    feedback,
    results,
    error,
    isBusy,
    secondsLeft,
    questionSeconds,
    start,
    selectOption,
    continueNow,
    finish,
  }
}
