// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://localhost/"}

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { toast } from 'sonner'

import { http } from './api'
import { loggedInUser, verifyAccountByEmail } from './auth'

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

vi.mock('./api', () => ({
  http: {
    post: vi.fn(),
    put: vi.fn(),
  },
}))

const { authenticateMock } = vi.hoisted(() => ({
  authenticateMock: vi.fn(),
}))

vi.mock('@/stores/use-session', () => ({
  useSession: {
    getState: () => ({
      authenticate: authenticateMock,
      refreshToken: 'refresh-token',
    }),
  },
}))

const postMock = vi.mocked(http.post)
const errorMock = vi.mocked(toast.error)

const studentSession = {
  active_role: 'user',
  access_token: 'access',
  refresh_token: 'refresh',
  access_token_expiry: new Date(Date.now() + 60_000).toISOString(),
  refresh_token_expiry: new Date(
    Date.now() + 90 * 24 * 60 * 60 * 1000,
  ).toISOString(),
}

describe('student-only authentication', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('verifies student accounts by email', async () => {
    postMock.mockResolvedValue({
      status: 200,
      data: { status: 'success', data: { role: 'user' } },
    } as never)

    await expect(verifyAccountByEmail('student@test.local')).resolves.toBe(true)
  })

  it('rejects mentor accounts by email', async () => {
    postMock.mockResolvedValue({
      status: 200,
      data: { status: 'success', data: { role: 'mentor' } },
    } as never)

    await expect(verifyAccountByEmail('mentor@test.local')).resolves.toBe(false)
  })

  it('rejects admin accounts by email', async () => {
    postMock.mockResolvedValue({
      status: 200,
      data: { status: 'success', data: { role: 'admin' } },
    } as never)

    await expect(verifyAccountByEmail('admin@test.local')).resolves.toBe(false)
  })

  it('logs in student accounts and persists the session', async () => {
    postMock.mockResolvedValue({
      status: 200,
      data: { status: 'success', data: studentSession },
    } as never)

    await expect(
      loggedInUser('student@test.local', 'Password1!'),
    ).resolves.toBe(true)
    expect(authenticateMock).toHaveBeenCalledWith(studentSession)
  })

  it('rejects a non-student session returned by login', async () => {
    postMock.mockResolvedValue({
      status: 200,
      data: {
        status: 'success',
        data: { ...studentSession, active_role: 'mentor' },
      },
    } as never)

    await expect(loggedInUser('mentor@test.local', 'Password1!')).resolves.toBe(
      false,
    )
    expect(authenticateMock).not.toHaveBeenCalled()
    expect(errorMock).toHaveBeenCalledWith(
      'Only student accounts can log in to this portal.',
    )
  })

  it('reports forbidden student login attempts', async () => {
    postMock.mockRejectedValue(
      Object.assign(new Error('Forbidden'), {
        isAxiosError: true,
        response: { status: 403 },
      }),
    )

    await expect(loggedInUser('mentor@test.local', 'Password1!')).resolves.toBe(
      false,
    )
    expect(authenticateMock).not.toHaveBeenCalled()
    expect(errorMock).toHaveBeenCalledWith(
      'Only student accounts can log in to this portal.',
    )
  })
})
