import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'

interface BlobatarColorPickerProps {
  hue: number
  onChange: (hue: number) => void
}

const COLOR_PRESETS = [
  { label: 'Merah', hue: 0, hex: '#ef4444' },
  { label: 'Oranye', hue: 30, hex: '#f97316' },
  { label: 'Kuning', hue: 50, hex: '#eab308' },
  { label: 'Hijau', hue: 120, hex: '#22c55e' },
  { label: 'Teal', hue: 170, hex: '#14b8a6' },
  { label: 'Biru', hue: 215, hex: '#3b82f6' },
  { label: 'Indigo', hue: 250, hex: '#6366f1' },
  { label: 'Ungu', hue: 280, hex: '#a855f7' },
  { label: 'Pink', hue: 325, hex: '#ec4899' },
]

export function BlobatarColorPicker({
  hue,
  onChange,
}: BlobatarColorPickerProps) {
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-4">
        <Label className="text-xs font-bold uppercase tracking-wider text-quiz-ink-muted">
          Warna Karakter
        </Label>
        <span className="text-xs font-mono font-bold text-quiz-ink-muted">
          {Math.round(hue)}°
        </span>
      </div>

      {/* Preset Swatches */}
      <div className="flex flex-wrap gap-2">
        {COLOR_PRESETS.map((preset) => {
          const isSelected = Math.abs(hue - preset.hue) <= 15
          return (
            <button
              key={preset.label}
              type="button"
              title={`${preset.label} (${preset.hue}°)`}
              onClick={() => onChange(preset.hue)}
              className={cn(
                'size-7 rounded-full transition-transform cursor-pointer border-2',
                isSelected
                  ? 'border-quiz-ink scale-110 shadow-xs ring-2 ring-primary/40'
                  : 'border-white hover:scale-105 opacity-80 hover:opacity-100',
              )}
              style={{ backgroundColor: preset.hex }}
            />
          )
        })}
      </div>

      {/* Rainbow Slider */}
      <div className="pt-1">
        <Slider
          min={0}
          max={360}
          step={1}
          value={[hue]}
          onValueChange={([val]) => onChange(val)}
          className="cursor-pointer"
        />
      </div>
    </div>
  )
}
