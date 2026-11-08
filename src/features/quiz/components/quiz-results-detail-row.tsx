import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuizResultsDetailRowProps {
  icon: LucideIcon
  label: string
  value: string
  tone?: 'success' | 'clay'
}

export function QuizResultsDetailRow({
  icon: Icon,
  label,
  value,
  tone,
}: QuizResultsDetailRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="flex items-center gap-2 font-medium text-quiz-ink-muted">
        <Icon className="size-4 text-quiz-ink-muted shrink-0" />
        {label}
      </dt>
      <dd
        className={cn(
          'font-semibold text-right',
          tone === 'success'
            ? 'text-quiz-success-dark'
            : tone === 'clay'
              ? 'text-quiz-clay-dark'
              : 'text-quiz-ink',
        )}
      >
        {value}
      </dd>
    </div>
  )
}
