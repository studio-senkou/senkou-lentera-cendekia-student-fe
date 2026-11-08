import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuizAnswerChipProps {
  text: string
  tone: 'correct' | 'wrong'
  small?: boolean
}

export function QuizAnswerChip({
  text,
  tone,
  small = false,
}: QuizAnswerChipProps) {
  const Icon = tone === 'correct' ? Check : X

  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-md align-middle font-display font-bold text-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9)]',
        small ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-sm sm:text-base',
        tone === 'correct' ? 'bg-quiz-success' : 'bg-quiz-clay',
      )}
    >
      <Icon
        className={cn('shrink-0', small ? 'size-3' : 'size-4')}
        strokeWidth={3}
      />
      <span className="break-words text-left">{text}</span>
    </span>
  )
}
