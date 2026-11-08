import { http } from './api'
import type { MeetingSession } from '@/types'

export const getMeetingSession = async (
  studentId: number,
): Promise<Array<MeetingSession>> => {
  try {
    const response = await http.get(`/public/meeting-sessions/${studentId}`)
    return response.data.data.sessions ?? []
  } catch {
    return []
  }
}

export const getMeetingSessionById = async (
  id: string,
): Promise<MeetingSession | null> => {
  try {
    const response = await http.get(`/meeting-sessions/${id}`)
    return response.data.data ?? null
  } catch {
    return null
  }
}
