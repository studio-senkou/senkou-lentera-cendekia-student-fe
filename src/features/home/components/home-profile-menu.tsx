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

// ponytail: circle Blobatar profile trigger matches mobile reference shortcut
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
          className="group flex size-11 items-center justify-center rounded-full bg-pastel-mint ring-2 ring-pastel-mint/60 transition-all hover:scale-105 hover:ring-4 focus:outline-none cursor-pointer shadow-xs"
        >
          <BlobatarAvatar
            profile={profile}
            seed={seed}
            noBackground
            size={36}
            className="size-9"
            alt={user.name || 'User'}
          />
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
