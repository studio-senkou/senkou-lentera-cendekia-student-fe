import { Link, useNavigate } from '@tanstack/react-router'
import z from 'zod'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { verifyAccountByEmail } from '@/lib/auth'
import { useAppForm } from '@/hooks/use-form'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { env } from '@/env'

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
})

interface GoogleAuthMessage {
  type?: string
  ok?: boolean
  message?: string
}

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false)
  const popupRef = useRef<Window | null>(null)
  const pollRef = useRef<number | null>(null)

  const stopPolling = useCallback(() => {
    if (pollRef.current !== null) {
      window.clearInterval(pollRef.current)
      pollRef.current = null
    }
  }, [])

  const finishGoogleLogin = useCallback(() => {
    stopPolling()
    popupRef.current?.close()
    popupRef.current = null
    window.location.assign('/')
  }, [stopPolling])

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return

      const data: unknown = event.data
      if (typeof data !== 'object' || data === null) return

      const payload = data as GoogleAuthMessage
      if (payload.type !== 'google-auth') return

      if (payload.ok) {
        finishGoogleLogin()
        return
      }

      stopPolling()
      popupRef.current?.close()
      popupRef.current = null
      setIsGoogleLoading(false)
      toast.error(payload.message ?? 'Login Google gagal. Silakan coba lagi.')
    }

    window.addEventListener('message', handleMessage)

    return () => {
      window.removeEventListener('message', handleMessage)
      stopPolling()
    }
  }, [finishGoogleLogin, stopPolling])

  const handleGoogleLogin = () => {
    const apiBase = env.VITE_APP_API_URL.replace(/\/+$/, '')
    const feOrigin = encodeURIComponent(window.location.origin)
    const url = `${apiBase}/api/v1/auth/google?fe_origin=${feOrigin}`

    const width = 520
    const height = 640
    const left = window.screenX + Math.max(0, (window.outerWidth - width) / 2)
    const top = window.screenY + Math.max(0, (window.outerHeight - height) / 2)

    const popup = window.open(
      url,
      'google-login',
      `popup=yes,width=${width},height=${height},left=${left},top=${top}`,
    )

    if (!popup) {
      toast.error('Popup terblokir. Membuka login Google pada tab ini.')
      window.location.assign(url)
      return
    }

    popupRef.current = popup
    setIsGoogleLoading(true)

    stopPolling()
    pollRef.current = window.setInterval(() => {
      if (popup.closed) {
        stopPolling()
        popupRef.current = null
        setIsGoogleLoading(false)
      }
    }, 500)
  }

  const form = useAppForm({
    defaultValues: {
      email: '',
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true)

      const isVerified = await verifyAccountByEmail(value.email)

      if (isVerified) {
        form.reset()
        navigate({
          to: '/verify',
          search: { email: value.email },
          replace: true,
        })
      } else {
        toast.error('Email ini belum terdaftar sebagai siswa.')
      }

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
                  className="rounded-md w-full max-w-[280px] sm:max-w-[350px] md:max-w-[450px] h-auto object-contain"
                />
              </div>
              <span className="sr-only">Lentera Cendekia</span>
            </a>
            <h1 className="text-2xl sm:text-3xl font-medium text-center">
              Lentera Cendekia
            </h1>
            <div className="text-center text-sm sm:text-base px-2">
              Masuk ke portal siswa untuk mengakses materi dan kuis
            </div>
          </div>
          <div className="flex flex-col gap-4 sm:gap-6">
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

            <Link
              to="/forgot-password"
              className="text-sm text-neutral-base hover:underline transition-all duration-300 text-center sm:text-left"
            >
              Lupa Password?
            </Link>

            <Button
              type="submit"
              className="w-full h-11 sm:h-10"
              disabled={isSubmitting}
            >
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Lanjutkan
            </Button>
          </div>
          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              atau
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-1">
            <Button
              variant="outline"
              type="button"
              className="w-full h-11 sm:h-10"
              disabled={isGoogleLoading}
              onClick={handleGoogleLogin}
            >
              {isGoogleLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mr-2 h-4 w-4"
                >
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    fill="currentColor"
                  />
                </svg>
              )}
              <span className="hidden sm:inline">Lanjutkan dengan Google</span>
              <span className="sm:hidden">Google</span>
            </Button>
          </div>
        </div>
      </form>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs sm:text-sm text-balance *:[a]:underline *:[a]:underline-offset-4 px-4">
        Dengan melanjutkan, kamu menyetujui <a href="#">Ketentuan Layanan</a>{' '}
        dan <a href="#">Kebijakan Privasi</a>.
      </div>
    </div>
  )
}
