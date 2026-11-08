import { traits } from 'blobatar'
import {
  happy,
  idle,
  love,
  mad,
  sad,
  scared,
  shy,
  sick,
  sleepy,
  smug,
  surprised,
  thinking,
  unsure,
  wink,
} from 'blobatar/expression'
import { http } from './api'
import type { Expression } from 'blobatar'
import type {
  BlobatarExpression,
  BlobatarProfile,
  BlobatarTraits,
} from '@/types'

export const BLOBATAR_EXPRESSIONS: Array<BlobatarExpression> = [
  'idle',
  'happy',
  'sad',
  'mad',
  'surprised',
  'wink',
  'sleepy',
  'smug',
  'unsure',
  'scared',
  'love',
  'shy',
  'sick',
  'thinking',
]

export const BLOBATAR_EXPRESSION_VALUES: Record<
  BlobatarExpression,
  Expression
> = {
  idle,
  happy,
  sad,
  mad,
  surprised,
  wink,
  sleepy,
  smug,
  unsure,
  scared,
  love,
  shy,
  sick,
  thinking,
}

export interface BlobatarMascotTemplate {
  id: string
  name: string
  seed: string
  expression: BlobatarExpression
  defaultHue: number
}

export const BLOBATAR_MASCOT_TEMPLATES: Array<BlobatarMascotTemplate> = [
  { id: 'kiko', name: 'Kiko', seed: 'mascot-kiko', expression: 'happy', defaultHue: 330 },
  { id: 'lumi', name: 'Lumi', seed: 'mascot-lumi', expression: 'smug', defaultHue: 45 },
  { id: 'bobo', name: 'Bobo', seed: 'mascot-bobo', expression: 'sleepy', defaultHue: 25 },
  { id: 'pipa', name: 'Pipa', seed: 'mascot-pipa', expression: 'wink', defaultHue: 190 },
  { id: 'milo', name: 'Milo', seed: 'mascot-milo', expression: 'love', defaultHue: 280 },
  { id: 'zuzu', name: 'Zuzu', seed: 'mascot-zuzu', expression: 'thinking', defaultHue: 210 },
  { id: 'tora', name: 'Tora', seed: 'mascot-tora', expression: 'idle', defaultHue: 35 },
  { id: 'chiko', name: 'Chiko', seed: 'mascot-chiko', expression: 'surprised', defaultHue: 55 },
  { id: 'coco', name: 'Coco', seed: 'mascot-coco', expression: 'shy', defaultHue: 160 },
  { id: 'nori', name: 'Nori', seed: 'mascot-nori', expression: 'idle', defaultHue: 220 },
  { id: 'dino', name: 'Dino', seed: 'mascot-dino', expression: 'mad', defaultHue: 130 },
  { id: 'ruru', name: 'Ruru', seed: 'mascot-ruru', expression: 'happy', defaultHue: 340 },
  { id: 'momo', name: 'Momo', seed: 'mascot-momo', expression: 'wink', defaultHue: 25 },
  { id: 'bubu', name: 'Bubu', seed: 'mascot-bubu', expression: 'scared', defaultHue: 260 },
  { id: 'gigi', name: 'Gigi', seed: 'mascot-gigi', expression: 'smug', defaultHue: 10 },
  { id: 'kiki', name: 'Kiki', seed: 'mascot-kiki', expression: 'thinking', defaultHue: 175 },
  { id: 'sora', name: 'Sora', seed: 'mascot-sora', expression: 'love', defaultHue: 310 },
  { id: 'taro', name: 'Taro', seed: 'mascot-taro', expression: 'idle', defaultHue: 200 },
  { id: 'fifi', name: 'Fifi', seed: 'mascot-fifi', expression: 'happy', defaultHue: 85 },
  { id: 'yoyo', name: 'Yoyo', seed: 'mascot-yoyo', expression: 'surprised', defaultHue: 295 },
]

export function defaultBlobatarProfile(seed: string): BlobatarProfile {
  const resolvedSeed = seed.trim() || 'student'
  const seedTraits = traits(resolvedSeed, true)

  return {
    seed: resolvedSeed,
    background: 'squircle',
    hue: Math.round(seedTraits.num('hue', 0, 360)),
    tone: seedTraits('tone'),
    expression: 'idle',
    traits: {
      shape: seedTraits('shape'),
      'eye.ratio': seedTraits('eye.ratio'),
      'eye.gap': seedTraits('eye.gap'),
      'eye.scale': seedTraits('eye.scale'),
      'body.ratio': seedTraits('body.ratio'),
    },
  }
}

export function mergeBlobatarProfile(
  profile: Partial<BlobatarProfile> | null | undefined,
  seed: string,
): BlobatarProfile {
  const fallback = defaultBlobatarProfile(seed)

  if (!profile) return fallback

  return {
    seed: profile.seed || fallback.seed,
    background: profile.background ?? fallback.background,
    hue: profile.hue ?? fallback.hue,
    tone: profile.tone ?? fallback.tone,
    expression: profile.expression ?? fallback.expression,
    traits: { ...fallback.traits, ...profile.traits },
  }
}

export function definedTraits(
  overrides: BlobatarTraits | undefined,
): Record<string, number> | undefined {
  if (!overrides) return undefined

  const entries: Array<[string, number]> = []
  for (const [key, value] of Object.entries(overrides)) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      entries.push([key, value])
    }
  }

  return entries.length > 0 ? Object.fromEntries(entries) : undefined
}

export async function getBlobatarProfile(): Promise<BlobatarProfile | null> {
  try {
    const response = await http.get('/users/me/blobatar')
    return response.data?.data?.blobatar ?? null
  } catch {
    return null
  }
}

export async function updateBlobatarProfile(
  profile: BlobatarProfile,
): Promise<BlobatarProfile> {
  const response = await http.put('/users/me/blobatar', profile)
  return response.data.data.blobatar
}
