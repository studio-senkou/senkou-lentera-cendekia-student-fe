import { useQuery } from '@tanstack/react-query'
import { QuizStage } from './quiz-stage'
import type { BlobatarProfile } from '@/types'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { getBlobatarProfile } from '@/lib/blobatar'
import { getDetailUser } from '@/lib/user'

interface QuizLoadingScreenProps {
  label?: string
}

// ponytail: light loading stage matches unauthenticated layout; upgrade to skeleton cards when partial quiz hydration supported
export function QuizLoadingScreen({ label }: QuizLoadingScreenProps) {
  const { data: userDetail, isLoading: userLoading } = useQuery({
    queryKey: ['users', 'me'],
    queryFn: getDetailUser,
    staleTime: 1000 * 60 * 5,
  })

  const { data: blobatarProfile, isLoading: blobatarLoading } =
    useQuery<BlobatarProfile | null>({
      queryKey: ['users', 'me', 'blobatar'],
      queryFn: getBlobatarProfile,
      staleTime: 1000 * 60 * 5,
    })

  const ready = !userLoading && !blobatarLoading
  const seed = userDetail?.email || userDetail?.name || 'quiz-loading'

  return (
    <QuizStage>
      <div
        role="status"
        aria-live="polite"
        aria-label={label ?? 'Memuat kuis'}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center gap-3 px-6"
      >
        <div
          aria-hidden="true"
          className="relative flex size-36 sm:size-44 items-center justify-center rounded-full bg-pastel-mint/40 ring-8 ring-pastel-mint/20"
        >
          {ready ? (
            <BlobatarAvatar
              profile={blobatarProfile}
              seed={seed}
              size={140}
              noBackground
              animate="always"
              className="size-32 sm:size-40 animate-in fade-in duration-300"
            />
          ) : (
            <div className="size-32 sm:size-40 rounded-full bg-pastel-mint/70 animate-pulse" />
          )}
        </div>

        {label ? (
          <p className="relative font-display text-sm font-semibold tracking-wide text-foreground sm:text-base">
            {label}
          </p>
        ) : null}
      </div>
    </QuizStage>
  )
}
