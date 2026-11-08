import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { toast } from 'sonner'
import z from 'zod'
import { useSession } from '@/stores/use-session'

export const Route = createFileRoute('/_uauth')({
  validateSearch: z.object({
    token: z.string().min(1, 'Token is required').optional(),
  }),
  onCatch: (error) => {
    toast.error(`Error: ${error.message}`)
    throw redirect({ to: '/login', replace: true })
  },
  loader: async ({ location }) => {
    const { token } = location.search as {
      token?: string
    }

    if (token) {
      throw redirect({
        to: '/register',
        search: { token },
        replace: true,
      })
    }

    const { accessToken, refreshToken, activeRole, clearToken } =
      useSession.getState()

    if (refreshToken && activeRole === 'user') {
      throw redirect({
        to: '/',
        replace: true,
      })
    }

    if (accessToken || refreshToken || activeRole) {
      clearToken()
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="auth-legacy">
      <Outlet />
    </div>
  )
}
