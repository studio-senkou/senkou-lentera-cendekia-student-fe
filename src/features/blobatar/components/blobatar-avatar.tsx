import { Blobatar } from '@blobatar/react'
import type { BlobatarProfile } from '@/types'
import {
  BLOBATAR_EXPRESSION_VALUES,
  definedTraits,
  mergeBlobatarProfile,
} from '@/lib/blobatar'

interface BlobatarAvatarProps {
  profile: BlobatarProfile | null | undefined
  seed: string
  size?: number
  className?: string
  alt?: string
  noBackground?: boolean
  animate?: 'hover' | 'always'
}

export function BlobatarAvatar({
  profile,
  seed,
  size = 56,
  className,
  alt,
  noBackground = false,
  animate,
}: BlobatarAvatarProps) {
  const resolved = mergeBlobatarProfile(profile, seed)
  const background = noBackground
    ? false
    : resolved.background === 'none'
      ? false
      : resolved.background

  if (animate) {
    return (
      <Blobatar
        name={resolved.seed}
        size={size}
        background={background}
        hue={resolved.hue}
        tone={resolved.tone}
        expression={BLOBATAR_EXPRESSION_VALUES[resolved.expression]}
        traits={definedTraits(resolved.traits)}
        animate={animate}
        className={className}
        title={alt}
      />
    )
  }

  return (
    <Blobatar
      name={resolved.seed}
      size={size}
      background={background}
      hue={resolved.hue}
      tone={resolved.tone}
      expression={BLOBATAR_EXPRESSION_VALUES[resolved.expression]}
      traits={definedTraits(resolved.traits)}
      className={className}
      alt={alt}
    />
  )
}
