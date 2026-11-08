import { Eye, Flame, Shield, Star } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { QuizPowerUpChip as PowerUpChip } from './quiz-power-up-chip'
import { formatPoints } from '@/features/quiz/lib/game'
import { cn } from '@/lib/utils'

export interface QuizPlayer {
  name: string
  seed: string
  avatar?: BlobatarProfile | null
}

interface QuizPlayerBarProps {
  player: QuizPlayer
  points: number
  streak: number
  dimmed?: boolean
}

export function QuizPlayerBar({
  player,
  points,
  streak,
  dimmed = false,
}: QuizPlayerBarProps) {
  return (
    <footer
      className={cn(
        'relative z-30 mt-auto flex h-[76px] shrink-0 items-center border-t border-white/10 bg-[#07021a]/85 px-3 backdrop-blur-md transition-opacity duration-200 sm:h-[84px] sm:px-5',
        dimmed && 'opacity-40',
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="relative shrink-0">
          <BlobatarAvatar
            profile={player.avatar}
            seed={player.seed}
            size={56}
            alt={`Avatar ${player.name}`}
            className="size-12 rounded-lg border-2 border-white/25 bg-white/10 sm:size-14"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -right-1 flex size-5 items-center justify-center rounded-md border border-night-950/60 bg-gold text-night-950 shadow-md sm:size-6"
          >
            {streak > 0 ? (
              <Flame className="size-3 fill-night-950/80 sm:size-3.5" />
            ) : (
              <Star className="size-3 fill-night-950/80 sm:size-3.5" />
            )}
          </span>
        </div>

        <div className="min-w-0">
          <p className="truncate font-display text-xs font-bold leading-tight text-white sm:max-w-[220px] sm:text-sm">
            {player.name}
          </p>
          <p className="truncate text-[10px] font-medium leading-tight text-white/45 sm:text-xs">
            Siswa
          </p>
        </div>
      </div>

      {/* Quizizz-style power-up slots */}
      <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1.5 sm:flex">
        <PowerUpChip label="Streak Shield" tone="blue">
          <Shield className="size-3.5" fill="currentColor" />
        </PowerUpChip>
        <PowerUpChip label="Streak Booster" tone="orange" active={streak > 0}>
          <Flame className="size-3.5" fill="currentColor" />
        </PowerUpChip>
        <PowerUpChip label="Fokus" tone="violet">
          <Eye className="size-3.5" fill="currentColor" />
        </PowerUpChip>
      </div>

      <div className="ml-auto flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1.5 text-white sm:gap-2 sm:px-3">
        <Star className="size-3.5 fill-gold text-gold sm:size-4" />
        <span className="font-display text-xs font-extrabold tabular-nums sm:text-sm">
          {formatPoints(points)}
        </span>
      </div>
    </footer>
  )
}

