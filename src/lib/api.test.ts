// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://localhost/"}

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AxiosError } from 'axios'
import Cookies from 'js-cookie'
import { toast } from 'sonner'

import { http } from './api'
import type { InternalAxiosRequestConfig } from 'axios'
import { useSession } from '@/stores/use-session'

vi.mock('sonner', () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
  },
}))

vi.mock('@/env', () => ({
  env: {
    VITE_APP_API_URL: 'http://localhost:8787',
    VITE_IMAGE_SRC: 'http://localhost:8787/images',
  },
}))

const originalAdapter = http.defaults.adapter

function unauthorized(config: InternalAxiosRequestConfig): AxiosError {
  return new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, {
    data: {},
    status: 401,
    statusText: 'Unauthorized',
    headers: {},
    config,
  })
}

function forbidden(config: InternalAxiosRequestConfig): AxiosError {
  return new AxiosError('Forbidden', 'ERR_BAD_REQUEST', config, undefined, {
    data: {},
    status: 403,
    statusText: 'Forbidden',
    headers: {},
    config,
  })
}

function sessionInvalidated(config: InternalAxiosRequestConfig): AxiosError {
  return new AxiosError(
    'Session already invalidated',
    'ERR_BAD_RESPONSE',
    config,
    undefined,
    {
      data: {
        status: 'fail',
        message:
          'Session already invalidated or user logged out, please login again',
      },
      status: 500,
      statusText: 'Internal Server Error',
      headers: {},
      config,
    },
  )
}

function refreshed(config: InternalAxiosRequestConfig) {
  return {
    data: {
      status: 'success',
      data: {
        active_role: 'user',
        access_token: 'new-access',
        refresh_token: 'new-refresh',
        access_token_expiry: new Date(Date.now() + 60_000).toISOString(),
        refresh_token_expiry: new Date(
          Date.now() + 90 * 24 * 60 * 60 * 1000,
        ).toISOString(),
      },
    },
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
  }
}

function isRetry(config: InternalAxiosRequestConfig): boolean {
  return (
    (config as InternalAxiosRequestConfig & { _retry?: boolean })._retry ===
    true
  )
}

