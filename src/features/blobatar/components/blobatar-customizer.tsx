import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { toast } from 'sonner'
import { BlobatarAvatar } from './blobatar-avatar'
import { BlobatarColorPicker } from './blobatar-color-picker'
import { BlobatarMascotPicker } from './blobatar-mascot-picker'
import { BlobatarRangeField as RangeField } from './blobatar-range-field'
import type { BlobatarProfile } from '@/types'
import {
  BLOBATAR_MASCOT_TEMPLATES,
  defaultBlobatarProfile,
  mergeBlobatarProfile,
  updateBlobatarProfile,
} from '@/lib/blobatar'
import { Button } from '@/components/ui/button'

interface BlobatarCustomizerProps {
  open: boolean
  seed: string
  profile: BlobatarProfile | null | undefined
  onOpenChange: (open: boolean) => void
  onSaved: (profile: BlobatarProfile) => void
}

export function BlobatarCustomizer({
  open,
  seed,
  profile,
  onOpenChange,
  onSaved,
}: BlobatarCustomizerProps) {
  const [draft, setDraft] = useState<BlobatarProfile>(() =>
    mergeBlobatarProfile(profile, seed),
  )
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (open) setDraft(mergeBlobatarProfile(profile, seed))
  }, [open, profile, seed])

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onOpenChange(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  function setTrait(
    key: keyof NonNullable<BlobatarProfile['traits']>,
    value: number,
  ) {
    setDraft((current) => ({
      ...current,
      traits: { ...current.traits, [key]: value },
    }))
  }

  const currentTemplate = BLOBATAR_MASCOT_TEMPLATES.find(
    (t) => t.seed === draft.seed,
  )

  async function save() {
    setSaving(true)

    try {
      const saved = await updateBlobatarProfile(draft)
      onSaved(saved)
      toast.success('Avatar berhasil diperbarui')
      onOpenChange(false)
    } catch {
      toast.error('Gagal menyimpan avatar')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="blobatar-customizer-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-2 border-border bg-white p-6 sm:p-8 shadow-lg"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2
              id="blobatar-customizer-title"
              className="font-display text-xl sm:text-2xl font-black text-quiz-ink"
            >
              Kustomisasi Maskot Avatar
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-quiz-ink-muted font-medium">
              Pilih maskot favoritmu, lalu sesuaikan bentuk dan warnanya!
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Tutup kustomisasi"
            onClick={() => onOpenChange(false)}
            className="rounded-xl"
          >
            <X className="size-5" />
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-[180px_1fr]">
          {/* Avatar Preview */}
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-magenta-light bg-magenta-lightest/60 p-5 self-start">
            <BlobatarAvatar
              profile={draft}
              seed={seed}
              size={130}
              alt="Preview avatar"
              className="rounded-xl shadow-xs"
            />
            <p className="max-w-full truncate rounded-md bg-white px-2.5 py-1 font-display text-xs font-bold text-magenta-dark border border-magenta-light">
              {currentTemplate?.name ?? 'Kustom'}
            </p>
          </div>

          {/* Simple Customization Controls */}
          <div className="grid gap-5">
            {/* Mascot Template Selector */}
            <div className="grid gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-quiz-ink-muted">
                Pilih Karakter Maskot
              </label>
              <BlobatarMascotPicker
                selectedSeed={draft.seed}
                onSelect={(template) =>
                  setDraft((current) => ({
                    ...current,
                    seed: template.seed,
                    expression: template.expression,
                    hue: template.defaultHue,
                  }))
                }
              />
            </div>

            {/* Shape Control */}
            <div className="grid gap-2">
              <RangeField
                label="Bentuk Karakter (Shape)"
                value={draft.traits?.shape ?? 0.5}
                min={0}
                max={1}
                step={0.01}
                format={(value) => `${Math.round(value * 100)}%`}
                onChange={(value) => setTrait('shape', value)}
              />
            </div>

            {/* Color Control */}
            <BlobatarColorPicker
              hue={draft.hue}
              onChange={(hue) =>
                setDraft((current) => ({ ...current, hue }))
              }
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-magenta-lightest pt-5">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setDraft(defaultBlobatarProfile(seed))}
            disabled={saving}
            className="rounded-xl font-bold"
          >
            Reset
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
            className="rounded-lg font-bold text-quiz-ink"
          >
            Batal
          </Button>
          <Button
            type="button"
            onClick={save}
            disabled={saving}
            className="rounded-xl font-bold px-6"
          >
            {saving ? 'Menyimpan…' : 'Simpan Avatar'}
          </Button>
        </div>
      </div>
    </div>
  )
}
