import { useQuery } from '@tanstack/react-query'
import {
  CheckCircle2,
  Clock3,
  HelpCircle,
  X,
  XCircle,
} from 'lucide-react'
import { QuizResultsReviewRow as ReviewRow } from './quiz-results-review-row'
import type { BlobatarProfile } from '@/types'
import type { QuizResultsPayload } from '@/lib/quiz'
import { BlobatarAvatar } from '@/features/blobatar/components/blobatar-avatar'
import { getBlobatarProfile } from '@/lib/blobatar'
import { getDetailUser } from '@/lib/user'
import { formatClock } from '@/features/quiz/lib/game'

interface QuizResultsScreenProps {
  results: QuizResultsPayload
  title?: string
  questionImages?: Record<number, string | null | undefined>
  onBack: () => void
}

function durationBetween(start: string, end: string | null): number | null {
  if (!end) return null
  const s = new Date(start).getTime()
  const e = new Date(end).getTime()
  if (Number.isNaN(s) || Number.isNaN(e) || e < s) return null
  return Math.round((e - s) / 1000)
}

export function QuizResultsScreen({
  results,
  title,
  questionImages,
  onBack,
}: QuizResultsScreenProps) {
  const { data: userDetail } = useQuery({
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
  const total = results.total_questions
  const correct = results.correct_count
  const answered = results.answered_count
  const incorrect = Math.max(0, answered - correct)
  const unanswered = Math.max(0, total - answered)
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  const duration = durationBetween(results.started_at, results.submitted_at)
  const scoreDisplay =
    results.score === null
      ? '—'
      : results.scoring_method === 'tka_irt_2pl'
        ? results.score.toFixed(2)
        : Math.round(results.score)

  return (
    <div className="min-h-[100svh] w-full bg-white text-slate-800 font-display pb-16">
      {/* Duolingo-style Top Bar */}
      <header className="sticky top-0 z-30 border-b-2 border-slate-200 bg-white px-4 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Kembali ke beranda"
            className="flex size-9 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="size-6" strokeWidth={2.5} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pt-6 sm:px-6 sm:pt-10">
        {/* Celebratory Mascot + Headline */}
        <section className="text-center">
          <div className="mx-auto inline-flex size-32 sm:size-36 items-center justify-center rounded-full bg-[#D7FFB8]/60 ring-8 ring-[#D7FFB8]/30">
            <BlobatarAvatar
              profile={blobatarProfile}
              seed={seed}
              size={128}
              noBackground
              animate="always"
              className="size-28 sm:size-32"
            />
          </div>

          <h1 className="mt-5 text-3xl font-medium tracking-tight text-slate-800">
            Kuis Selesai!
          </h1>

          <p className="mt-1.5 text-lg font-medium text-neutral-400">
            {title || 'Kuis Pembelajaran'}
          </p>

          {/* Duolingo-style Big Score Card */}
          <div className="mt-6 rounded-2xl border-2 border-[#E5B400] bg-[#FFC800] p-1 shadow-xs">
            <div className="py-1.5 text-sm font-bold uppercase tracking-wider text-white">
              {results.scoring_method === 'tka_irt_2pl'
                ? 'Nilai Skala TKA'
                : 'Skor Akhir'}
            </div>
            <div className="rounded-sm bg-white py-4">
              <span className="font-display text-4xl sm:text-5xl font-black text-[#E5B400] tabular-nums">
                {scoreDisplay}
              </span>
            </div>
          </div>

          {/* Duolingo-style 4-Metric Colored Stat Cards */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl border-2 border-[#46A302] bg-[#58CC02] p-1">
              <div className="py-1 text-sm font-extrabold uppercase tracking-wider text-white">
                Benar
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-sm bg-white py-3 font-display text-xl font-extrabold text-[#58CC02] tabular-nums">
                {correct}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#EA2B2B] bg-[#FF4B4B] p-1">
              <div className="py-1 text-sm font-extrabold uppercase tracking-wider text-white">
                Salah
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-sm bg-white py-3 font-display text-xl font-extrabold text-[#FF4B4B] tabular-nums">
                {incorrect}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-slate-300 bg-slate-400 p-1">
              <div className="py-1 text-sm font-extrabold uppercase tracking-wider text-white">
                Kosong
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-sm bg-white py-3 font-display text-xl font-extrabold text-slate-500 tabular-nums">
                {unanswered}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#1899D6] bg-[#1CB0F6] p-1">
              <div className="py-1 text-sm font-extrabold uppercase tracking-wider text-white">
                Durasi
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-sm bg-white py-3 font-display text-xl font-extrabold text-[#1CB0F6] tabular-nums">
                {duration !== null ? formatClock(duration) : '—'}
              </div>
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-12 w-full sm:max-w-xs cursor-pointer items-center justify-center rounded-2xl border-2 border-[#46A302] border-b-4 bg-[#58CC02] px-8 font-display text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-[#61E002] active:translate-y-[2px] active:border-b-2 select-none"
            >
              Kembali ke Beranda
            </button>
          </div>
        </section>

        {/* Duolingo-style Question Review List */}
        <section className="mt-10 border-t-2 border-slate-100 pt-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-neutral-800">
              Review Jawaban ({results.answers.length} Soal)
            </h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
              Akurasi {percent}%
            </span>
          </div>

          {results.answers.length > 0 ? (
            <ul className="space-y-3">
              {results.answers.map((answer, i) => (
                <ReviewRow
                  key={answer.question_id}
                  answer={answer}
                  number={i + 1}
                  questionImageUrl={questionImages?.[answer.question_id]}
                />
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-6 text-center text-sm font-medium text-slate-500">
              Tidak ada jawaban tersimpan untuk kuis ini.
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
