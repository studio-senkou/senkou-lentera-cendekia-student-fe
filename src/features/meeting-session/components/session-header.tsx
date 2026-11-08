import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import { LanternMark } from '@/features/quiz/components/quiz-marks'
import { Link } from '@tanstack/react-router'

interface SessionHeaderProps {
  onBack?: () => void
}

export function SessionHeader({ onBack }: SessionHeaderProps) {
  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      window.history.back()
    }
  }

  return (
    <header className="flex items-center justify-between p-4 sm:px-0 py-5">
      <Button
        variant="ghost"
        onClick={handleBack}
        className="rounded-lg text-xs font-semibold text-white hover:bg-white/10 hover:text-white"
      >
        <ChevronLeft className="size-4" />
        Kembali
      </Button>

      <Link to="/" className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-magenta-lightest text-magenta-dark">
          <LanternMark className="size-4" />
        </span>
        <span className="font-display text-xs font-bold tracking-wider text-white">
          LENTERA CENDEKIA
        </span>
      </Link>
    </header>
  )
}
