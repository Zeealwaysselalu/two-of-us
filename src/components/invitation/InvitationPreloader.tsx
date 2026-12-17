import { useEffect, useRef, useState } from 'react'
import { PRELOADER_SPEED } from '#/lib/brand-strokes'
import {
  clamp01,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
} from '#/lib/helpers'

type Props = {
  coupleDisplay: string
  dateLabel: string
  replayToken: number
  onDone: () => void
}

export function InvitationPreloader({
  coupleDisplay,
  dateLabel,
  replayToken,
  onDone,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const strokeRef = useRef<SVGTextElement>(null)
  const fillRef = useRef<SVGTextElement>(null)
  const clipRef = useRef<SVGRectElement>(null)
  const penRef = useRef<SVGCircleElement>(null)
  const hairlineRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLParagraphElement>(null)
  const rafRef = useRef<number | null>(null)
  const onDoneRef = useRef(onDone)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    onDoneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const root = rootRef.current
    const stroke = strokeRef.current
    const fill = fillRef.current
    const clip = clipRef.current
    const hairline = hairlineRef.current
    const pen = penRef.current
    const dateEl = dateRef.current
    if (!root || !stroke || !fill || !clip || !hairline) return

    const finish = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      setHidden(true)
      onDoneRef.current()
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }

    setHidden(false)
    stroke.textContent = coupleDisplay
    fill.textContent = coupleDisplay
    if (dateEl) {
      dateEl.textContent = dateLabel
      dateEl.style.opacity = '0'
    }

    const fontSize =
      coupleDisplay.length > 18 ? 46 : coupleDisplay.length > 14 ? 54 : 64
    stroke.style.fontSize = `${fontSize}px`
    fill.style.fontSize = `${fontSize}px`

    root.style.transform = 'translateY(0%)'
    root.style.opacity = '1'
    clip.setAttribute('width', '0')
    fill.setAttribute('opacity', '0')
    hairline.style.transform = 'scaleX(0)'
    if (pen) pen.setAttribute('opacity', '0')

    let bbox = { x: 80, y: 30, width: 360, height: 70 }
    try {
      const measured = stroke.getBBox()
      if (measured.width > 20) bbox = measured
    } catch {
      /* ignore */
    }

    const startX = Math.max(0, bbox.x - 24)
    const totalW = Math.min(520 - startX, bbox.width + 48)
    clip.setAttribute('x', startX.toFixed(1))

    const writeDurationMs = 1350
    const fillDurationMs = 380
    const holdEndMs = writeDurationMs + 520
    const exitDurationMs = 640
    const totalDurationMs = holdEndMs + exitDurationMs
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = (now - startTime) * PRELOADER_SPEED
      const wp = clamp01(elapsed / writeDurationMs)
      const wEase = easeInOutSine(wp)
      const curW = totalW * wEase
      clip.setAttribute('width', curW.toFixed(2))

      if (pen) {
        if (wp > 0.01 && wp < 0.99) {
          const tipX = startX + curW
          const waveY = bbox.y + bbox.height * 0.56 + Math.sin(wp * Math.PI * 10) * 9
          pen.setAttribute('cx', tipX.toFixed(2))
          pen.setAttribute('cy', waveY.toFixed(2))
          pen.setAttribute('opacity', '1')
        } else {
          pen.setAttribute('opacity', '0')
        }
      }

      if (elapsed >= writeDurationMs * 0.55) {
        const fp = clamp01(
          (elapsed - writeDurationMs * 0.55) /
            (writeDurationMs * 0.45 + fillDurationMs),
        )
        fill.setAttribute('opacity', easeOutCubic(fp).toFixed(3))
      }

      if (elapsed >= writeDurationMs) {
        const hp = clamp01((elapsed - writeDurationMs) / 340)
        hairline.style.transform = `scaleX(${easeOutCubic(hp).toFixed(4)})`
        if (dateEl) dateEl.style.opacity = easeOutCubic(hp).toFixed(3)
      }

      if (elapsed >= holdEndMs) {
        const ep = clamp01((elapsed - holdEndMs) / exitDurationMs)
        root.style.transform = `translateY(${(-100 * easeInOutQuart(ep)).toFixed(2)}%)`
      }

      if (elapsed < totalDurationMs) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        rafRef.current = null
        setHidden(true)
        onDoneRef.current()
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [coupleDisplay, dateLabel, replayToken])

  return (
    <div
      id="invitation-preloader"
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat undangan"
      className={hidden ? 'is-hidden' : undefined}
    >
      <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] inv-accent-soft mb-2">
          THE WEDDING OF
        </p>
        <svg
          id="inv-preloader-svg"
          className="w-full max-w-[440px] h-auto overflow-visible"
          viewBox="0 0 520 130"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="inv-write-clip">
              <rect id="inv-clip-rect" ref={clipRef} x="0" y="0" width="0" height="130" />
            </clipPath>
          </defs>
          <text
            id="inv-preloader-stroke-text"
            ref={strokeRef}
            x="260"
            y="88"
            textAnchor="middle"
            clipPath="url(#inv-write-clip)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 64 }}
          >
            {coupleDisplay}
          </text>
          <text
            id="inv-preloader-fill-text"
            ref={fillRef}
            x="260"
            y="88"
            textAnchor="middle"
            clipPath="url(#inv-write-clip)"
            fill="currentColor"
            opacity="0"
            style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 64 }}
          >
            {coupleDisplay}
          </text>
          <circle
            id="inv-pen-tip"
            ref={penRef}
            r="2.4"
            fill="var(--inv-accent)"
            opacity="0"
          />
        </svg>
        <div
          id="inv-preloader-hairline"
          ref={hairlineRef}
          className="inv-preloader-hairline mt-1"
          aria-hidden="true"
        />
        <p
          id="inv-preloader-date"
          ref={dateRef}
          className="font-mono text-[11px] uppercase tracking-[0.18em] inv-muted mt-3 opacity-0 transition-opacity duration-300"
        >
          {dateLabel}
        </p>
      </div>

      <button
        id="skip-inv-preloader"
        type="button"
        className="fixed bottom-6 right-6 z-20 font-mono text-[11px] uppercase tracking-widest inv-muted hover:opacity-100 px-3 py-2 rounded border inv-border inv-surface"
        onClick={() => {
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current)
            rafRef.current = null
          }
          setHidden(true)
          onDoneRef.current()
        }}
      >
        Lewati
      </button>
    </div>
  )
}
