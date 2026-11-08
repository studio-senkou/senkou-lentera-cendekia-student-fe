import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import * as ShadcnSelect from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { ErrorMessages } from './error-messages'

export function Select({
  label,
  values,
  placeholder,
  required = false,
  disabled = false,
  className,
  ...props
}: {
  label: string
  values: Array<{ label: string; value: string }>
  placeholder?: string
  required?: boolean
  disabled?: boolean
  className?: string
  [key: string]: any
}) {
  const field = useFieldContext<string>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  return (
    <div>
      <Label htmlFor={field.name} className="mb-2 text-xl font-bold">
        {label}
        {required && <span className="text-clay-dark ml-1">*</span>}
      </Label>
      <ShadcnSelect.Select
        name={field.name}
        value={field.state.value}
        required={required}
        disabled={disabled}
        onValueChange={(value) => field.handleChange(value)}
        {...props}
      >
        <ShadcnSelect.SelectTrigger className={`w-full ${className || ''}`}>
          <ShadcnSelect.SelectValue placeholder={placeholder} />
        </ShadcnSelect.SelectTrigger>
        <ShadcnSelect.SelectContent>
          <ShadcnSelect.SelectGroup>
            <ShadcnSelect.SelectLabel>{label}</ShadcnSelect.SelectLabel>
            {values.map((value) => (
              <ShadcnSelect.SelectItem key={value.value} value={value.value}>
                {value.label}
              </ShadcnSelect.SelectItem>
            ))}
          </ShadcnSelect.SelectGroup>
        </ShadcnSelect.SelectContent>
      </ShadcnSelect.Select>
      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
