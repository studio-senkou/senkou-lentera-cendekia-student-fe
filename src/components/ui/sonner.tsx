import { AlertTriangle, Check, Info, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Toaster as Sonner, toast } from 'sonner'
import type { LucideIcon } from 'lucide-react'
import type { ToastT, ToasterProps } from 'sonner'
import { cn } from '@/lib/utils'

const DEFAULT_TOAST_DURATION = 5000

const toastIcon = (Icon: LucideIcon, colorClass: string) => (
  <span
    className={cn(
      'flex size-5 shrink-0 items-center justify-center rounded-full text-white mt-2',
      colorClass,
    )}
  >
    <Icon className="size-3" />
  </span>
)

const restartToastTimers = () =>
  toast
    .getToasts()
    .filter((t): t is ToastT => 'title' in t && t.type !== 'loading')
    .forEach((t) =>
      toast(t.title as string, {
        ...t,
        duration: (t.duration ?? DEFAULT_TOAST_DURATION) + 1,
      }),
    )

// prettier-ignore
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme()

  return (
    <div
      onMouseLeave={restartToastTimers}
      onPointerDown={(e) => e.stopPropagation()}
      onFocus={(e) => e.stopPropagation()}
    >
      <Sonner
        theme={theme as ToasterProps['theme']}
        className="toaster group pointer-events-auto"
        closeButton
        duration={DEFAULT_TOAST_DURATION}
        icons={{
          success   : toastIcon(Check, 'bg-quiz-success'),
          error     : toastIcon(X, 'bg-clay'),
          warning   : toastIcon(AlertTriangle, 'bg-primary'),
          info      : toastIcon(Info, 'bg-indigo-base'),
        }}
        toastOptions={{
          classNames: {
            toast         : 'group toast pointer-events-auto shadow-none! !items-start !p-4 group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-sm group-[.toaster]:rounded-xl',
            content       : 'pr-6',
            title         : 'text-sm font-semibold',
            description   : 'text-sm group-[.toast]:text-quiz-ink-muted!',
            actionButton  : 'group-[.toast]:bg-primary group-[.toast]:text-primary-foreground',
            cancelButton  : 'group-[.toast]:bg-oat-lightest group-[.toast]:text-quiz-ink-muted',
            closeButton   : '!absolute !top-3 !right-3 !left-auto !translate-none !size-5 !rounded-md !border-0 !bg-transparent !opacity-100 !text-quiz-ink-muted hover:!text-quiz-ink',
          },
        }}
        style={
          {
            '--normal-bg': 'var(--popover)',
            '--normal-text': 'var(--popover-foreground)',
            '--normal-border': 'var(--border)',
            fontFamily: 'var(--font-sans)',
          } as React.CSSProperties
        }
        {...props}
      />
    </div>
  )
}

export { Toaster }
