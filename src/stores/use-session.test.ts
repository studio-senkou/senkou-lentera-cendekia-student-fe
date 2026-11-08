// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://localhost/"}

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Cookies from 'js-cookie'

import { useSession } from './use-session'

vi.mock('@/env', () => ({
  env: {
    VITE_APP_API_URL: 'http://localhost:8787',
    VITE_IMAGE_SRC: 'http://localhost:8787/images',
  },
}))

const studentSession = {
  active_role: 'user' as const,
  access_token: 'access',
  refresh_token: 'refresh',
  access_token_expiry: new Date(Date.now() + 60_000).toISOString(),
  refresh_token_expiry: new Date(
    Date.now() + 90 * 24 * 60 * 60 * 1000,
  ).toISOString(),
}

describe('useSession.authenticate', () => {
  beforeEach(() => {
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    Cookies.remove('activeRole')
    useSession.setState({
      accessToken: null,
      refreshToken: null,
      activeRole: null,
    })
  })

  afterEach(() => {
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    Cookies.remove('activeRole')
  })

  it('persists a student session', async () => {
    await useSession.getState().authenticate(studentSession)

    expect(useSession.getState().activeRole).toBe('user')
    expect(useSession.getState().accessToken).toBe('access')
    expect(useSession.getState().refreshToken).toBe('refresh')
    expect(Cookies.get('activeRole')).toBe('user')
  })

  it('rejects a mentor session without persisting it', async () => {
    await expect(
      useSession
        .getState()
        .authenticate({ ...studentSession, active_role: 'mentor' }),
    ).rejects.toThrow('Only student accounts can access this portal')

    expect(useSession.getState().activeRole).toBeNull()
    expect(useSession.getState().accessToken).toBeNull()
    expect(useSession.getState().refreshToken).toBeNull()
    expect(Cookies.get('accessToken')).toBeUndefined()
  })
})
