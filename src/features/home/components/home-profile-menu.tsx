import { Link } from '@tanstack/react-router'
import { LogOut, UserRound } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'

interface HomeProfileMenuProps {
  user: {
    name?: string | null
    email?: string | null
  }
  profile: BlobatarProfile | null | undefined
  seed: string
  onLogout: () => void
}

export function HomeProfileMenu({
  user,
  profile,
  seed,
  onLogout,
}: HomeProfileMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Buka menu profil"
          className="group flex items-center gap-2 rounded-full border border-purple-500 bg-purple-500/30 p-2 pl-6 transition-colors hover:bg-purple-500/25 data-[state=open]:bg-purple-500/25 focus:outline-none hover:cursor-pointer"
        >
          <span className="hidden max-w-32 truncate text-md font-medium text-white sm:inline">
            {user.name || 'Siswa'}
          </span>
          <div className="flex size-11 items-center justify-center rounded-full bg-white/30 p-1 transition-colors group-hover:bg-purple-600/70 group-data-[state=open]:bg-purple-600/70">
            <BlobatarAvatar
              profile={profile}
              seed={seed}
              noBackground
              size={36}
              className="size-9"
              alt={user.name || 'User'}
            />
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-sm!">
        <DropdownMenuLabel className="px-2 py-1.5">
          <p className="truncate text-md font-medium text-foreground">
            {user.name || 'Siswa'}
          </p>
          {user.email && (
            <p className="truncate text-xs font-medium text-muted-foreground">
              {user.email}
            </p>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/profile" className="cursor-pointer">
            <UserRound className="mr-2 size-4" />
            Profil Saya
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onLogout}
          className="text-clay focus:bg-clay-lightest focus:text-clay-dark"
        >
          <LogOut className="mr-2 size-4" />
          Keluar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
