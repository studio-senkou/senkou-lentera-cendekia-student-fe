import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, createFileRoute } from '@tanstack/react-router'
import { LogOut, UserRound } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import { getDetailUser } from '@/lib/user'
import { getBlobatarProfile } from '@/lib/blobatar'
import { getQuizActivities } from '@/lib/quiz'
import { useSession } from '@/stores/use-session'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { BlobatarCustomizer } from '@/features/blobatar/components/blobatar-customizer'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'
import { ActivityCard } from '@/features/home/components/activity-card'
import { CoinBag } from '@/features/home/components/coin-bag'
import { HomeJoinQuiz } from '@/features/home/components/home-join-quiz'

export const Route = createFileRoute('/_auth/')({
  component: RouteComponent,
})

function RouteComponent() {
  const queryClient = useQueryClient()
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const logout = useSession((state) => state.logout)

  const { data: userDetail } = useQuery({
    queryKey: ['users', 'me'],
    queryFn: getDetailUser,
    staleTime: 1000 * 60 * 5,
  })

  const { data: blobatarProfile } = useQuery({
    queryKey: ['users', 'me', 'blobatar'],
    queryFn: getBlobatarProfile,
    staleTime: 1000 * 60 * 5,
  })

  const seed = userDetail?.email || userDetail?.name || 'student'

  function handleSaved(profile: BlobatarProfile) {
    queryClient.setQueryData(['users', 'me', 'blobatar'], profile)
  }

  const { data: activities = [], isPending: activitiesPending } = useQuery({
    queryKey: ['quiz', 'activities'],
    queryFn: () => getQuizActivities(8),
    staleTime: 1000 * 60 * 5,
  })

  return (
    <div className="relative isolate min-h-screen bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b] text-[#3b142a] font-display pb-24">
      {/* Subtle radial glow for depth */}
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        <HomeBackgroundStrokes />
      </div>

      {/* Top bar */}
      <header className="relative z-10 px-4 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-7xl flex items-center justify-end">
          {/* Actions */}
          <div className="flex items-center gap-3">
            {userDetail ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Buka menu profil"
                    className="group flex items-center gap-2 rounded-full focus:outline-none border border-purple-500 p-2 pl-4"
                  >
                    <span className="hidden max-w-32 truncate text-sm font-medium text-white sm:inline">
                      {userDetail.name || 'Siswa'}
                    </span>
                    <div className="flex size-11 items-center justify-center rounded-full border border-purple-400/40 bg-purple-600/50 p-1 transition-colors group-hover:bg-purple-600/70 group-data-[state=open]:bg-purple-600/70">
                      <BlobatarAvatar
                        profile={blobatarProfile}
                        seed={seed}
                        noBackground
                        size={36}
                        className="size-9"
                        alt={userDetail.name || 'User'}
                      />
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="px-2 py-1.5">
                    <p className="truncate text-sm font-bold text-foreground">
                      {userDetail.name || 'Siswa'}
                    </p>
                    {userDetail.email && (
                      <p className="truncate text-xs font-medium text-muted-foreground">
                        {userDetail.email}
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
                    onClick={() => void logout()}
                    className="text-clay focus:bg-clay-lightest focus:text-clay-dark"
                  >
                    <LogOut className="mr-2 size-4" />
                    Keluar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div
                className="size-11 animate-pulse rounded-full border border-purple-400/40 bg-purple-600/50"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 sm:pt-16">
        {/* Logo + join-code hero */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center size-40 rounded-3xl shadow-xl -mb-4">
            <BlobatarAvatar
              profile={blobatarProfile}
              seed={seed}
              noBackground
              animate="always"
              className="size-48"
              alt="Brand"
            />
          </div>
          <h1
            className="text-4xl sm:text-6xl font-black text-white tracking-tighter leading-tight"
            style={{ fontFamily: "'Francois One', sans-serif" }}
          >
            Pla
            <span
              style={{ display: 'inline-block', transform: 'rotate(8deg)' }}
            >
              y
            </span>
            ground
          </h1>

          <HomeJoinQuiz />
        </div>

        {/* Assigned activities */}
        <div className="flex items-center justify-between my-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Assigned activities
          </h2>
          <a
            href="#"
            className="text-purple-300 text-xs font-bold uppercase tracking-wider hover:text-white"
          >
            See all ›
          </a>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Quests card */}
          <div className="shrink-0 w-[230px] rounded-2xl bg-gradient-to-br from-amber-900 via-amber-800 to-[#7c2d12] p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase">
                <CoinBag className="size-3" />
                Quests
              </div>
              <span className="text-[10px] font-bold text-white/80">10 Qs</span>
            </div>
            <h3 className="text-2xl font-black tracking-tighter mb-6">
              QUESTS
            </h3>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold text-amber-100 hover:bg-white/30 transition-all cursor-pointer">
              Lets go!
              <span className="size-3 text-amber-200 rotate-90">›</span>
            </div>
          </div>

          {/* Activity cards */}
          {activitiesPending ? (
            <div className="shrink-0 w-[230px] rounded-xl border border-purple-300/50 bg-white/80 p-4 animate-pulse">
              <div className="h-3 w-16 rounded-full bg-purple-200 mb-2" />
              <div className="h-28 w-full rounded-lg bg-purple-100 mb-3" />
              <div className="h-4 w-3/4 rounded-full bg-purple-200" />
              <div className="mt-3 h-1.5 w-full rounded-full bg-purple-100" />
            </div>
          ) : activities.length > 0 ? (
            activities.map((activity) => (
              <ActivityCard
                key={activity.quizId}
                title={activity.title}
                thumbnailUrl={activity.thumbnailUrl}
                questions={activity.totalQuestions}
                accuracy={activity.accuracy}
              />
            ))
          ) : (
            <div className="shrink-0 w-[230px] min-h-44 rounded-xl border border-white/15 bg-white/10 p-5 text-white/70 text-sm font-bold flex items-center justify-center text-center">
              No completed quizzes yet. Join one above to get started!
            </div>
          )}
        </div>
      </main>

      <BlobatarCustomizer
        open={customizerOpen}
        seed={seed}
        profile={blobatarProfile}
        onOpenChange={setCustomizerOpen}
        onSaved={handleSaved}
      />
    </div>
  )
}
