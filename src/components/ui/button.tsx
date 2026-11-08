import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer select-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: 'bg-quiz-ink text-white hover:bg-quiz-ink-muted shadow-xs',
        primary:
          'bg-primary text-primary-foreground hover:bg-primary-hover shadow-xs font-semibold',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-xs',
        outline:
          'border border-border bg-white text-foreground hover:bg-accent hover:border-primary shadow-xs',
        destructive: 'bg-clay text-white hover:bg-quiz-clay-dark shadow-xs',
        success:
          'bg-quiz-success text-white hover:bg-quiz-success-dark shadow-xs',
        ghost: 'text-foreground hover:bg-accent',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-4 py-2 has-[>svg]:px-3.5',
        sm: 'h-9 rounded-md text-xs gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-12 rounded-lg text-base px-6 has-[>svg]:px-4',
        icon: 'size-10 rounded-lg',
      },
      shadow: {
        true: '',
        false: 'shadow-none',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      shadow: true,
    },
  },
)

function Button({
  className,
  variant,
  size,
  shadow = true,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    shadow?: boolean
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? 'default'}
      className={cn(buttonVariants({ variant, shadow, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
