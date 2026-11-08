import { cn } from '@/lib/utils'

const SHAPES = ['triangle', 'diamond', 'circle', 'square'] as const

interface AnswerShapeProps {
  index: number
  className?: string
}

export function AnswerShape({ index, className }: AnswerShapeProps) {
  const shape = SHAPES[index % SHAPES.length]

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn('size-6 fill-current', className)}
    >
      {shape === 'triangle' && <path d="M16 3.5 29.5 28H2.5L16 3.5Z" />}
      {shape === 'diamond' && <path d="M16 2 30 16 16 30 2 16 16 2Z" />}
      {shape === 'circle' && <circle cx="16" cy="16" r="13" />}
      {shape === 'square' && <rect x="3" y="3" width="26" height="26" rx="2" />}
    </svg>
  )
}
