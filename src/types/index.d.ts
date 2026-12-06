export interface MeetingSessionUser {
  id: number
  name: string
  email: string
}

export interface MeetingSession {
  id: number
  student_id: number
  mentor_id: number
  student: MeetingSessionUser
  mentor: MeetingSessionUser
  session_date: string
  session_time: string
  duration: number
  status: string
  subject: string | null
  note: string | null
  description: string | null
}

export interface QuizOption {
  id: number
  option_text: string
  image_url?: string | null
}

export interface QuizQuestion {
  id: number
  question_text: string
  options: Array<QuizOption>
}

export interface QuizNavigation {
  current_index: number
  total_questions: number
  has_prev: boolean
  has_next: boolean
}

export interface QuizQuestionResponse {
  navigation: QuizNavigation
  question: QuizQuestion
}

export interface QuizAttempt {
  id: number
  status: string
  score: number | null
  started_at: string
  submitted_at: string | null
}

export interface QuizStatusResponse {
  has_attempt: boolean
  attempt: QuizAttempt | null
}

export interface QuizSubmitAnswer {
  question_id: number
  option_id: number
}

export interface QuizSubmitResponse {
  attempt_id: number
  score: number
  passing_score: number
  passed: boolean
  submitted_at: string
}

export type BlobatarBackground = 'none' | 'squircle' | 'circle' | 'square'

export type BlobatarExpression =
  | 'idle'
  | 'happy'
  | 'sad'
  | 'mad'
  | 'surprised'
  | 'wink'
  | 'sleepy'
  | 'smug'
  | 'unsure'
  | 'scared'
  | 'love'
  | 'shy'
  | 'sick'
  | 'thinking'

export interface BlobatarTraits {
  shape?: number
  'eye.ratio'?: number
  'eye.gap'?: number
  'eye.scale'?: number
  'body.ratio'?: number
}

export interface BlobatarProfile {
  seed: string
  background: BlobatarBackground
  hue: number
  tone: number
  expression: BlobatarExpression
  traits?: BlobatarTraits
}
