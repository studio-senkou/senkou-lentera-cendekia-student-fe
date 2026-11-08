import * as React from 'react'

import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex field-sizing-content min-h-20 w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm font-medium text-foreground transition-all placeholder:text-muted-foreground shadow-xs outline-none',
        'hover:border-primary/50',
        'focus:border-primary focus:ring-4 focus:ring-primary/20',
        'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60',
        'aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
