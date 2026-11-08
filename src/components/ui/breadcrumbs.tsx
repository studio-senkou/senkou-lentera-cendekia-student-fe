import { ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

interface BreadcrumbProps {
  items: Array<{ label: string; href?: string }>
  className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('flex flex-wrap items-center gap-1 text-xs', className)}
    >
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1">
              {index > 0 && (
                <ChevronRight className="size-3.5 text-quiz-ink-muted shrink-0" />
              )}
              {isLast ? (
                <span className="text-quiz-ink-muted font-medium">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href ?? '#'}
                  className="text-quiz-ink hover:text-primary hover:underline font-medium transition-colors"
                >
                  {item.label}
                </a>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
