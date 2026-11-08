import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { Calendar, Clock, Timer, Video } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import type { MeetingSession } from '@/types'
import { Button } from '@/components/ui/button'

export type MeetingSessionCardProps = MeetingSession

export const MeetingSessionCard = ({
  id: session_id,
  subject,
  description,
  session_date,
  session_time,
  duration,
}: MeetingSessionCardProps) => {
  const navigate = useNavigate({
    from: '/',
  })

  return (
    <div className="rounded-xl border border-border bg-white p-5 sm:p-6 shadow-xs transition-all hover:border-primary/50">
      <div className="flex flex-col gap-3.5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-oat-lightest px-2.5 py-0.5 text-xs font-semibold text-quiz-ink-muted mb-1.5">
              <Video className="size-3 text-quiz-ink-muted" />
              Sesi Mentoring
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-quiz-ink leading-snug">
              {subject}
            </h2>
          </div>
        </div>

        {description && (
          <p className="text-sm leading-relaxed text-quiz-ink-muted">
            {description}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <div className="flex items-center gap-2 rounded-lg bg-oat-lightest border border-border px-3 py-1.5 text-xs font-medium text-quiz-ink-muted">
            <Calendar className="size-3.5 text-magenta-dark shrink-0" />
            <span className="truncate">
              {format(new Date(session_date), 'dd MMMM yyyy', {
                locale: id,
              })}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-oat-lightest border border-border px-3 py-1.5 text-xs font-medium text-quiz-ink-muted">
            <Clock className="size-3.5 text-magenta-dark shrink-0" />
            <span>{session_time} WIB</span>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-oat-lightest border border-border px-3 py-1.5 text-xs font-medium text-quiz-ink-muted">
            <Timer className="size-3.5 text-magenta-dark shrink-0" />
            <span>{duration} Menit</span>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-magenta-lightest">
          <Button
            onClick={() =>
              navigate({
                to: '/sessions/$id',
                params: { id: session_id.toString() },
              })
            }
            variant="outline"
            className="rounded-lg px-4 text-xs font-semibold"
          >
            Lihat Detail Sesi
          </Button>
        </div>
      </div>
    </div>
  )
}
