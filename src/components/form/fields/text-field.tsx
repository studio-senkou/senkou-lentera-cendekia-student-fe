import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { ErrorMessages } from './error-messages'

export function TextField({
  label,
  placeholder,
  type = 'text',
  required = false,
  disabled = false,
  readOnly = false,
  autoComplete,
  autoFocus = false,
  maxLength,
  minLength,
  pattern,
  className,
  ...props
}: {
  label: string
  placeholder?: string
  type?: string
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  autoComplete?: string
  autoFocus?: boolean
  maxLength?: number
  minLength?: number
  pattern?: string
  className?: string
  [key: string]: any
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-md font-medium">
        {label}
        {required && <span className="text-clay-dark ml-1">*</span>}
      </Label>
      <Input
        id={label}
        type={type}
        value={field.state.value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        maxLength={maxLength}
        minLength={minLength}
        pattern={pattern}
        className={cn(errors.length > 0 && 'border-clay', className)}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        {...props}
      />
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
