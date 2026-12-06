import { useSession } from '@/stores/use-session'
import { createFileRoute, Outlet, redirect, useRouterState } from '@tanstack/react-router'
import { MobileBottomNav } from '@/components/mobile-bottom-nav'

export const Route = createFileRoute('/_auth')({
  loader: async () => {
    const { refreshToken, activeRole, clearToken } = useSession.getState()

    if (!refreshToken || activeRole !== 'user') {
      clearToken()
      throw redirect({
        to: '/login',
        replace: true,
      })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isQuizGame = pathname.startsWith('/quiz')

  // ponytail: clean light container with floating mobile dock; hide dock inside active quiz
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Outlet />
      {!isQuizGame && <MobileBottomNav />}
    </div>
  )
}
