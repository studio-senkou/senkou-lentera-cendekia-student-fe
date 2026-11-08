import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning'
  size?: 'default' | 'sm' | 'lg'
}

function Badge({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}

const variants = {
  default: 'border-border bg-muted text-quiz-ink-muted',
  secondary: 'border-border bg-oat-lightest text-quiz-ink',
  destructive: 'border-clay-light bg-clay-lightest text-clay-dark',
  outline: 'border-border bg-transparent text-quiz-ink',
  success: 'border-quiz-success bg-quiz-success-lightest text-quiz-success-dark',
  warning: 'border-magenta-light bg-magenta-lightest text-magenta-dark',
}

const sizes = {
  default: 'h-8',
  sm: 'h-6 px-2',
  lg: 'h-10 px-3',
}

export { Badge }
export type { BadgeProps }
