const STROKE_COLORS = ['#ffffff', '#ff9fd4', '#c9b6f2', '#eceb75'] as const

interface Doodle {
  d: string
  transform: string
  color: string
  width: number
  opacity: number
}

function createRandom(seed: number) {
  let state = seed >>> 0

  return () => {
    state += 0x6d2b79f5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

const random = createRandom(0x5eed2a)

function between(min: number, max: number) {
  return min + random() * (max - min)
}

function point(value: number) {
  return value.toFixed(1)
}

function pickColor() {
  return STROKE_COLORS[Math.floor(random() * STROKE_COLORS.length)]
}

/**
 * Simple line-art icons for a quiz site, in the style of WhatsApp's chat
 * wallpaper. Each icon is a single path drawn around (0, 0) inside roughly a
 * 40x40 box, so it can be placed, rotated and scaled freely.
 */
const DOODLE_ICONS = [
  // question mark
  'M-9 -9C-9 -18 -2 -21 4 -21C11 -21 15 -16 15 -11C15 -4 6 -4 6 4 M6 13v1',
  // star
  'M0 -20L5 -6.9L19 -6.2L8.1 2.6L11.8 16.2L0 8.5L-11.8 16.2L-8.1 2.6L-19 -6.2L-5 -6.9Z',
  // heart
  'M0 16C-22 2 -16 -14 -8 -14C-3 -14 0 -10 0 -7C0 -10 3 -14 8 -14C16 -14 22 2 0 16Z',
  // light bulb
  'M-12 -2a12 12 0 1 1 24 0c0 6-5 8-6 14h-12c-1-6-6-8-6-14z M-5 17h10',
  // check in a circle
  'M-18 0a18 18 0 1 0 36 0a18 18 0 1 0 -36 0 M-8 1l6 6 11-12',
  // pencil
  'M-5 -10h10v22l-5 8-5-8z M-5 -10v-5a5 5 0 0 1 10 0v5 M-5 4h10',
  // trophy
  'M-9 -16h18v8a9 9 0 0 1 -18 0z M-9 -13c-8 0-8 9 0 10 M9 -13c8 0 8 9 0 10 M0 1v9 M-4 10h8 M-6 18h12',
  // book
  'M0 -12c-5-4-12-4-18-2v26c6-2 13-2 18 2c5-4 12-4 18-2v-26c-6-2-13-2-18 2z M0 -12v26',
  // clock
  'M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M0 -8v8l6 4',
  // sparkle
  'M0 -18C2 -6 6 -2 18 0C6 2 2 6 0 18C-2 6 -6 2 -18 0C-6 -2 -2 -6 0 -18z',
  // lightning bolt
  'M4 -20l-14 22h10l-4 18 16-24h-10z',
  // smiley
  'M-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0 M-6 -5v1 M6 -5v1 M-8 5c4 5 12 5 16 0',
  // squiggle
  'M-16 0q4-8 8 0t8 0t8 0t8 0',
  // plus
  'M0 -9v18 M-9 0h18',
]

const GRID_COLUMNS = 9
const GRID_ROWS = 6
const CELL_WIDTH = 1440 / GRID_COLUMNS
const CELL_HEIGHT = 1000 / GRID_ROWS

// A loose, staggered grid (every other row shifted by half a cell) with a bit
// of jitter, like the repeating pattern of a chat wallpaper.
const DOODLES: Array<Doodle> = []

for (let row = 0; row < GRID_ROWS; row += 1) {
  for (let column = 0; column < GRID_COLUMNS; column += 1) {
    const shift = row % 2 === 1 ? 0.5 : 0
    const x = (column + 0.5 + shift) * CELL_WIDTH + between(-22, 22)
    const y = (row + 0.5) * CELL_HEIGHT + between(-22, 22)

    if (x > 1440) continue

    DOODLES.push({
      d: DOODLE_ICONS[(column + row * 5) % DOODLE_ICONS.length],
      transform: `translate(${point(x)} ${point(y)}) rotate(${point(between(-25, 25))}) scale(${point(between(0.95, 1.3))})`,
      color: pickColor(),
      width: between(1.8, 2.4),
      opacity: between(0.06, 0.11),
    })
  }
}

export function HomeBackgroundStrokes() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 size-full"
      viewBox="0 0 1440 1000"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {DOODLES.map((doodle, index) => (
        <path
          key={index}
          d={doodle.d}
          stroke={doodle.color}
          strokeWidth={doodle.width}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={doodle.opacity}
          transform={doodle.transform}
        />
      ))}
    </svg>
  )
}
