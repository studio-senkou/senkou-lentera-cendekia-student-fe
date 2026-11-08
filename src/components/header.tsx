import { Link, useNavigate } from '@tanstack/react-router'
import {
  Bell,
  BookOpen,
  ChevronDown,
  GraduationCap,
  LogOut,
  Sparkles,
  User,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { LanternMark } from '@/features/quiz/components/quiz-marks'
import { useSession } from '@/stores/use-session'

interface HeaderProps {
  user?: {
    name?: string | null
    email?: string | null
    avatar_url?: string | null
  } | null
  onLogout?: () => void
}

const NAV_ITEMS = [
  { label: 'For educators', href: '/', icon: GraduationCap },
  { label: 'Library', href: '/', icon: BookOpen },
  { label: 'Plans', href: '/', icon: Sparkles },
] as const

export default function Header({ user, onLogout }: HeaderProps) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    if (onLogout) {
      onLogout()
      return
    }

    await useSession.getState().logout()
  }

  return (
    <header className="sticky top-0 z-[1000] border-b border-border bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-[80rem] items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-md bg-magenta-lightest text-magenta-dark shadow-sm">
            <LanternMark className="size-5" />
          </span>
          <span className="font-display text-sm font-semibold tracking-wide text-foreground">
            LENTERA CENDEKIA
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1.5 px-3 text-foreground hover:text-primary hover:bg-accent data-[state=open]:bg-accent data-[state=open]:text-primary"
                  >
                    <Icon className="size-3.5" />
                    <span>{item.label}</span>
                    <ChevronDown className="size-3 opacity-50 ml-0.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuLabel className="text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate({ to: item.href })}>
                    Lihat Semua {item.label}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="rounded-lg text-foreground hover:text-primary hover:bg-accent p-2"
            aria-label="Notifikasi"
          >
            <Bell className="size-4" />
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 px-2.5 text-foreground hover:text-primary hover:bg-accent data-[state=open]:bg-accent !ring-0 !ring-offset-0 focus-visible:!ring-0 focus-visible:!ring-offset-0 !outline-none"
                >
                  <div className="relative size-6 shrink-0">
                    {user.avatar_url ? (
                      <img
                        src={user.avatar_url}
                        alt="Foto profil"
                        className="size-full rounded-full border border-border"
                      />
                    ) : (
                      <div className="size-full rounded-full border border-border bg-muted flex items-center justify-center">
                        <User className="size-3.5 text-foreground" />
                      </div>
                    )}
                    <span className="absolute -bottom-1 -right-1 size-2.5 rounded-full border border-white bg-magenta" />
                  </div>
                  <span className="hidden sm:inline text-xs font-semibold text-foreground">
                    {user.name || 'Siswa'}
                  </span>
                  <ChevronDown className="size-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel className="text-muted-foreground uppercase tracking-wider">
                  Akun
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profile" className="cursor-pointer">
                    <User className="size-4 mr-2" />
                    Profil Saya
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-clay m-1 bg-red-100!"
                >
                  <LogOut className="size-4 mr-2" />
                  Keluar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              asChild
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex rounded-lg text-xs font-semibold"
            >
              <Link to="/login">Masuk</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
