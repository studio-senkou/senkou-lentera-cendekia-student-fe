import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  BLOBATAR_EXPRESSIONS,
  BLOBATAR_EXPRESSION_VALUES,
  BLOBATAR_MASCOT_TEMPLATES,
  defaultBlobatarProfile,
  definedTraits,
  getBlobatarProfile,
  mergeBlobatarProfile,
  updateBlobatarProfile,
} from './blobatar'
import type { BlobatarProfile } from '@/types'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  put: vi.fn(),
}))

vi.mock('./api', () => ({
  http: mocks,
}))

const PROFILE: BlobatarProfile = {
  seed: 'custom-seed',
  background: 'circle',
  hue: 24,
  tone: 0.31,
  expression: 'happy',
  traits: {
    shape: 0.8,
    'eye.scale': 0.2,
    'eye.gap': 0.6,
    'body.ratio': 0.4,
  },
}

beforeEach(() => {
  vi.clearAllMocks()
})

describe('defaultBlobatarProfile', () => {
  it('derives a complete, valid profile from a seed', () => {
    const profile = defaultBlobatarProfile('student@example.com')

    expect(profile.seed).toBe('student@example.com')
    expect(profile.background).toBe('squircle')
    expect(profile.expression).toBe('idle')
    expect(profile.hue).toBeGreaterThanOrEqual(0)
    expect(profile.hue).toBeLessThanOrEqual(360)
    expect(profile.tone).toBeGreaterThanOrEqual(0)
    expect(profile.tone).toBeLessThanOrEqual(1)

    for (const value of Object.values(profile.traits ?? {})) {
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThanOrEqual(1)
    }
  })

  it('is deterministic for the same seed', () => {
    expect(defaultBlobatarProfile('same-seed')).toEqual(
      defaultBlobatarProfile('same-seed'),
    )
  })

  it('falls back to a stable seed when the input is blank', () => {
    expect(defaultBlobatarProfile('   ').seed).toBe('student')
  })
})

describe('mergeBlobatarProfile', () => {
  it('returns the default profile when nothing is stored', () => {
    expect(mergeBlobatarProfile(null, 'student@example.com')).toEqual(
      defaultBlobatarProfile('student@example.com'),
    )
  })

  it('keeps stored choices and fills missing traits from the seed', () => {
    const fallback = defaultBlobatarProfile('student@example.com')
    const merged = mergeBlobatarProfile(
      {
        ...fallback,
        seed: 'custom-seed',
        background: 'square',
        expression: 'wink',
        traits: { shape: 0.9 },
      },
      'student@example.com',
    )

    expect(merged.seed).toBe('custom-seed')
    expect(merged.background).toBe('square')
    expect(merged.expression).toBe('wink')
    expect(merged.traits?.shape).toBe(0.9)
    expect(merged.traits?.['eye.scale']).toBe(fallback.traits?.['eye.scale'])
  })
})

describe('definedTraits', () => {
  it('drops missing values', () => {
    expect(definedTraits(undefined)).toBeUndefined()
    expect(definedTraits({ shape: 0.25, 'eye.gap': undefined })).toEqual({
      shape: 0.25,
    })
  })
})

describe('expression values', () => {
  it('maps every stored expression name to an expression value', () => {
    for (const expression of BLOBATAR_EXPRESSIONS) {
      expect(BLOBATAR_EXPRESSION_VALUES[expression]).toBeDefined()
    }
  })
})

describe('blobatar API client', () => {
  it('reads the current student profile', async () => {
    mocks.get.mockResolvedValue({ data: { data: { blobatar: PROFILE } } })

    await expect(getBlobatarProfile()).resolves.toEqual(PROFILE)
    expect(mocks.get).toHaveBeenCalledWith('/users/me/blobatar')
  })

  it('returns null when the profile cannot be read', async () => {
    mocks.get.mockRejectedValue(new Error('request failed'))

    await expect(getBlobatarProfile()).resolves.toBeNull()
  })

  it('saves the profile and returns the stored value', async () => {
    mocks.put.mockResolvedValue({ data: { data: { blobatar: PROFILE } } })

    await expect(updateBlobatarProfile(PROFILE)).resolves.toEqual(PROFILE)
    expect(mocks.put).toHaveBeenCalledWith('/users/me/blobatar', PROFILE)
  })
})

describe('mascot templates', () => {
  it('provides around 20 mascot profile templates with valid properties', () => {
    expect(BLOBATAR_MASCOT_TEMPLATES.length).toBe(20)

    for (const template of BLOBATAR_MASCOT_TEMPLATES) {
      expect(template.id).toBeTruthy()
      expect(template.name).toBeTruthy()
      expect(template.seed).toBeTruthy()
      expect(BLOBATAR_EXPRESSIONS).toContain(template.expression)
      expect(template.defaultHue).toBeGreaterThanOrEqual(0)
      expect(template.defaultHue).toBeLessThanOrEqual(360)
    }
  })
})

