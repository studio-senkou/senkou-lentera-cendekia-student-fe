import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import type { BlobatarProfile } from '@/types'
import { getDetailUser } from '@/lib/user'
import { getBlobatarProfile } from '@/lib/blobatar'
import { getQuizActivities } from '@/lib/quiz'
import { useSession } from '@/stores/use-session'
import { BlobatarCustomizer } from '@/features/blobatar/components/blobatar-customizer'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { ActivityCard } from '@/features/home/components/activity-card'
import { CoinBag } from '@/features/home/components/coin-bag'
import { HomeJoinQuiz } from '@/features/home/components/home-join-quiz'
import { HomeProfileMenu } from '@/features/home/components/home-profile-menu'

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

  // ponytail: clean light background with sticky/fixed top bar
  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* Top bar fixed top */}
      <header className="sticky top-0 z-30 border-b border-light-outline-variant/80 bg-background/95 backdrop-blur-md px-4 py-3 sm:px-8 sm:py-3.5 transition-all">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <h1 className="font-display text-lg sm:text-xl font-extrabold text-foreground tracking-tight">
            Hi, {userDetail?.name?.split(' ')[0] || 'Siswa'}
          </h1>

          <div className="flex items-center gap-3">
            {userDetail ? (
              <HomeProfileMenu
                user={userDetail}
                profile={blobatarProfile}
                seed={seed}
                onLogout={() => void logout()}
              />
            ) : (
              <div
                className="size-11 animate-pulse rounded-full border border-border bg-muted"
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 sm:pt-10">
        {/* Hero headline & join */}
        <div id="join" className="text-center scroll-mt-24">
          <div className="inline-flex items-center justify-center size-36 sm:size-44 rounded-3xl -mb-4">
            <BlobatarAvatar
              profile={blobatarProfile}
              seed={seed}
              noBackground
              animate="always"
              className="size-40 sm:size-48"
              alt="Brand"
            />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
            Let&#39;s Learn Now!
          </h2>
          <p className="mt-2 text-sm sm:text-base font-medium text-light-on-surface-variant">
            Masukkan kode kuis dari gurumu untuk memulai petualangan belajar
          </p>

          <HomeJoinQuiz />

          {/* Quick category pills from reference */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="rounded-full bg-pastel-mint px-3.5 py-1 text-xs font-bold text-on-pastel-mint">
              Semua Topik
            </span>
            <span className="rounded-full bg-pastel-yellow px-3.5 py-1 text-xs font-bold text-on-pastel-yellow">
              Matematika &amp; Sains
            </span>
            <span className="rounded-full bg-pastel-sky px-3.5 py-1 text-xs font-bold text-on-pastel-sky">
              Bahasa &amp; Literasi
            </span>
            <span className="rounded-full bg-pastel-pink px-3.5 py-1 text-xs font-bold text-on-pastel-pink">
              Kuis Interaktif
            </span>
          </div>
        </div>

        {/* Daily missions card - full width on mobile/PWA, card size on larger screens */}
        <section className="mt-10 sm:mt-12">
          <div className="w-full rounded-2xl border border-light-outline-variant bg-pastel-lavender/50 p-5 sm:p-6 text-on-pastel-lavender shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-on-pastel-lavender">
                <CoinBag className="size-4" />
                Misi Harian
              </div>
              <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-on-pastel-lavender">
                Aktif
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-on-pastel-lavender">
                  Selesaikan Kuis Hari Ini
                </h3>
                <p className="text-xs sm:text-sm font-medium text-on-pastel-lavender/80 mt-0.5">
                  Ikuti kuis dan kumpulkan poin untuk meningkatkan peringkat belajarmu
                </p>
              </div>
              <div className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-xs sm:text-sm font-bold text-on-ink hover:bg-ink/90 transition-all cursor-pointer">
                Mulai Sekarang
                <span className="size-3 text-on-ink rotate-90">›</span>
              </div>
            </div>
          </div>
        </section>

        {/* Assigned activities */}
        <section className="mt-8 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Aktivitas Pembelajaran
            </h3>
            <span className="text-xs font-semibold text-light-on-surface-variant uppercase tracking-wider">
              Terbaru
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:overflow-x-auto gap-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {/* Activity cards */}
            {activitiesPending ? (
              <div className="w-full sm:w-[240px] sm:shrink-0 rounded-2xl border border-border bg-card p-4 animate-pulse">
                <div className="h-3 w-16 rounded-full bg-muted mb-2" />
                <div className="h-36 sm:h-32 w-full rounded-lg bg-muted mb-3" />
                <div className="h-4 w-3/4 rounded-full bg-muted" />
                <div className="mt-3 h-1.5 w-full rounded-full bg-muted" />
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
              <div className="w-full sm:w-[240px] sm:shrink-0 min-h-36 rounded-2xl border border-border bg-card p-5 text-muted-foreground text-sm font-medium flex items-center justify-center text-center">
                Belum ada kuis yang selesai. Masukkan kode di atas untuk mulai!
              </div>
            )}
          </div>
        </section>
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
