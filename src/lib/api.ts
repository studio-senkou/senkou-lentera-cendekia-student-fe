import axios from 'axios'
import Cookies from 'js-cookie'
import { toast } from 'sonner'
import { renewSession } from './auth'
import type { InternalAxiosRequestConfig } from 'axios'
import { useSession } from '@/stores/use-session'
import { env } from '@/env'

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

const AUTH_RETRY_EXEMPT = [
  '/auth/refresh',
  '/auth/logout',
  '/auth/login',
  '/auth/session',
]

function isAuthRetryExempt(url: string | undefined): boolean {
  return AUTH_RETRY_EXEMPT.some((path) => url?.includes(path))
}

let redirectingToLogin = false

function redirectToLogin(message: string): void {
  if (redirectingToLogin) return
  redirectingToLogin = true
  toast.error(message)
  window.location.href = '/login'
}

export const http = axios.create({
  baseURL: `${env.VITE_APP_API_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true,
})

http.interceptors.request.use(
  (config) => {
    const accessToken = useSession.getState().accessToken

    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

http.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined

    if (!originalRequest) {
      return Promise.reject(error)
    }

    if (isAuthRetryExempt(originalRequest.url)) {
      return Promise.reject(error)
    }

    const { refreshToken, clearToken } = useSession.getState()

    const sessionInvalidated =
      error.response?.status === 500 &&
      error.response?.data?.message ===
        'Session already invalidated or user logged out, please login again'

    if (sessionInvalidated) {
      clearToken()
      if (window.location.pathname !== '/login') {
        redirectToLogin('Session expired. Please log in again.')
      }
      return Promise.reject(error)
    }

    if (error.response?.status === 401) {
      if (originalRequest._retry) {
        clearToken()
        if (window.location.pathname !== '/login') {
          redirectToLogin('Session expired. Please log in again.')
        }
        return Promise.reject(error)
      }

      originalRequest._retry = true

      if (!refreshToken && !Cookies.get('refreshToken')) {
        clearToken()
        if (window.location.pathname !== '/login') {
          redirectToLogin('Session expired. Please log in again.')
        }
        return Promise.reject(error)
      }

      try {
        await renewSession()
        return await http.request(originalRequest)
      } catch (refreshError) {
        clearToken()
        if (window.location.pathname !== '/login') {
          redirectToLogin('Failed to renew session. Please log in again.')
        }
        return Promise.reject(refreshError)
      }
    } else if (error.response?.status === 403) {
      if (!isAuthRetryExempt(originalRequest.url)) {
        toast.error('You do not have permission to perform this action.')
      }
      return Promise.reject(error)
    }

    return Promise.reject(error)
  },
)
