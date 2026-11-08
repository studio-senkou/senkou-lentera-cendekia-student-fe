import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import { Switch as ShadcnSwitch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { ErrorMessages } from './error-messages'

export function Switch({
  label,
  required = false,
  disabled = false,
  className,
  ...props
}: {
  label: string
  required?: boolean
  disabled?: boolean
  className?: string
  [key: string]: any
}) {
  const field = useFieldContext<boolean>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <div className="flex items-center gap-2">
        <ShadcnSwitch
          id={label}
          disabled={disabled}
          className={className}
          onBlur={field.handleBlur}
          checked={field.state.value}
          onCheckedChange={(checked) => field.handleChange(checked)}
          {...props}
        />
        <Label htmlFor={label}>
          {label}
          {required && <span className="text-clay-dark ml-1">*</span>}
        </Label>
      </div>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
