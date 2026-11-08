import { format } from 'date-fns'
import { id as localeId } from 'date-fns/locale'
import { Calendar, Clock, Timer, Video } from 'lucide-react'
import type { MeetingSession } from '@/types'
import { Skeleton } from '@/components/ui/skeleton'

interface SessionDetailsProps {
  session?: MeetingSession | null
  isLoading: boolean
}

export function SessionDetails({ session, isLoading }: SessionDetailsProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-white p-6 shadow-xs mt-4 space-y-4">
        <Skeleton className="h-6 w-1/2 rounded-lg" />
        <Skeleton className="h-4 w-3/4 rounded-md" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-10 rounded-lg" />
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-white p-6 sm:p-7 shadow-xs mt-4">
      <div className="inline-flex items-center gap-1.5 rounded-md bg-oat-lightest px-2.5 py-0.5 text-xs font-semibold text-quiz-ink-muted mb-2">
        <Video className="size-3 text-quiz-ink-muted" />
        Sesi Pembelajaran
      </div>

      <h2 className="font-display text-xl sm:text-2xl font-bold text-quiz-ink leading-snug">
        {session?.subject}
      </h2>

      {session?.description && (
        <p className="mt-2 text-sm leading-relaxed text-quiz-ink-muted">
          {session.description}
        </p>
      )}

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-magenta-lightest pt-4">
        <div className="flex items-center gap-2.5 rounded-xl bg-oat-lightest border border-border p-2.5 text-xs font-medium text-quiz-ink-muted">
          <Calendar className="size-4 text-magenta-dark shrink-0" />
          <div>
            <p className="text-[10px] text-quiz-ink-muted uppercase tracking-wider">Tanggal</p>
            <p className="truncate font-semibold text-quiz-ink">
              {session?.session_date
                ? format(new Date(session.session_date), 'dd MMMM yyyy', {
                    locale: localeId,
                  })
                : '-'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl bg-oat-lightest border border-border p-2.5 text-xs font-medium text-quiz-ink-muted">
          <Clock className="size-4 text-magenta-dark shrink-0" />
          <div>
            <p className="text-[10px] text-quiz-ink-muted uppercase tracking-wider">Waktu</p>
            <p className="font-semibold text-quiz-ink">
              {session?.session_time ? `${session.session_time} WIB` : '-'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl bg-oat-lightest border border-border p-2.5 text-xs font-medium text-quiz-ink-muted">
          <Timer className="size-4 text-magenta-dark shrink-0" />
          <div>
            <p className="text-[10px] text-quiz-ink-muted uppercase tracking-wider">Durasi</p>
            <p className="font-semibold text-quiz-ink">
              {session?.duration ? `${session.duration} Menit` : '-'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
