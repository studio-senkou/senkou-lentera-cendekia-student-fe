import type {
  QuizAnswerResultPayload,
  QuizInfo,
  QuizQuestion,
  QuizResultAnswer,
} from '@/lib/quiz'

/** Minimum time the "checking answer" animation stays on screen. */
export const MIN_CHECK_MS = 700

/** How long the result banner stays before moving to the next question. */
export const FEEDBACK_HOLD_CORRECT_MS = 1900
export const FEEDBACK_HOLD_WRONG_MS = 2800
export const FEEDBACK_HOLD_TIMEOUT_MS = 2400

export interface AnswerState {
  questionId: number
  optionId: number
  isCorrect: boolean
  correctOptionId: number | null
  points: number
}

export type QuizFeedback =
  | { kind: 'answer'; result: QuizAnswerResultPayload }
  | { kind: 'timeout' }

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function formatQuizTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.ceil(totalSeconds))
  if (safe <= 60) return formatClock(safe)

  const totalMinutes = Math.ceil(safe / 60)
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60)
    const mins = totalMinutes % 60
    return mins > 0 ? `${hours} jam ${mins} mnt` : `${hours} jam`
  }

  return `${totalMinutes} menit`
}

export function formatPoints(points: number): string {
  return new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(points)))
}

export function progressPercent(index: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(100, Math.max(0, ((index + 1) / total) * 100))
}

export function totalDeadline(
  quiz: Pick<QuizInfo, 'time_limit_minutes'>,
  startedAt: string | undefined,
): Date | null {
  if (!quiz.time_limit_minutes || !startedAt) return null

  const started = new Date(startedAt).getTime()
  if (Number.isNaN(started)) return null

  return new Date(started + quiz.time_limit_minutes * 60 * 1000)
}

export function secondsUntil(deadline: Date | null, now = Date.now()): number {
  if (!deadline) return Number.POSITIVE_INFINITY
  return Math.max(0, Math.ceil((deadline.getTime() - now) / 1000))
}

export function answersFromResults(
  answers: Array<QuizResultAnswer>,
): Record<number, AnswerState> {
  const out: Record<number, AnswerState> = {}

  for (const answer of answers) {
    out[answer.question_id] = {
      questionId: answer.question_id,
      optionId: answer.option_id,
      isCorrect: answer.is_correct,
      correctOptionId: answer.correct_option_id,
      points: answer.points,
    }
  }

  return out
}

export function accuracyPercent(correct: number, answered: number): number {
  if (answered <= 0) return 0
  return Math.round((correct / answered) * 100)
}

export function feedbackHoldMs(feedback: QuizFeedback): number {
  if (feedback.kind === 'timeout') return FEEDBACK_HOLD_TIMEOUT_MS
  if (feedback.result.is_correct) return FEEDBACK_HOLD_CORRECT_MS
  return FEEDBACK_HOLD_WRONG_MS
}

export interface QuestionSplit {
  before: string
  after: string
  hasBlank: boolean
}

/**
 * Splits a question around a fill-in-the-blank marker (`____` or `....`).
 * Quizizz reveals the answer inside the sentence; when there is no blank the
 * caller can render the answer chip underneath the question instead.
 */
export function splitQuestionText(text: string): QuestionSplit {
  const match = /_{2,}|\.{4,}/.exec(text)

  if (!match || match.index === undefined) {
    return { before: text, after: '', hasBlank: false }
  }

  return {
    before: text.slice(0, match.index).trimEnd(),
    after: text.slice(match.index + match[0].length).trimStart(),
    hasBlank: true,
  }
}

export function answerColumns(optionCount: number): 2 | 3 | 4 {
  if (optionCount >= 4) return 4
  if (optionCount === 3) return 3
  return 2
}

export interface UnansweredQuestionItem {
  question: QuizQuestion
  index: number
}

export function unansweredQuestions(
  questions: Array<QuizQuestion>,
  selectedAnswers: Record<number, number>,
): Array<UnansweredQuestionItem> {
  const out: Array<UnansweredQuestionItem> = []
  for (let index = 0; index < questions.length; index++) {
    const question = questions[index]
    if (!(question.id in selectedAnswers)) {
      out.push({ question, index })
    }
  }
  return out
}
