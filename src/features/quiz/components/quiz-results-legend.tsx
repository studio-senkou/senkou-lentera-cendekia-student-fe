import { cn } from '@/lib/utils'

interface QuizResultsLegendProps {
  tone: 'success' | 'clay' | 'muted'
  label: string
}

export function QuizResultsLegend({ tone, label }: QuizResultsLegendProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-quiz-ink-muted">
      <span
        className={cn(
          'size-2 rounded-full',
          tone === 'success'
            ? 'bg-quiz-success'
            : tone === 'clay'
              ? 'bg-clay'
              : 'bg-muted-foreground/30',
        )}
      />
      {label}
    </span>
  )
}
