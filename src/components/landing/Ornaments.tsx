import type { CSSProperties } from 'react'

type Props = {
  className?: string
  style?: CSSProperties
  widthClass?: string
}

const delay = (ms: number): CSSProperties =>
  ({ '--d': `${ms}ms`, '--rv-d': `${ms}ms` }) as CSSProperties

/** Fine-line divider: two rules opening around a small botanical knot. */
export function Flourish({ className = '', style, widthClass = 'w-[220px]' }: Props) {
  return (
    <svg
      viewBox="0 0 220 24"
      fill="none"
      aria-hidden="true"
      className={`block h-6 ${widthClass} max-w-full ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw"
        d="M4 12h72"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M144 12h72"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        style={delay(180)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M84 12c6-7 14-8 22-4-5 6-14 8-22 4Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(90)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M136 12c-6-7-14-8-22-4 5 6 14 8 22 4Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(90)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M110 4.5 114.5 12 110 19.5 105.5 12 110 4.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(40)}
      />
      <circle cx="110" cy="12" r="1.3" fill="currentColor" />
    </svg>
  )
}

/** Corner botanical: quarter arc, doubled hairline, two leaves. */
export function CornerFlourish({ className = '', style }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw"
        d="M4 46C4 22 22 4 46 4"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M10 50C10 27 27 10 50 10"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        style={delay(140)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M20 18c7-5 15-6 22-4-4 7-13 10-22 4Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(220)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M18 34c1-9 5-15 11-18 1 7-3 15-11 18Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(280)}
      />
      <circle cx="4" cy="52" r="1.2" fill="currentColor" />
    </svg>
  )
}

/** Double-line arch that sits inside a portrait photo like a printed frame. */
export function ArchFrame({ className = '', style }: Props) {
  return (
    <svg
      viewBox="0 0 360 460"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw orn-hero"
        d="M4 196V170C4 80 82 4 180 4s176 76 176 166v26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        className="orn-draw orn-hero"
        d="M11 190V172C11 84 86 11 180 11s169 73 169 161v18"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        style={delay(240)}
      />
    </svg>
  )
}

/** Two interlocking rings with a sparkle, for seals and price cards. */
export function Rings({ className = '', style }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw"
        d="M25 24a13.5 13.5 0 1 0 0 27 13.5 13.5 0 0 0 0-27Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M39 24a13.5 13.5 0 1 0 0 27 13.5 13.5 0 0 0 0-27Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(160)}
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M32 4.5 34 9l4.5 2-4.5 2-2 4.5-2-4.5L25.5 11 30 9l2-4.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        style={delay(320)}
      />
    </svg>
  )
}

/** Slim botanical sprig, mirrored left and right of a section header. */
export function Sprig({ className = '', style }: Props) {
  return (
    <svg
      viewBox="0 0 48 96"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw"
        d="M24 92C24 68 26 44 36 14"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {[
        'M24 78c-8-2-13-7-15-14 8 1 13 6 15 14Z',
        'M27 60c8-2 13-7 16-14-9 1-14 6-16 14Z',
        'M25 44c-7-2-11-6-13-12 7 1 11 5 13 12Z',
        'M30 30c6-2 10-6 13-12-7 1-11 5-13 12Z',
        'M35 16c-4-3-6-7-6-12 5 2 7 6 6 12Z',
      ].map((d, i) => (
        <path
          key={d}
          pathLength={1}
          className="orn-draw"
          d={d}
          stroke="currentColor"
          strokeWidth="1.8"
          style={delay(260 + i * 110)}
        />
      ))}
    </svg>
  )
}

/** Root network crawling out of a corner: one trunk along each edge, fine rootlets. */
export function RootCorner({ className = '', style }: Props) {
  const paths: Array<[string, number, number]> = [
    ['M0 10C22 6 40 16 62 10S104 2 128 12S166 20 200 12', 1.8, 0],
    ['M10 0C6 24 16 44 10 66S2 110 12 132S20 170 12 200', 1.6, 120],
    ['M34 12C40 28 30 44 38 60', 1.1, 260],
    ['M38 60C42 68 36 76 42 84', 0.8, 380],
    ['M70 10C76 24 68 36 74 48', 1.1, 300],
    ['M104 8C108 22 100 34 108 46', 1.1, 340],
    ['M108 46C112 52 108 58 114 64', 0.8, 460],
    ['M138 13C144 26 136 38 144 50', 1.1, 380],
    ['M168 16C172 28 166 40 172 50', 1.1, 420],
    ['M10 34C26 36 38 30 52 36', 1, 280],
    ['M52 36C60 38 66 34 72 40', 0.8, 400],
    ['M12 72C28 76 42 70 56 78', 1, 340],
    ['M12 110C26 112 38 106 52 114', 1, 400],
    ['M14 146C30 152 44 146 58 154', 1, 460],
    ['M16 180C30 184 42 180 54 188', 0.8, 520],
  ]
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      {paths.map(([d, w, ms]) => (
        <path
          key={d}
          pathLength={1}
          className="orn-draw"
          d={d}
          stroke="currentColor"
          strokeWidth={w}
          strokeLinecap="round"
          style={delay(ms)}
        />
      ))}
    </svg>
  )
}

/** Single creeping root for the sides of the preloader wordmark. */
export function RootVine({ className = '', style }: Props) {
  const paths: Array<[string, number, number]> = [
    ['M28 136C24 116 34 100 26 82S18 52 28 34S34 16 28 4', 1.6, 0],
    ['M27 118C38 112 46 116 52 108', 1, 220],
    ['M25 96C14 92 8 96 4 88', 1, 280],
    ['M27 70C38 64 44 68 50 60', 1, 340],
    ['M28 44C18 40 12 44 8 36', 0.9, 400],
    ['M28 22C36 18 42 22 46 14', 0.8, 460],
  ]
  return (
    <svg
      viewBox="0 0 56 140"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      {paths.map(([d, w, ms]) => (
        <path
          key={d}
          pathLength={1}
          className="orn-draw"
          d={d}
          stroke="currentColor"
          strokeWidth={w}
          strokeLinecap="round"
          style={delay(ms)}
        />
      ))}
    </svg>
  )
}

/** Creeping flower vine: stem, leaves and small blossoms that draw in like ink. */
export function FlowerVine({ className = '', style }: Props) {
  const petals = (cx: number, cy: number, r: number, ms: number) => {
    const pts = [
      [0, -1.55], [1.47, -0.48], [0.91, 1.25], [-0.91, 1.25], [-1.47, -0.48],
    ]
    return pts.map(([dx, dy], i) => (
      <circle
        key={`${cx}-${cy}-${i}`}
        cx={(cx + dx * r).toFixed(2)}
        cy={(cy + dy * r).toFixed(2)}
        r={r * 0.62}
        pathLength={1}
        className="orn-draw"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="none"
        style={delay(ms + i * 60)}
      />
    ))
  }
  const leaves: Array<[string, number]> = [
    ['M16 6c8-6 18-6 24 0-8 6-18 6-24 0Z', 140],
    ['M62 14c2-9 9-14 17-14-1 8-7 13-17 14Z', 220],
    ['M92 28c-1 9-8 14-16 14 1-8 7-13 16-14Z', 300],
    ['M40 22c-7 3-15 2-20-4 7-2 15 0 20 4Z', 360],
  ]
  return (
    <svg
      viewBox="0 0 140 100"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      style={style}
    >
      <path
        pathLength={1}
        className="orn-draw"
        d="M2 2C22 10 38 2 56 14S84 30 104 24S126 34 138 28"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        pathLength={1}
        className="orn-draw"
        d="M56 14C64 30 58 44 70 56"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        style={delay(180)}
      />
      {leaves.map(([d, ms]) => (
        <path
          key={d}
          pathLength={1}
          className="orn-draw"
          d={d}
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          style={delay(ms)}
        />
      ))}
      {petals(100, 18, 6, 320)}
      {petals(48, 4, 4.5, 420)}
      <circle cx="100" cy="18" r="2.2" fill="currentColor" />
      <circle cx="48" cy="4" r="1.7" fill="currentColor" />
    </svg>
  )
}