describe('http session refresh', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.history.replaceState({}, '', '/')
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    Cookies.remove('activeRole')
    useSession.setState({
      accessToken: 'old-access',
      refreshToken: 'old-refresh',
      activeRole: 'user',
    })
  })

  afterEach(() => {
    http.defaults.adapter = originalAdapter
    Cookies.remove('accessToken')
    Cookies.remove('refreshToken')
    Cookies.remove('activeRole')
    useSession.setState({
      accessToken: null,
      refreshToken: null,
      activeRole: null,
    })
  })

  it('refreshes an expired access token and retries the original request', async () => {
    let refreshCalls = 0
    let protectedCalls = 0
    let retriedAuthorization = ''

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        return refreshed(config)
      }
      if (config.url === '/protected') {
        protectedCalls += 1
        if (!isRetry(config)) throw unauthorized(config)
        retriedAuthorization = String(config.headers.Authorization)
        return {
          data: { ok: true },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    const response = await http.get('/protected')

    expect(response.data).toEqual({ ok: true })
    expect(refreshCalls).toBe(1)
    expect(protectedCalls).toBe(2)
    expect(retriedAuthorization).toBe('Bearer new-access')
    expect(useSession.getState().accessToken).toBe('new-access')
    expect(useSession.getState().refreshToken).toBe('new-refresh')
    expect(useSession.getState().activeRole).toBe('user')
    expect(Cookies.get('accessToken')).toBe('new-access')
    expect(Cookies.get('refreshToken')).toBe('new-refresh')
  })

  it('uses the rotated refresh token for a later refresh', async () => {
    let refreshCalls = 0
    let protectedCalls = 0
    const refreshTokens: Array<string> = []

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        const body = JSON.parse(String(config.data)) as { token: string }
        refreshTokens.push(body.token)
        const suffix = refreshCalls === 1 ? 'new' : 'newer'
        return {
          data: {
            status: 'success',
            data: {
              active_role: 'user',
              access_token: `${suffix}-access`,
              refresh_token: `${suffix}-refresh`,
              access_token_expiry: new Date(Date.now() + 60_000).toISOString(),
              refresh_token_expiry: new Date(
                Date.now() + 90 * 24 * 60 * 60 * 1000,
              ).toISOString(),
            },
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }
      }
      if (config.url === '/protected') {
        protectedCalls += 1
        if (protectedCalls === 1 || protectedCalls === 3) {
          throw unauthorized(config)
        }
        return {
          data: { ok: true },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await http.get('/protected')
    await http.get('/protected')

    expect(protectedCalls).toBe(4)
    expect(refreshTokens).toEqual(['old-refresh', 'new-refresh'])
    expect(useSession.getState().accessToken).toBe('newer-access')
    expect(useSession.getState().refreshToken).toBe('newer-refresh')
  })

  it('shares one refresh across concurrent 401 responses', async () => {
    let refreshCalls = 0
    let protectedCalls = 0

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        await new Promise((resolve) => setTimeout(resolve, 10))
        return refreshed(config)
      }
      if (config.url === '/protected') {
        protectedCalls += 1
        if (!isRetry(config)) throw unauthorized(config)
        return {
          data: { ok: true },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    const responses = await Promise.all([
      http.get('/protected'),
      http.get('/protected'),
    ])

    expect(responses.map((response) => response.data)).toEqual([
      { ok: true },
      { ok: true },
    ])
    expect(refreshCalls).toBe(1)
    expect(protectedCalls).toBe(4)
  })

  it('does not try to refresh a failed refresh request', async () => {
    let refreshCalls = 0

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        throw unauthorized(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(
      http.put('/auth/refresh', { token: 'old-refresh' }),
    ).rejects.toThrow('Unauthorized')
    expect(refreshCalls).toBe(1)
  })

  it('does not try to refresh a failed session materialization request', async () => {
    let sessionCalls = 0
    let refreshCalls = 0

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/session') {
        sessionCalls += 1
        throw unauthorized(config)
      }
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        return refreshed(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(http.get('/auth/session')).rejects.toThrow('Unauthorized')
    expect(sessionCalls).toBe(1)
    expect(refreshCalls).toBe(0)
  })

  it('does not try to refresh a failed login request', async () => {
    let loginCalls = 0
    let refreshCalls = 0

    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/login') {
        loginCalls += 1
        throw unauthorized(config)
      }
      if (config.url === '/auth/refresh') {
        refreshCalls += 1
        return refreshed(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(
      http.post('/auth/login', { email: 'a@b.c', password: 'x' }),
    ).rejects.toThrow('Unauthorized')
    expect(loginCalls).toBe(1)
    expect(refreshCalls).toBe(0)
  })

  it('leaves the forbidden message to the login caller', async () => {
    http.defaults.adapter = async (config) => {
      if (config.url === '/auth/login') {
        throw forbidden(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(
      http.post('/auth/login', { email: 'a@b.c', password: 'x' }),
    ).rejects.toThrow('Forbidden')
    expect(vi.mocked(toast.error)).not.toHaveBeenCalled()
  })

  it('shows the generic forbidden message for other endpoints', async () => {
    http.defaults.adapter = async (config) => {
      if (config.url === '/protected') {
        throw forbidden(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(http.get('/protected')).rejects.toThrow('Forbidden')
    expect(vi.mocked(toast.error)).toHaveBeenCalledWith(
      'You do not have permission to perform this action.',
    )
  })

  it('clears the session when the backend reports an invalidated session', async () => {
    window.history.replaceState({}, '', '/login')

    http.defaults.adapter = async (config) => {
      if (config.url === '/protected') {
        throw sessionInvalidated(config)
      }
      throw new Error(`Unexpected request: ${config.url}`)
    }

    await expect(http.get('/protected')).rejects.toThrow(
      'Session already invalidated',
    )
    expect(useSession.getState().accessToken).toBeNull()
    expect(useSession.getState().refreshToken).toBeNull()
  })
})
