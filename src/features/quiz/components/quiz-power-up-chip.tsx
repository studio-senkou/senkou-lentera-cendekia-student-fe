import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface QuizPowerUpChipProps {
  label: string
  tone: 'blue' | 'orange' | 'violet'
  active?: boolean
  children: ReactNode
}

export function QuizPowerUpChip({
  label,
  tone,
  active = false,
  children,
}: QuizPowerUpChipProps) {
  const tones = {
    blue: 'bg-[#2f6fd0] text-sky-100',
    orange: 'bg-[#c96a0b] text-orange-100',
    violet: 'bg-[#6d3bc4] text-violet-100',
  } as const

  return (
    <span
      title={`${label} (belum tersedia)`}
      aria-hidden="true"
      className={cn(
        'flex size-8 items-center justify-center rounded-md border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]',
        tones[tone],
        active && 'ring-2 ring-gold/70',
      )}
    >
      {children}
    </span>
  )
}
