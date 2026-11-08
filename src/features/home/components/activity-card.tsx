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
    <div className="shrink-0 w-[230px] rounded-xl border border-purple-300/50 bg-white/95 backdrop-blur-sm p-4 text-[#3b142a] shadow-lg">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-[9px] font-bold uppercase tracking-wider text-purple-500">
          Completed
        </span>
        <span className="ml-auto text-[9px] font-bold text-purple-400">
          {questions} Qs
        </span>
      </div>
      <div className="h-28 w-full overflow-hidden rounded-lg bg-[#f3efda] mb-3">
        <img
          src={thumbnail}
          alt=""
          loading="lazy"
          onError={() => setThumbnailFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
      <h3 className="font-display font-bold text-lg leading-snug">{title}</h3>
      <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#e8dfb0]/60 overflow-hidden">
        <div
          className="h-full bg-[#ff319f]"
          style={{ width: `${Math.min(accuracy, 100)}%` }}
        />
      </div>
      <span className="mt-1 text-[10px] font-bold text-[#e3028d]">
        {accuracy}% accuracy
      </span>
    </div>
  )
}
