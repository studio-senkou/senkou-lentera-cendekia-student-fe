import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-foreground transition-all placeholder:text-muted-foreground shadow-xs',
        'hover:border-primary/50',
        'focus:border-primary focus:ring-4 focus:ring-primary/20 focus:outline-none',
        'disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-60',
        'aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20',
        className,
      )}
      {...props}
    />
  )
}

export { Input }
