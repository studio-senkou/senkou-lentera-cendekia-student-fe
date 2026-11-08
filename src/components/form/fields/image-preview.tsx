import { useEffect, useState } from 'react'

function isImage(file: File) {
  return file.type.startsWith('image/')
}

export function ImagePreview({ file }: { file: File }) {
  const [preview, setPreview] = useState<string>('')

  useEffect(() => {
    if (isImage(file)) {
      const url = URL.createObjectURL(file)
      setPreview(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [file])

  if (!isImage(file) || !preview) return null

  return (
    <div className="mt-3">
      <img
        src={preview}
        alt={file.name}
        className="w-32 h-32 object-cover rounded-lg border border-border"
      />
    </div>
  )
}
