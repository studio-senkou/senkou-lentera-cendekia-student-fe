import { Link, useNavigate } from '@tanstack/react-router'
import z from 'zod'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { loggedInUser } from '@/lib/auth'

interface VerifyFormProps extends ComponentProps<'div'> {
  email: string
}

const verifySchema = z.object({
  password: z
    .string()
    .min(6, 'Password minimal 6 karakter')
    .max(30, 'Password maksimal 30 karakter'),
})

export function VerifyForm({ email, className, ...props }: VerifyFormProps) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const form = useAppForm({
    defaultValues: {
      password: '',
    },
    validators: {
      onSubmit: verifySchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)

      const isValid = await loggedInUser(email, value.password)

      if (!isValid) {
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
                  src="learn-ilustration.png"
                  alt="Lentera Cendekia"
                  className="rounded-md w-auto max-w-[450px] h-auto object-contain"
                />
              </div>
              <span className="sr-only">Lentera Cendekia</span>
            </a>
            <h1 className="text-3xl font-medium">Verifikasi Akun</h1>
            <div className="text-center text-md">
              Masukkan password untuk akun{' '}
              <span className="font-medium">{email}</span>.
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-3">
              <form.AppField name="password">
                {({ TextField }) => (
                  <TextField
                    label="Password"
                    type="password"
                    autoFocus
                    autoComplete="current-password"
                    placeholder="********"
                  />
                )}
              </form.AppField>
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              Masuk Sekarang
            </Button>
          </div>
          <div className="text-muted-foreground text-center text-xs text-balance">
            Bukan email milikmu?{' '}
            <Link to="/login" className="underline hover:text-primary">
              Ganti email di sini
            </Link>
            .
          </div>
        </div>
      </form>
    </div>
  )
}
