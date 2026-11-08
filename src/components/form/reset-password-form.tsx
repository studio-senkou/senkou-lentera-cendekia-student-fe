import { useNavigate } from '@tanstack/react-router'
import z from 'zod'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { resetUserPassword } from '@/lib/user'

interface ResetPasswordFormProps extends ComponentProps<'div'> {
  token: string
}

const resetPasswordSchema = z.object({
  password: z
    .string()
    .min(6, 'Password minimal 6 karakter')
    .max(30, 'Password maksimal 30 karakter'),
})

export function ResetPasswordForm({
  token,
  className,
  ...props
}: ResetPasswordFormProps) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const form = useAppForm({
    defaultValues: {
      password: '',
    },
    validators: {
      onSubmit: resetPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)

      const isResetPasswordSuccess = await resetUserPassword(
        token,
        value.password,
      )

      if (!isResetPasswordSuccess) {
        setIsSubmitting(false)
        return
      }

      form.reset()
      setIsSubmitting(false)
      navigate({ to: '/login', replace: true })
    },
  })

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit(e)
        }}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex items-center justify-center rounded-md">
                <img
                  src="learn-ilustration.png"
                  alt="Lentera Cendekia"
                  className="rounded-md w-auto max-w-[450px] h-auto object-contain"
                />
              </div>
              <span className="sr-only">Lentera Cendekia</span>
            </a>
            <h1 className="text-3xl font-medium">Atur Ulang Password</h1>
            <div className="text-center text-md">
              Masukkan password baru untuk akun Lentera Cendekia milikmu
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-3">
              <form.AppField name="password">
                {({ TextField }) => (
                  <TextField
                    label="Password Baru"
                    type="password"
                    autoFocus
                    placeholder="********"
                  />
                )}
              </form.AppField>
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 animate-spin" />}
              Simpan Password & Masuk
            </Button>
          </div>
          <div className="text-muted-foreground text-center text-xs text-balance">
            Dengan menyimpan password, kamu menyetujui{' '}
            <a href="/terms" className="text-primary underline">
              Ketentuan Layanan
            </a>{' '}
            dan{' '}
            <a href="/privacy" className="text-primary underline">
              Kebijakan Privasi
            </a>{' '}
            Lentera Cendekia.
          </div>
        </div>
      </form>
    </div>
  )
}

ResetPasswordForm.displayName = 'ResetPasswordForm'
