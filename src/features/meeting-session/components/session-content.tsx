import { CheckCircle2, User, FileText } from 'lucide-react'
import type { MeetingSession } from '@/types'
import { Skeleton } from '@/components/ui/skeleton'

interface SessionContentProps {
  session?: MeetingSession | null
  isLoading: boolean
}

export function SessionContent({ session, isLoading }: SessionContentProps) {
  if (isLoading) {
    return (
      <div className="mt-6 space-y-3">
        <Skeleton className="h-5 w-1/4 rounded-md" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="mt-6 space-y-4">
      <h3 className="font-display text-lg font-bold text-quiz-ink">
        Informasi Sesi
      </h3>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-quiz-ink-muted">
            <User className="size-3.5 text-quiz-ink-muted" />
            Mentor
          </div>
          <p className="mt-1.5 font-display text-base font-bold text-quiz-ink">
            {session.mentor.name}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-white p-4 shadow-2xs">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-quiz-ink-muted">
            <CheckCircle2 className="size-3.5 text-quiz-success-dark" />
            Status Sesi
          </div>
          <div className="mt-1.5">
            <span className="inline-block rounded-md bg-quiz-success-lightest border border-quiz-success-light px-2.5 py-0.5 font-display text-xs font-bold text-quiz-success-dark capitalize">
              {session.status}
            </span>
          </div>
        </div>

        {session.note && (
          <div className="sm:col-span-2 rounded-xl border border-border bg-white p-4 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-quiz-ink-muted">
              <FileText className="size-3.5 text-magenta-dark" />
              Catatan Khusus Mentor
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-quiz-ink-muted whitespace-pre-line font-medium">
              {session.note}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
