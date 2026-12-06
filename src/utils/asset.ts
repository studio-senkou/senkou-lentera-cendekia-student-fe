import { env } from '@/env'

export const getImageUrl = (filepath: string): string => {
  if (!filepath) return ''

  const baseUrl = env.VITE_IMAGE_SRC
  return `${baseUrl}/${filepath}`
}

export const getFileUrl = (filepath: string): string => {
  if (!filepath) return ''
  if (/^https?:\/\//i.test(filepath)) return filepath

  const baseUrl = (env.VITE_APP_API_URL || '').replace(/\/+$/, '')
  const cleanPath = filepath.replace(/^\/+/, '').replace(/^api\/v1\/files\//, '')
  return `${baseUrl}/api/v1/files/${cleanPath}`
}
