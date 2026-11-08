import { HomeBackgroundStrokes } from '@/features/home/components/home-background-strokes'

export function NightBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      {/* Deep purple gradient fading to black */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#4f1664] via-[#2c0e3f] to-[#07040b]" />

      {/* Doodle strokes */}
      <HomeBackgroundStrokes />

      {/* Ambient lantern glows */}
      <div className="absolute -left-32 top-1/4 size-[30rem] animate-[quiz-glow-pulse_11s_ease-in-out_infinite] rounded-full bg-fuchsia-600/20 blur-[140px]" />
      <div className="absolute -right-28 top-1/4 size-[32rem] animate-[quiz-glow-pulse_13s_ease-in-out_infinite] rounded-full bg-orange-500/15 blur-[150px]" />
      <div className="absolute inset-x-0 bottom-20 h-[45%] bg-[radial-gradient(ellipse_at_bottom,rgba(96,42,168,0.5),transparent_72%)]" />

      {/* Star field */}
      <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:36px_36px]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_1px_1px,#f6c453_1px,transparent_0)] [background-size:96px_96px] [background-position:18px_28px]" />

      {/* Distant hills */}
      <svg
        viewBox="0 0 1600 420"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-16 h-[42%] w-full"
      >
        <path
          d="M0 330 L74 318 L132 338 L205 292 L268 330 L342 276 L421 322 L506 286 L580 330 L668 264 L752 318 L842 280 L928 326 L1016 268 L1104 320 L1192 284 L1280 328 L1372 272 L1452 318 L1534 290 L1600 326 L1600 420 L0 420 Z"
          fill="#150a38"
          opacity="0.85"
        />
        <path
          d="M0 372 L110 360 L196 380 L291 346 L382 378 L482 340 L578 376 L684 342 L790 380 L896 348 L1002 378 L1108 344 L1216 380 L1322 350 L1430 378 L1536 348 L1600 368 L1600 420 L0 420 Z"
          fill="#0b0524"
        />
      </svg>

      {/* Faint tree silhouettes on the edges */}
      <svg
        viewBox="0 0 320 520"
        className="absolute -bottom-4 -left-10 h-[52%] w-auto text-[#0a0420] opacity-80"
        preserveAspectRatio="xMidYMax meet"
      >
        <path
          fill="currentColor"
          d="M152 520V312l-16-24 4-10-32-8-4-12 34 6-12-38 10-6 18 42 6-58 12-2 4 62 22-40 10 6-18 42 38-10 2 12-36 14 2 8-18 18v194Z"
        />
        <path
          fill="currentColor"
          d="M54 520V344l-10-18 4-8-24-8-2-10 26 4-8-30 10-4 12 34 4-44 10-2 2 50 16-32 8 6-12 34 28-8 2 10-26 12v186Z"
        />
      </svg>

      <svg
        viewBox="0 0 320 520"
        className="absolute -bottom-4 -right-10 h-[52%] w-auto rotate-2 text-[#0a0420] opacity-80"
        preserveAspectRatio="xMidYMax meet"
      >
        <path
          fill="currentColor"
          d="M152 520V312l-16-24 4-10-32-8-4-12 34 6-12-38 10-6 18 42 6-58 12-2 4 62 22-40 10 6-18 42 38-10 2 12-36 14 2 8-18 18v194Z"
        />
        <path
          fill="currentColor"
          d="M54 520V344l-10-18 4-8-24-8-2-10 26 4-8-30 10-4 12 34 4-44 10-2 2 50 16-32 8 6-12 34 28-8 2 10-26 12v186Z"
        />
      </svg>
    </div>
  )
}
