import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'

interface BlobatarRangeFieldProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step: number
  format: (value: number) => string
}

export function BlobatarRangeField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: BlobatarRangeFieldProps) {
  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between gap-4">
        <Label>{label}</Label>
        <span className="text-xs text-muted-foreground">{format(value)}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => onChange(next)}
      />
    </div>
  )
}
