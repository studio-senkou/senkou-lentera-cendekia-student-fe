import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronLeft, LogOut, Pencil } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import { getDetailUser } from '@/lib/user'
import { getBlobatarProfile } from '@/lib/blobatar'
import { useSession } from '@/stores/use-session'
import { BlobatarCustomizer } from '@/features/blobatar/components/blobatar-customizer'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { ProfileField } from '@/features/profile/components/profile-field'

export const Route = createFileRoute('/_auth/profile/')({
  component: RouteComponent,
})

function RouteComponent() {
  const queryClient = useQueryClient()
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const logout = useSession((state) => state.logout)

  const { data: userDetail, isLoading } = useQuery({
    queryKey: ['users', 'me'],
    queryFn: getDetailUser,
    staleTime: 1000 * 60 * 5,
  })

  const { data: blobatarProfile } = useQuery<BlobatarProfile | null>({
    queryKey: ['users', 'me', 'blobatar'],
    queryFn: getBlobatarProfile,
    staleTime: 1000 * 60 * 5,
  })

  const seed = userDetail?.email || userDetail?.name || 'student'

  function handleSaved(profile: BlobatarProfile) {
    queryClient.setQueryData(['users', 'me', 'blobatar'], profile)
  }

  // ponytail: Luminar profile with white header buttons, full-height white sheet, pencil avatar edit badge
  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-foreground">
      {/* Lavender Top Header */}
      <header className="bg-pastel-lavender text-on-pastel-lavender px-4 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-14">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <Link
            to="/"
            aria-label="Kembali ke beranda"
            className="inline-flex size-11 items-center justify-center rounded-full border border-light-outline-variant/60 bg-white text-foreground shadow-2xs transition-all hover:bg-white/90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </Link>

          <h1 className="font-display text-lg font-bold sm:text-xl text-on-pastel-lavender">
            Profil Siswa
          </h1>

          <button
            type="button"
            onClick={() => void logout()}
            aria-label="Keluar"
            title="Keluar"
            className="inline-flex size-11 items-center justify-center rounded-full border border-light-outline-variant/60 bg-white text-foreground shadow-2xs transition-all hover:bg-white/90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink cursor-pointer"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </header>

      {/* Overlapping White Rounded Sheet stretching to bottom */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 pb-24 sm:px-6">
        <section className="-mt-8 flex flex-1 flex-col rounded-t-[32px] sm:rounded-3xl border border-light-outline-variant bg-white p-6 shadow-xs sm:p-10">
          {isLoading ? (
            <div
              className="flex flex-col items-center gap-4"
              aria-hidden="true"
            >
              <div className="size-28 animate-pulse rounded-full bg-pastel-mint/60" />
              <div className="h-8 w-40 animate-pulse rounded-full bg-light-surface-container" />
              <div className="h-4 w-56 animate-pulse rounded-full bg-light-surface-container" />
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              {/* Avatar with Pencil Edit Trigger */}
              <div className="relative shrink-0">
                <div className="flex size-24 sm:size-28 items-center justify-center rounded-full bg-pastel-mint p-2 ring-4 ring-pastel-mint/40">
                  <BlobatarAvatar
                    profile={blobatarProfile}
                    seed={seed}
                    size={96}
                    className="size-20 sm:size-24"
                    animate="hover"
                    alt={userDetail?.name || 'User'}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setCustomizerOpen(true)}
                  aria-label="Kustomisasi Avatar"
                  title="Kustomisasi Avatar"
                  className="absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full border border-light-outline-variant bg-white text-foreground shadow-xs transition-transform hover:scale-110 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <Pencil className="size-3.5" />
                </button>
              </div>

              <div className="flex-1 min-w-0 flex flex-col items-center sm:items-start gap-1">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                  {userDetail?.name || 'Siswa'}
                </h2>
                {userDetail?.email && (
                  <p className="text-sm font-medium text-light-on-surface-variant">
                    {userDetail.email}
                  </p>
                )}

                <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-pastel-mint px-3 py-1 font-display text-xs font-bold text-on-pastel-mint">
                    Siswa Aktif
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low px-3 py-1 font-display text-xs font-bold text-light-on-surface-variant border border-light-outline-variant">
                    Luminar Student
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="my-8 h-px w-full bg-light-outline-variant" />

          {/* Account info cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <ProfileField label="Role Akun" value="Siswa" />
            <ProfileField label="Status Akun" value="Terverifikasi" />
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
