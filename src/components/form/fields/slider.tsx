import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import { Slider as ShadcnSlider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { ErrorMessages } from './error-messages'

export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  required = false,
  disabled = false,
  className,
  ...props
}: {
  label: string
  min?: number
  max?: number
  step?: number
  required?: boolean
  disabled?: boolean
  className?: string
  [key: string]: any
}) {
  const field = useFieldContext<number>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-md font-medium">
        {label}
        {required && <span className="text-clay-dark ml-1">*</span>}
        <span className="text-sm font-normal text-quiz-ink-muted ml-2">
          ({field.state.value})
        </span>
      </Label>
      <ShadcnSlider
        id={label}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={className}
        onBlur={field.handleBlur}
        value={[field.state.value]}
        onValueChange={(value) => field.handleChange(value[0])}
        {...props}
      />
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
