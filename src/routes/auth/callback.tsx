import { useEffect, useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { isAxiosError } from 'axios'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import type { SessionDTO } from '@/stores/use-session'
import { http } from '@/lib/api'
import { useSession } from '@/stores/use-session'

export const Route = createFileRoute('/auth/callback')({
  component: GoogleAuthCallback,
})

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: 'You cancelled the Google sign-in request.',
  missing_code:
    'Google login failed: no authorization code received. Please try again.',
  token_exchange:
    'Google login failed while exchanging the code. Please try again.',
  userinfo:
    'Google login failed: could not read your profile. Please try again.',
  no_email: 'Your Google account has no email address.',
  email_unverified: 'Your Google account email is not verified.',
  account_unavailable:
    'An account with this email is not available. Contact support.',
  tenant_not_found: 'Tenant not found. Check the portal address you are using.',
  user_create: 'Failed to prepare a new account. Please try again.',
  session_save: 'Failed to save the session. Please try again.',
}

function googleErrorMessage(code: string): string {
  return (
    ERROR_MESSAGES[code] ?? `Google login failed (${code}). Please try again.`
  )
}

interface GoogleAuthMessage {
  type: 'google-auth'
  ok: boolean
  message?: string
}

function notifyOpener(payload: GoogleAuthMessage): boolean {
  if (!window.opener) {
    return false
  }

  ;(window.opener as Window).postMessage(payload, window.location.origin)
  window.close()
  return true
}

async function invalidateSession(accessToken: string): Promise<void> {
  await http
    .delete('/auth/logout', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    .catch(() => undefined)
}

function GoogleAuthCallback() {
  const startedRef = useRef(false)

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const errorCode = new URLSearchParams(window.location.search).get('error')

    async function finish(): Promise<void> {
      if (errorCode) {
        const message = googleErrorMessage(errorCode)

        if (!notifyOpener({ type: 'google-auth', ok: false, message })) {
          toast.error(message)
          window.location.assign('/login')
        }
        return
      }

      useSession.getState().clearToken()

      try {
        const response = await http.get('/auth/session')
        const session = response.data.data as SessionDTO

        if (session.active_role !== 'user') {
          await invalidateSession(session.access_token)
          useSession.getState().clearToken()

          const message = 'Only student accounts can log in to this portal.'

          if (!notifyOpener({ type: 'google-auth', ok: false, message })) {
            toast.error(message)
            window.location.assign('/login')
          }
          return
        }

        await useSession.getState().authenticate(session)

        if (!notifyOpener({ type: 'google-auth', ok: true })) {
          window.location.assign('/')
        }
      } catch (error) {
        const unauthorized =
          isAxiosError(error) && error.response?.status === 401
        const message = unauthorized
          ? 'Google session is invalid. Please try again.'
          : 'Failed to complete Google login. Please try again.'

        if (!notifyOpener({ type: 'google-auth', ok: false, message })) {
          if (!unauthorized) toast.error(message)
          window.location.assign('/login')
        }
      }
    }

    void finish()
  }, [])

  return (
    <div className="grid min-h-svh place-items-center">
      <div className="flex flex-col items-center gap-3 text-muted-foreground">
        <Loader2 className="size-6 animate-spin" />
        <p className="text-sm">Completing Google login…</p>
      </div>
    </div>
  )
}
