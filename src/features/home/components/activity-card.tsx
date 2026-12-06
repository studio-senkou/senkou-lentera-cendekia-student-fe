import { useState } from 'react'
import defaultQuizThumbnail from '@/assets/images/quiz-default-thumbnail.svg'
import { getFileUrl } from '@/utils/asset'

export interface ActivityCardProps {
  title: string
  thumbnailUrl: string | null
  questions: number
  accuracy: number
}

function resolveQuizThumbnail(thumbnailUrl: string | null) {
  if (!thumbnailUrl) return defaultQuizThumbnail
  if (/^https?:\/\//i.test(thumbnailUrl)) return thumbnailUrl
  return getFileUrl(thumbnailUrl)
}

export function ActivityCard({
  title,
  thumbnailUrl,
  questions,
  accuracy,
}: ActivityCardProps) {
  const [thumbnailFailed, setThumbnailFailed] = useState(false)
  const thumbnail =
    thumbnailFailed || !thumbnailUrl
      ? defaultQuizThumbnail
      : resolveQuizThumbnail(thumbnailUrl)

  return (
    <div className="w-full sm:w-[240px] sm:shrink-0 rounded-2xl border border-light-outline-variant bg-light-surface-container-low p-4 text-foreground shadow-xs transition-transform hover:-translate-y-0.5">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="rounded-full bg-pastel-mint px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-pastel-mint">
          Completed
        </span>
        <span className="ml-auto text-[11px] font-bold text-light-on-surface-variant">
          {questions} Qs
        </span>
      </div>
      <div className="h-36 sm:h-32 w-full overflow-hidden rounded-lg bg-white mb-3 border border-light-outline-variant/60">
        <img
          src={thumbnail}
          alt=""
          loading="lazy"
          onError={() => setThumbnailFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
      <h3 className="font-display font-bold text-base leading-snug line-clamp-1">{title}</h3>
      <div className="mt-3 h-2 w-full rounded-full bg-light-surface-container overflow-hidden">
        <div
          className="h-full bg-ink rounded-full"
          style={{ width: `${Math.min(accuracy, 100)}%` }}
        />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-light-on-surface-variant">
        <span>Akurasi</span>
        <span className="font-bold text-foreground">{accuracy}%</span>
      </div>
    </div>
  )
}
