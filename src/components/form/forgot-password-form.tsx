import z from 'zod'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useAppForm } from '@/hooks/use-form'
import { verifyAccountByEmail } from '@/lib/auth'
import { requestResetPassword } from '@/lib/user'

const forgotPasswordSchema = z.object({
  email: z.string().email('Format email tidak valid'),
})

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  const form = useAppForm({
    defaultValues: {
      email: '',
    },
    validators: {
      onSubmit: forgotPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)

      const isVerified = await verifyAccountByEmail(value.email)

      if (!isVerified) {
        toast.error('Email ini tidak terdaftar sebagai siswa.')
        setIsSubmitting(false)
        return
      }

      const isResetLinkSent = await requestResetPassword(value.email)

      if (!isResetLinkSent) {
        toast.error('Gagal mengirim tautan reset password.')
      } else {
        toast.success('Tautan reset password berhasil dikirim ke email.')
      }

      form.reset()
      setIsSubmitting(false)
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
            <h1 className="text-3xl font-medium">Lupa Password?</h1>
            <div className="text-center text-md">
              Masukkan email akunmu. Kami akan mengirimkan tautan untuk mengatur
              ulang password.
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="grid gap-3">
              <form.AppField name="email">
                {({ TextField }) => (
                  <TextField
                    label="Email Siswa"
                    type="email"
                    autoFocus
                    autoComplete="email"
                    placeholder="nama@sekolah.sch.id"
                  />
                )}
              </form.AppField>
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 animate-spin" />}
              Kirim Tautan Reset
            </Button>
          </div>

          <div className="text-center">
            <Link
              to="/login"
              className="text-sm text-neutral-base hover:underline transition-all duration-300"
            >
              Kembali ke Halaman Login
            </Link>
          </div>
        </div>
      </form>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        Dengan melanjutkan, kamu menyetujui <a href="#">Ketentuan Layanan</a>{' '}
        dan <a href="#">Kebijakan Privasi</a>.
      </div>
    </div>
  )
}
