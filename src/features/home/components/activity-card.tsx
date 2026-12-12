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
    <div className="w-full sm:w-[240px] sm:shrink-0 rounded-2xl bg-neutral-100 border border-neutral-200 pt-4 p-2 text-foreground shadow-xs transition-transform hover:-translate-y-0.5">
      <div className="flex items-center gap-2 mb-2.5">
        <h3 className="text-lg font-medium leading-snug line-clamp-1">{title}</h3>
        <span className="rounded-full bg-pastel-mint px-2 py-0.5 text-xs font-medium tracking-wider text-on-pastel-mint">
          Completed
        </span>
        <span className="ml-auto text-sm font-medium text-light-on-surface-variant">
          {questions} Soal
        </span>
      </div>
      <div className='bg-white p-2 rounded-sm'>
        <div className="h-36 sm:h-32 w-full overflow-hidden rounded-sm mb-3">
          <img
            src={thumbnail}
            alt=""
            loading="lazy"
            onError={() => setThumbnailFailed(true)}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-3 h-4 w-full rounded-full bg-light-surface-container overflow-hidden">
          <div
            className="h-full bg-ink rounded-full"
            style={{ width: `${Math.min(accuracy, 100)}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-sm font-medium text-neutral-800">
          <span>Akurasi</span>
          <span className="font-medium text-foreground">{accuracy}%</span>
        </div>
      </div>
    </div>
  )
}
