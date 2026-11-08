import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getMeetingSession, getMeetingSessionById } from './meeting-session'
import type { MeetingSession } from '@/types'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
}))

vi.mock('./api', () => ({
  http: mocks,
}))

const SESSION: MeetingSession = {
  id: 7,
  student_id: 42,
  mentor_id: 9,
  student: { id: 42, name: 'Student', email: 'student@example.com' },
  mentor: { id: 9, name: 'Mentor', email: 'mentor@example.com' },
  session_date: '2026-03-15',
  session_time: '10:30:00',
  duration: 60,
  status: 'pending',
  subject: 'Algebra',
  note: 'Bring notebook',
  description: 'Algebra review session',
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('getMeetingSession', () => {
  it('loads the student sessions from the public endpoint', async () => {
    mocks.get.mockResolvedValue({ data: { data: { sessions: [SESSION] } } })

    const sessions = await getMeetingSession(42)

    expect(mocks.get).toHaveBeenCalledWith('/public/meeting-sessions/42')
    expect(sessions).toEqual([SESSION])
  })

  it('returns an empty list when the request fails', async () => {
    mocks.get.mockRejectedValue(new Error('network'))

    await expect(getMeetingSession(42)).resolves.toEqual([])
  })
})

describe('getMeetingSessionById', () => {
  it('reads the session directly from the response data', async () => {
    mocks.get.mockResolvedValue({ data: { data: SESSION } })

    const session = await getMeetingSessionById('7')

    expect(mocks.get).toHaveBeenCalledWith('/meeting-sessions/7')
    expect(session).toEqual(SESSION)
  })

  it('returns null when the request fails', async () => {
    mocks.get.mockRejectedValue(new Error('not found'))

    await expect(getMeetingSessionById('7')).resolves.toBeNull()
  })
})
