import { toast } from 'sonner'
import Cookies from 'js-cookie'
import { isAxiosError } from 'axios'
import { http } from './api'
import type { SessionDTO } from '@/stores/use-session'
import { useSession } from '@/stores/use-session'

export const verifyAccountByEmail = async (email: string) => {
  try {
    const response = await http.post('/auth/verify-email', { email })

    return (
      response.status &&
      response.data?.status === 'success' &&
      response.data?.data?.role === 'user'
    )
  } catch (error) {
    return false
  }
}

export const loggedInUser = async (email: string, password: string) => {
  const authenticate = useSession.getState().authenticate

  try {
    const response = await http.post('/auth/login', { email, password })

    if (response.status === 200 && response.data?.status === 'success') {
      const session = response.data.data as SessionDTO

      if (session.active_role !== 'user') {
        toast.error('Only student accounts can log in to this portal.')
        return false
      }

      await authenticate(session)
      toast.success('Successfully logged in!')
      return true
    }
    return false
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 403) {
      toast.error('Only student accounts can log in to this portal.')
      return false
    }

    toast.error('Failed to log in user, please check your credentials')
    return false
  }
}

let renewPromise: Promise<SessionDTO> | null = null

export const renewSession = async (): Promise<SessionDTO> => {
  if (renewPromise) {
    return renewPromise
  }

  const pending = (async () => {
    const { authenticate, refreshToken } = useSession.getState()
    const token = Cookies.get('refreshToken') || refreshToken

    if (!token) {
      throw new Error('No refresh token available')
    }

    const response = await http.put('/auth/refresh', { token })

    if (response.status === 200 && response.data?.status === 'success') {
      const data = response.data.data as SessionDTO
      await authenticate(data)
      return data
    }

    throw new Error('Failed to renew session')
  })()

  renewPromise = pending

  try {
    return await pending
  } finally {
    renewPromise = null
  }
}

export const verifyOneTimeToken = async (token: string) => {
  try {
    const response = await http.post('/auth/verify-token', { token })
    return response.status === 200 && response.data?.status === 'success'
  } catch (error) {
    toast.error(
      'Failed to verify token, please contact support if the issue persists',
    )
    return false
  }
}
