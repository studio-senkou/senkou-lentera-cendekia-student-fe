import { CalendarX2 } from 'lucide-react'

export const MeetingSessionsEmpty = () => {
  return (
    <div className="rounded-xl border border-dashed border-border bg-white p-8 text-center sm:p-10">
      <div className="mx-auto flex size-12 items-center justify-center rounded-lg bg-oat-lightest text-quiz-ink-muted">
        <CalendarX2 className="size-6" />
      </div>

      <h3 className="mt-3 font-display text-base font-bold text-quiz-ink">
        Belum Ada Sesi Pertemuan
      </h3>
      <p className="mx-auto mt-1 max-w-sm text-xs sm:text-sm text-quiz-ink-muted font-medium leading-relaxed">
        Jadwal sesi mentoring atau kelas belajarmu akan ditampilkan di sini setelah dijadwalkan oleh mentor.
      </p>
    </div>
  )
}
