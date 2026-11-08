import { createFileRoute, useParams } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import type { MeetingSession } from '@/types'
import { getMeetingSessionById } from '@/lib/meeting-session'
import { SessionHeader } from '@/features/meeting-session/components/session-header'
import { SessionDetails } from '@/features/meeting-session/components/session-details'
import { SessionContent } from '@/features/meeting-session/components/session-content'

export const Route = createFileRoute('/_auth/sessions/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = useParams({
    from: '/_auth/sessions/$id',
  })

  const { data: session, isLoading } = useQuery<MeetingSession | null>({
    queryKey: ['sessions', id],
    queryFn: () => getMeetingSessionById(id),
    staleTime: 1000 * 60 * 5,
  })

  return (
    <div className="min-h-screen pb-16 font-display">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SessionHeader />

        <div className="mt-2">
          <SessionDetails session={session} isLoading={isLoading} />
          <SessionContent session={session} isLoading={isLoading} />
        </div>
      </div>
    </div>
  )
}
