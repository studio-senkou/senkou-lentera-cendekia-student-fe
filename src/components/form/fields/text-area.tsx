import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import { Textarea as ShadcnTextarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { ErrorMessages } from './error-messages'

export function TextArea({
  label,
  rows = 3,
  cols,
  required = false,
  disabled = false,
  readOnly = false,
  placeholder,
  maxLength,
  minLength,
  wrap,
  resize = true,
  className,
  ...props
}: {
  label: string
  rows?: number
  cols?: number
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  placeholder?: string
  maxLength?: number
  minLength?: number
  wrap?: 'hard' | 'soft' | 'off'
  resize?: boolean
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
      <ShadcnTextarea
        id={label}
        value={field.state.value}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        rows={rows}
        cols={cols}
        maxLength={maxLength}
        minLength={minLength}
        wrap={wrap}
        className={cn(
          !resize && 'resize-none',
          errors.length > 0 && 'border-clay',
          className,
        )}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        {...props}
      />
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
