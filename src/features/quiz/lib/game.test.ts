import { describe, expect, it } from 'vitest'

import {
  answerColumns,
  answersFromResults,
  FEEDBACK_HOLD_CORRECT_MS,
  FEEDBACK_HOLD_TIMEOUT_MS,
  FEEDBACK_HOLD_WRONG_MS,
  feedbackHoldMs,
  formatClock,
  formatPoints,
  formatQuizTimer,
  progressPercent,
  secondsUntil,
  splitQuestionText,
  totalDeadline,
  unansweredQuestions,
} from './game'
import type { QuizAnswerResultPayload } from '@/lib/quiz'

describe('game helpers', () => {
  describe('formatClock', () => {
    it('formats minutes and seconds', () => {
      expect(formatClock(0)).toBe('00:00')
      expect(formatClock(30)).toBe('00:30')
      expect(formatClock(90)).toBe('01:30')
      expect(formatClock(3661)).toBe('61:01')
    })

    it('clamps negatives', () => {
      expect(formatClock(-5)).toBe('00:00')
    })
  })

  describe('formatQuizTimer', () => {
    it('shows readable minutes/hours when more than 1 minute remains', () => {
      expect(formatQuizTimer(61)).toBe('2 menit')
      expect(formatQuizTimer(90)).toBe('2 menit')
      expect(formatQuizTimer(900)).toBe('15 menit')
      expect(formatQuizTimer(3600)).toBe('1 jam')
      expect(formatQuizTimer(3661)).toBe('1 jam 2 mnt')
    })

    it('switches to mm:ss countdown at 1 minute or less', () => {
      expect(formatQuizTimer(60)).toBe('01:00')
      expect(formatQuizTimer(59)).toBe('00:59')
      expect(formatQuizTimer(5)).toBe('00:05')
      expect(formatQuizTimer(0)).toBe('00:00')
      expect(formatQuizTimer(-3)).toBe('00:00')
    })
  })

  describe('formatPoints', () => {
    it('formats with id-ID grouping', () => {
      expect(formatPoints(0)).toBe('0')
      expect(formatPoints(1500)).toBe('1.500')
      expect(formatPoints(1000000)).toBe('1.000.000')
    })
  })

  describe('progressPercent', () => {
    it('computes the current-question progress', () => {
      expect(progressPercent(0, 10)).toBe(10)
      expect(progressPercent(4, 10)).toBe(50)
      expect(progressPercent(9, 10)).toBe(100)
      expect(progressPercent(0, 0)).toBe(0)
    })
  })

  describe('totalDeadline / secondsUntil', () => {
    it('computes a total deadline from started_at', () => {
      const started = new Date('2026-10-25T10:00:00Z')
      const deadline = totalDeadline(
        { time_limit_minutes: 30 },
        started.toISOString(),
      )
      expect(deadline?.getTime()).toBe(started.getTime() + 30 * 60 * 1000)
    })

    it('returns null when there is no time limit or started_at', () => {
      expect(totalDeadline({ time_limit_minutes: null }, undefined)).toBeNull()
      expect(totalDeadline({ time_limit_minutes: 30 }, undefined)).toBeNull()
    })

    it('counts seconds until a deadline', () => {
      const future = new Date(Date.now() + 95 * 1000)
      expect(secondsUntil(future)).toBe(95)
      expect(secondsUntil(null)).toBe(Infinity)
      expect(secondsUntil(new Date(Date.now() - 1000))).toBe(0)
    })
  })

  describe('answersFromResults', () => {
    it('maps answers by question id', () => {
      const answers = [
        {
          question_id: 1,
          question_text: 'Q1',
          option_id: 5,
          option_text: 'A',
          correct_option_id: 5,
          correct_option_text: 'A',
          is_correct: true,
          points: 1000,
        },
      ]
      const map = answersFromResults(answers)
      expect(map[1].isCorrect).toBe(true)
      expect(map[1].points).toBe(1000)
      expect(map[1].correctOptionId).toBe(5)
    })
  })

  describe('splitQuestionText', () => {
    it('splits a fill-in-the-blank question around the blank', () => {
      expect(
        splitQuestionText('Untuk menghubungkan API diperlukan penggunaan ____'),
      ).toEqual({
        before: 'Untuk menghubungkan API diperlukan penggunaan',
        after: '',
        hasBlank: true,
      })
    })

    it('keeps the trailing sentence after the blank', () => {
      expect(
        splitQuestionText('React JS disebut ____ oleh banyak orang'),
      ).toEqual({
        before: 'React JS disebut',
        after: 'oleh banyak orang',
        hasBlank: true,
      })
    })

    it('supports dotted blanks', () => {
      expect(splitQuestionText('Jawabannya adalah .....')).toEqual({
        before: 'Jawabannya adalah',
        after: '',
        hasBlank: true,
      })
    })

    it('returns the whole text when there is no blank', () => {
      expect(splitQuestionText('Apa itu React JS?')).toEqual({
        before: 'Apa itu React JS?',
        after: '',
        hasBlank: false,
      })
    })
  })

  describe('answerColumns', () => {
    it('keeps two answers in two columns', () => {
      expect(answerColumns(2)).toBe(2)
    })

    it('uses three columns for three answers', () => {
      expect(answerColumns(3)).toBe(3)
    })

    it('caps the grid at four columns', () => {
      expect(answerColumns(4)).toBe(4)
      expect(answerColumns(6)).toBe(4)
    })
  })

  describe('feedbackHoldMs', () => {
    const baseResult: QuizAnswerResultPayload = {
      question_id: 1,
      option_id: 1,
      is_correct: true,
      correct_option_id: 1,
      points_awarded: 600,
      total_points: 600,
      current_streak: 1,
      max_streak: 1,
      answered_count: 1,
      total_questions: 10,
      already_answered: false,
    }

    it('holds a correct answer for the shortest time', () => {
      expect(feedbackHoldMs({ kind: 'answer', result: baseResult })).toBe(
        FEEDBACK_HOLD_CORRECT_MS,
      )
    })

    it('holds a wrong answer longer so the key can be read', () => {
      expect(
        feedbackHoldMs({
          kind: 'answer',
          result: { ...baseResult, is_correct: false },
        }),
      ).toBe(FEEDBACK_HOLD_WRONG_MS)
    })

    it('uses the timeout hold for unanswered questions', () => {
      expect(feedbackHoldMs({ kind: 'timeout' })).toBe(FEEDBACK_HOLD_TIMEOUT_MS)
    })
  })

  describe('unansweredQuestions', () => {
    const questions = [
      { id: 10, question_text: 'Q1', options: [] },
      { id: 20, question_text: 'Q2', options: [] },
      { id: 30, question_text: 'Q3', options: [] },
    ]

    it('returns only unanswered questions with original indices', () => {
      expect(unansweredQuestions(questions, { 20: 99 })).toEqual([
        { question: questions[0], index: 0 },
        { question: questions[2], index: 2 },
      ])
    })

    it('returns empty array when all questions are answered', () => {
      expect(
        unansweredQuestions(questions, { 10: 1, 20: 2, 30: 3 }),
      ).toEqual([])
    })
  })
})
