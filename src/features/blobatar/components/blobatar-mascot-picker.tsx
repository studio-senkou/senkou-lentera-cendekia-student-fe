import { BlobatarAvatar } from './blobatar-avatar'
import type { BlobatarMascotTemplate } from '@/lib/blobatar'
import { BLOBATAR_MASCOT_TEMPLATES } from '@/lib/blobatar'
import { cn } from '@/lib/utils'

interface BlobatarMascotPickerProps {
  selectedSeed: string
  onSelect: (template: BlobatarMascotTemplate) => void
}

export function BlobatarMascotPicker({
  selectedSeed,
  onSelect,
}: BlobatarMascotPickerProps) {
  return (
    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 max-h-56 overflow-y-auto p-1 rounded-xl border border-border bg-oat-lightest/40">
      {BLOBATAR_MASCOT_TEMPLATES.map((template) => {
        const isSelected = selectedSeed === template.seed
        return (
          <button
            key={template.id}
            type="button"
            onClick={() => onSelect(template)}
            className={cn(
              'group relative flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-all cursor-pointer',
              'hover:bg-white hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              isSelected
                ? 'bg-white ring-2 ring-magenta-base shadow-xs'
                : 'bg-transparent',
            )}
          >
            <BlobatarAvatar
              profile={{
                seed: template.seed,
                background: 'squircle',
                hue: template.defaultHue,
                tone: 0.35,
                expression: template.expression,
              }}
              seed={template.seed}
              size={48}
              className="size-12 shrink-0 transition-transform group-hover:scale-105"
            />
            <span
              className={cn(
                'text-[11px] font-bold leading-none truncate max-w-full',
                isSelected ? 'text-magenta-dark' : 'text-quiz-ink',
              )}
            >
              {template.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}
