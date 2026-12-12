import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import type {
  QuizAttemptPayload,
  QuizInfo,
  QuizQuestion,
  QuizResultsPayload,
} from '@/lib/quiz'
import type { AnswerState } from '@/features/quiz/lib/game'
import {
  finishQuizAttempt,
  getNextQuizQuestion,
  getPreviousQuizQuestion,
  getQuizResults,
  submitQuizAnswers,
} from '@/lib/quiz'
import {
  answersFromResults,
  secondsUntil,
  totalDeadline,
} from '@/features/quiz/lib/game'

export type QuizGamePhase =
  | 'loading'
  | 'start'
  | 'playing'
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
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({})
  const [points, setPoints] = useState(0)
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [results, setResults] = useState<QuizResultsPayload | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isBusy, setIsBusy] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(Number.POSITIVE_INFINITY)

  const mountedRef = useRef(true)
  const phaseRef = useRef<QuizGamePhase>(phase)
  const busyRef = useRef(isBusy)
  const indexRef = useRef(index)
  const deadlineRef = useRef<Date | null>(null)
  const secondsLeftRef = useRef(0)
  const tickerRef = useRef<number | null>(null)
  const selectedAnswersRef = useRef(selectedAnswers)

  useEffect(() => {
    selectedAnswersRef.current = selectedAnswers
  }, [selectedAnswers])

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

  const submitFinal = useCallback(async () => {
    phaseRef.current = 'finishing'
    clearTicker()
    setPhase('finishing')

    const answersPayload = Object.entries(selectedAnswersRef.current).map(
      ([qId, optId]) => ({
        question_id: Number(qId),
        option_id: optId,
      }),
    )

    try {
      if (answersPayload.length > 0) {
        await submitQuizAnswers(quiz.id, answersPayload)
      } else {
        await finishQuizAttempt(quiz.id)
      }
    } catch {
      try {
        await finishQuizAttempt(quiz.id)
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
      void new Audio('/sounds/duolingo-completed-lesson.mp3')
        .play()
        .catch(() => undefined)
      await queryClient.invalidateQueries({ queryKey: ['quiz', 'histories'] })
    } catch (cause) {
      if (!mountedRef.current) return
      setError(
        cause instanceof Error ? cause.message : 'Gagal memuat hasil kuis',
      )
      setPhase('error')
    }
  }, [clearTicker, queryClient, quiz.id])

  const goToNext = useCallback(() => {
    const nextIndex = indexRef.current + 1
    if (nextIndex < questions.length) {
      indexRef.current = nextIndex
      setIndex(nextIndex)
      void getNextQuizQuestion(quiz.id).catch(() => undefined)
    }
  }, [questions.length, quiz.id])

  const goToPrev = useCallback(() => {
    const prevIndex = indexRef.current - 1
    if (prevIndex >= 0) {
      indexRef.current = prevIndex
      setIndex(prevIndex)
      void getPreviousQuizQuestion(quiz.id).catch(() => undefined)
    }
  }, [quiz.id])

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (targetIndex >= 0 && targetIndex < questions.length) {
        indexRef.current = targetIndex
        setIndex(targetIndex)
      }
    },
    [questions.length],
  )

  const selectOption = useCallback(
    (optionId: number) => {
      const question = questions.at(indexRef.current)
      if (!question) return

      setSelectedAnswers((current) => ({
        ...current,
        [question.id]: optionId,
      }))
    },
    [questions],
  )

  const start = useCallback(() => {
    phaseRef.current = 'playing'
    setPhase('playing')
    deadlineRef.current = quizDeadline
    const left = secondsUntil(quizDeadline)
    secondsLeftRef.current = left
    setSecondsLeft(left)
  }, [quizDeadline])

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
    if (phase !== 'playing' || !quizDeadline) {
      clearTicker()
      return
    }

    clearTicker()
    tickerRef.current = window.setInterval(() => {
      const left = secondsUntil(deadlineRef.current)
      secondsLeftRef.current = left
      setSecondsLeft(left)
      if (left <= 0) {
        // Time expired, automatically submit all
        void submitFinal()
      }
    }, 250)

    return clearTicker
  }, [phase, quizDeadline, submitFinal, clearTicker])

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

        const initialSelected: Record<number, number> = {}
        for (const ans of loaded.answers) {
          if (ans.option_id) {
            initialSelected[ans.question_id] = ans.option_id
          }
        }
        setSelectedAnswers(initialSelected)

        if (loaded.status === 'completed') {
          setResults(loaded)
          setPhase('results')
          return
        }

        const nextIndex = questions.findIndex(
          (question) => !(question.id in stored),
        )

        if (nextIndex !== -1) {
          indexRef.current = nextIndex
          setIndex(nextIndex)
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
  }, [questions, quiz.id])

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
    selectedAnswers,
    points,
    streak,
    maxStreak,
    results,
    error,
    isBusy,
    secondsLeft,
    start,
    selectOption,
    goToNext,
    goToPrev,
    goToIndex,
    submitFinal,
  }
}
