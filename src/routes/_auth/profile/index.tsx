import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { ChevronLeft, LogOut, Sparkles } from 'lucide-react'
import type { BlobatarProfile } from '@/types'
import { getDetailUser } from '@/lib/user'
import { getBlobatarProfile } from '@/lib/blobatar'
import { useSession } from '@/stores/use-session'
import { Button } from '@/components/ui/button'
import { BlobatarCustomizer } from '@/features/blobatar/components/blobatar-customizer'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'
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

  return (
    <div className="relative isolate min-h-screen bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b] pb-24 font-display text-[#3b142a]">
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        aria-hidden="true"
      >
        <HomeBackgroundStrokes />
      </div>

      <header className="relative z-10 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            className="text-white hover:bg-white/10 hover:text-white"
          >
            <Link to="/">
              <ChevronLeft className="size-4" />
              Kembali
            </Link>
          </Button>

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-purple-200">
            Profil Saya
          </span>

          <Button
            variant="ghost"
            onClick={() => void logout()}
            className="text-purple-100 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Keluar</span>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6">
        <section className="rounded-3xl border border-white/15 bg-white p-6 shadow-2xl sm:p-10">
          {isLoading ? (
            <div
              className="flex flex-col items-center gap-4"
              aria-hidden="true"
            >
              <div className="size-28 animate-pulse rounded-full bg-[#f3efda]" />
              <div className="h-8 w-40 animate-pulse rounded-full bg-[#f3efda]" />
              <div className="h-4 w-56 animate-pulse rounded-full bg-[#f3efda]" />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex size-28 items-center justify-center rounded-full bg-[#f3efda] p-2">
                <BlobatarAvatar
                  profile={blobatarProfile}
                  seed={seed}
                  size={96}
                  className="size-24"
                  animate="hover"
                  alt={userDetail?.name || 'User'}
                />
              </div>

              <div>
                <h1 className="font-display text-3xl font-black tracking-tight text-[#3b142a]">
                  {userDetail?.name || 'Siswa'}
                </h1>
                {userDetail?.email && (
                  <p className="mt-1 text-sm font-semibold text-[#592643]">
                    {userDetail.email}
                  </p>
                )}
              </div>

              <span className="rounded-full bg-[#fff0f7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e3028d]">
                Siswa
              </span>

              <Button
                variant="primary"
                onClick={() => setCustomizerOpen(true)}
                className="mt-2 rounded-full px-6"
              >
                <Sparkles className="size-4" />
                Kustomisasi Avatar
              </Button>
            </div>
          )}

          <div className="my-8 h-px w-full bg-[#e8dfb0]" />

          <div className="grid gap-4 sm:grid-cols-2">
            <ProfileField label="Nama" value={userDetail?.name || '-'} />
            <ProfileField label="Email" value={userDetail?.email || '-'} />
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
