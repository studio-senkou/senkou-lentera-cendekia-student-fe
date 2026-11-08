import { useStore } from '@tanstack/react-form'
import { useFieldContext } from '@/contexts/form-context'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { ErrorMessages } from './error-messages'
import { ImagePreview } from './image-preview'

function formatFileSize(bytes: number) {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function FileInput({
  label,
  accept,
  multiple = false,
  required = false,
  disabled = false,
  maxSize,
  className,
  showPreview = false,
  ...props
}: {
  label: string
  accept?: string
  multiple?: boolean
  required?: boolean
  disabled?: boolean
  maxSize?: number // in bytes
  className?: string
  showPreview?: boolean
  [key: string]: any
}) {
  const field = useFieldContext<FileList | File | null>()
  const errors = useStore(field.store, (state) => state.meta.errors)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) {
      field.handleChange(null)
      return
    }

    if (maxSize) {
      const oversizedFiles = Array.from(files).filter(
        (file) => file.size > maxSize,
      )
      if (oversizedFiles.length > 0) {
        const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1)
        alert(`Some files exceed the maximum size of ${maxSizeMB}MB`)
        return
      }
    }

    if (multiple) {
      field.handleChange(files)
    } else {
      field.handleChange(files[0])
    }
  }

  const getFileNames = () => {
    if (!field.state.value) return ''

    if (field.state.value instanceof FileList) {
      return Array.from(field.state.value)
        .map((file) => file.name)
        .join(', ')
    } else if (field.state.value instanceof File) {
      return field.state.value.name
    }
    return ''
  }

  return (
    <div>
      <Label htmlFor={label} className="mb-2 text-md font-medium">
        {label}
        {required && <span className="text-clay-dark ml-1">*</span>}
        {maxSize && (
          <span className="text-xs text-quiz-ink-muted ml-2">
            (Max: {formatFileSize(maxSize)})
          </span>
        )}
      </Label>

      <div className="relative">
        <Input
          id={label}
          type="file"
          accept={accept}
          multiple={multiple}
          required={required}
          disabled={disabled}
          className={cn(
            'h-14 file:mr-4 file:h-8 file:px-4 file:mb-5 file:rounded-sm file:text-sm file:font-medium file:bg-white file:text-neutral-dark file:border file:border-neutral-base file:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] file:cursor-pointer cursor-pointer',
            className,
          )}
          onBlur={field.handleBlur}
          onChange={handleFileChange}
          {...props}
        />

        {field.state.value && (
          <div className="mt-2 text-sm text-gray-600">
            <span className="font-medium">Selected:</span> {getFileNames()}
            {field.state.value instanceof File && (
              <span className="ml-2 text-gray-500">
                ({formatFileSize(field.state.value.size)})
              </span>
            )}
            {field.state.value instanceof FileList &&
              field.state.value.length > 0 && (
                <span className="ml-2 text-gray-500">
                  ({field.state.value.length} file
                  {field.state.value.length > 1 ? 's' : ''})
                </span>
              )}
          </div>
        )}

        {/* Image Preview */}
        {showPreview && field.state.value instanceof File && (
          <ImagePreview file={field.state.value} />
        )}
      </div>

      {field.state.meta.isTouched && <ErrorMessages errors={errors} />}
    </div>
  )
}
