import { useSession } from '@/stores/use-session'
import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'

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
  return (
    <div className="relative isolate min-h-screen bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b] font-display auth-francois">
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        <HomeBackgroundStrokes />
      </div>
      <Outlet />
    </div>
  )
}
