import { Link, useRouterState } from '@tanstack/react-router'
import { Home, QrCode, User } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MobileBottomNav() {
  const routerState = useRouterState()
  const pathname = routerState.location.pathname

  const isHome = pathname === '/'
  const isProfile = pathname.startsWith('/profile')

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 sm:hidden [view-transition-name:mobile-bottom-nav]"
    >
      <div className="flex items-center gap-2 bg-light-surface-container/95 backdrop-blur-md shadow-lg rounded-full p-1.5 border border-light-outline-variant/80">
        {/* Home */}
        <Link
          to="/"
          aria-label="Beranda"
          className={cn(
            'inline-flex items-center justify-center size-12 rounded-full transition-all active:scale-95',
            isHome
              ? 'bg-ink text-on-ink shadow-xs'
              : 'bg-white text-light-on-surface hover:bg-light-surface-container',
          )}
        >
          <Home className="size-5" />
        </Link>

        {/* Enter Code / Join shortcut */}
        <a
          href="/#join"
          aria-label="Masukkan Kode Kuis"
          className="inline-flex items-center justify-center size-12 rounded-full bg-pastel-lavender text-on-pastel-lavender hover:opacity-90 transition-all active:scale-95"
        >
          <QrCode className="size-5" />
        </a>

        {/* Profile */}
        <Link
          to="/profile"
          aria-label="Profil Saya"
          className={cn(
            'inline-flex items-center justify-center size-12 rounded-full transition-all active:scale-95',
            isProfile
              ? 'bg-ink text-on-ink shadow-xs'
              : 'bg-white text-light-on-surface hover:bg-light-surface-container',
          )}
        >
          <User className="size-5" />
        </Link>
      </div>
    </nav>
  )
}
