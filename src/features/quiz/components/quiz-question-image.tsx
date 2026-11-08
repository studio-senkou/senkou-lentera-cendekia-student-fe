import { useState } from 'react'

interface QuizQuestionImageProps {
  src: string
}

export function QuizQuestionImage({ src }: QuizQuestionImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) return null

  return (
    <div className="mt-5 flex justify-center">
      <img
        src={src}
        alt="Gambar soal"
        onError={() => setFailed(true)}
        className="max-h-44 w-auto rounded-lg border border-white/15 bg-white/5 object-contain shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] sm:max-h-56"
      />
    </div>
  )
}
