export function QuizChecking() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center gap-2.5 text-night-muted"
    >
      <span className="flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="size-1.5 rounded-full bg-gold/90 animate-[quiz-dots_1s_ease-in-out_infinite]"
            style={{ animationDelay: `${dot * 140}ms` }}
          />
        ))}
      </span>
      <p className="font-display text-xs font-semibold tracking-wide sm:text-sm">
        Memeriksa jawaban...
      </p>
    </div>
  )
}
