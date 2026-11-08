import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_annon')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="auth-legacy">
      <Outlet />
    </div>
  )
}
