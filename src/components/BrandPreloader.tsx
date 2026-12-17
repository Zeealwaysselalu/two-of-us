import { useEffect, useRef, useState } from 'react'
import type Lenis from 'lenis'
import {
  BRAND_STROKES,
  PRELOADER_SPEED,
  SVG_NS,
} from '#/lib/brand-strokes'
import {
  clamp01,
  easeInOutQuart,
  easeInOutSine,
  easeOutCubic,
} from '#/lib/helpers'
import { lockPageScroll, unlockPageScroll } from '#/hooks/useLenis'
import { FlowerVine, RootCorner } from '#/components/landing/Ornaments'

type Props = {
  lenisRef: React.RefObject<Lenis | null>
  replayToken: number
  onSkip?: () => void
}

export function BrandPreloader({ lenisRef, replayToken }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const layerRef = useRef<SVGGElement>(null)
  const penRef = useRef<SVGCircleElement>(null)
  const hairlineRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const brandPreloader = rootRef.current
    const brandStrokesLayer = layerRef.current
    const brandHairline = hairlineRef.current
    const brandPenTip = penRef.current
    if (!brandPreloader || !brandStrokesLayer || !brandHairline) return

    const finishImmediately = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      setHidden(true)
      document.documentElement.classList.add('is-ready')
      unlockPageScroll(lenisRef.current)
    }

    const play = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        finishImmediately()
        return
      }

      lockPageScroll(lenisRef.current)
      setHidden(false)
      brandPreloader.style.transform = 'translateY(0%)'
      brandPreloader.style.opacity = '1'
      brandHairline.style.transform = 'scaleX(0)'
      if (brandPenTip) brandPenTip.setAttribute('opacity', '0')

      while (brandStrokesLayer.firstChild) {
        brandStrokesLayer.removeChild(brandStrokesLayer.firstChild)
      }

      const items: Array<{
        path: SVGPathElement
        len: number
        startTimeMs: number
        endTimeMs: number
        durationMs: number
      }> = []
      let cursorMs = 70

      BRAND_STROKES.forEach((spec) => {
        const path = document.createElementNS(SVG_NS, 'path')
        path.setAttribute('d', spec.d)
        path.setAttribute('fill', 'none')
        path.setAttribute('stroke', '#1C1A17')
        path.setAttribute('stroke-width', '2.4')
        path.setAttribute('stroke-linecap', 'round')
        path.setAttribute('stroke-linejoin', 'round')
        brandStrokesLayer.appendChild(path)

        const len = path.getTotalLength()
        path.style.strokeDasharray = String(len)
        path.style.strokeDashoffset = String(len)
        path.setAttribute('opacity', '0')

        const durationMs = Math.max(120, Math.min(420, len * 1.6))
        const startTimeMs = cursorMs
        const endTimeMs = startTimeMs + durationMs
        cursorMs = endTimeMs + spec.pauseAfter
        items.push({ path, len, startTimeMs, endTimeMs, durationMs })
      })

      const writingEndMs = cursorMs
      const hairlineDurationMs = 340
      const holdEndMs = writingEndMs + 420
      const exitDurationMs = 680
      const totalDurationMs = holdEndMs + exitDurationMs
      const startTime = performance.now()
      let unlocked = false

      const tick = (now: number) => {
        const elapsed = (now - startTime) * PRELOADER_SPEED
        let activeItem: (typeof items)[number] | null = null
        let activeEased = 0

        for (const it of items) {
          if (elapsed < it.startTimeMs) {
            it.path.setAttribute('opacity', '0')
            it.path.style.strokeDashoffset = String(it.len)
          } else if (elapsed >= it.endTimeMs) {
            it.path.setAttribute('opacity', '1')
            it.path.style.strokeDashoffset = '0'
          } else {
            const p = clamp01((elapsed - it.startTimeMs) / it.durationMs)
            const eased = easeInOutSine(p)
            it.path.setAttribute('opacity', '1')
            it.path.style.strokeDashoffset = (it.len * (1 - eased)).toFixed(2)
            activeItem = it
            activeEased = eased
          }
        }

        if (brandPenTip) {
          if (activeItem) {
            const pt = activeItem.path.getPointAtLength(
              activeItem.len * activeEased,
            )
            brandPenTip.setAttribute('cx', pt.x.toFixed(2))
            brandPenTip.setAttribute('cy', pt.y.toFixed(2))
            brandPenTip.setAttribute('opacity', '1')
          } else {
            brandPenTip.setAttribute('opacity', '0')
          }
        }

        if (elapsed >= writingEndMs) {
          const hp = clamp01((elapsed - writingEndMs) / hairlineDurationMs)
          brandHairline.style.transform = `scaleX(${easeOutCubic(hp).toFixed(4)})`
        }

        if (elapsed >= holdEndMs) {
          if (!unlocked) {
            unlockPageScroll(lenisRef.current)
            unlocked = true
          }
          const ep = clamp01((elapsed - holdEndMs) / exitDurationMs)
          brandPreloader.style.transform = `translateY(${(-100 * easeInOutQuart(ep)).toFixed(2)}%)`
        }

        if (elapsed < totalDurationMs) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          rafRef.current = null
          setHidden(true)
          document.documentElement.classList.add('is-ready')
          if (!unlocked) unlockPageScroll(lenisRef.current)
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    play()

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
      unlockPageScroll(lenisRef.current)
    }
  }, [lenisRef, replayToken])

  return (
    <div
      id="brand-preloader"
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat Two Of Us"
      className={`preloader-orn${hidden ? ' is-hidden' : ''}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.045]"
        aria-hidden="true"
      >
        <filter id="brand-cotton-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#brand-cotton-grain)" />
      </svg>

      <div
        key={`preloader-corners-${replayToken}`}
        className="pointer-events-none absolute inset-3 sm:inset-6"
        aria-hidden="true"
      >
        <RootCorner className="absolute top-0 left-0 w-24 sm:w-36 text-terracotta/70" />
        <RootCorner className="absolute top-0 right-0 w-24 sm:w-36 text-terracotta/70 scale-x-[-1]" />
        <RootCorner className="absolute bottom-0 left-0 w-24 sm:w-36 text-terracotta/70 scale-y-[-1]" />
        <RootCorner className="absolute bottom-0 right-0 w-24 sm:w-36 text-terracotta/70 scale-x-[-1] scale-y-[-1]" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-2xl">
        <div key={replayToken} className="preloader-orn relative w-full max-w-[520px]">
          <FlowerVine className="hidden sm:block absolute left-0 top-0 w-24 text-terracotta/85 -translate-y-[58%] -translate-x-[28%]" />
          <FlowerVine className="hidden sm:block absolute right-0 bottom-0 w-24 text-terracotta/85 translate-y-[58%] translate-x-[28%] rotate-180" />
          <svg
            id="brand-preloader-svg"
            className="w-full h-auto overflow-visible"
            viewBox="0 0 600 170"
            aria-hidden="true"
          >
            <g id="brand-strokes-layer" ref={layerRef} />
            <circle
              id="brand-pen-tip"
              ref={penRef}
              r="2.4"
              fill="#9C4428"
              opacity="0"
            />
          </svg>
        </div>
        <div
          id="brand-preloader-hairline"
          ref={hairlineRef}
          className="preloader-hairline mt-1"
          aria-hidden="true"
        />
      </div>

      <button
        id="skip-brand-preloader"
        type="button"
        className="fixed bottom-6 right-6 z-20 font-mono text-[11px] uppercase tracking-widest text-warm-stone hover:text-deep-charcoal px-3 py-2 rounded border border-hairline bg-paper-low/80 backdrop-blur-sm"
        onClick={() => {
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current)
            rafRef.current = null
          }
          setHidden(true)
          document.documentElement.classList.add('is-ready')
          unlockPageScroll(lenisRef.current)
        }}
      >
        Lewati
      </button>
    </div>
  )
}
