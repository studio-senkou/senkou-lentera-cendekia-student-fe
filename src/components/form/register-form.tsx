import { useNavigate } from '@tanstack/react-router'
import z from 'zod'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { activateUserAccount } from '@/lib/user'

interface RegisterFormProps extends ComponentProps<'div'> {
  token: string
}

const registerSchema = z.object({
  password: z
    .string()
    .min(6, 'Password minimal 6 karakter')
    .max(30, 'Password maksimal 30 karakter'),
})

export function RegisterForm({
  token,
  className,
  ...props
}: RegisterFormProps) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const form = useAppForm({
    defaultValues: {
      password: '',
    },
    validators: {
      onSubmit: registerSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)

      const isActivationSuccess = await activateUserAccount(
        token,
        value.password,
      )

      if (!isActivationSuccess) {
        setIsSubmitting(false)
        return
      }

      form.reset()
      setIsSubmitting(false)
      navigate({ to: '/', replace: true })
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
                  src="logo.png"
                  alt="Lentera Cendekia"
                  className="rounded-md h-auto w-auto max-w-24 max-h-24 object-contain"
                />
              </div>
              <span className="sr-only">Lentera Cendekia</span>
            </a>
            <h1 className="text-xl font-bold">Aktivasi Akun Siswa</h1>
            <div className="text-center text-sm">
              Buat password baru untuk mengaktifkan akun belajarmu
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
              Aktifkan & Masuk
            </Button>
          </div>
          <div className="text-muted-foreground text-center text-xs text-balance">
            Dengan mengklik aktifkan, kamu menyetujui{' '}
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
