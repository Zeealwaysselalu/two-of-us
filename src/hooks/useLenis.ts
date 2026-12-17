import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

type Options = {
  onScroll?: () => void
  enabled?: boolean
}

export function useLenis({ onScroll, enabled = true }: Options = {}) {
  const lenisRef = useRef<Lenis | null>(null)
  const onScrollRef = useRef(onScroll)
  onScrollRef.current = onScroll

  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const onNativeScroll = () => onScrollRef.current?.()
      window.addEventListener('scroll', onNativeScroll, { passive: true })
      return () => window.removeEventListener('scroll', onNativeScroll)
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis
    lenis.on('scroll', () => onScrollRef.current?.())

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onNativeScroll = () => onScrollRef.current?.()
    window.addEventListener('scroll', onNativeScroll, { passive: true })
    const onResize = () => {
      lenis.resize()
      onScrollRef.current?.()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onNativeScroll)
      window.removeEventListener('resize', onResize)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [enabled])

  return lenisRef
}

export function lockPageScroll(lenis: Lenis | null) {
  document.documentElement.style.overflow = 'hidden'
  document.body.style.overflow = 'hidden'
  lenis?.stop()
}

export function unlockPageScroll(lenis: Lenis | null) {
  document.documentElement.style.overflow = ''
  document.body.style.overflow = ''
  lenis?.start()
}

export function smoothScrollToY(lenis: Lenis | null, targetY: number) {
  if (lenis) {
    lenis.scrollTo(targetY, { duration: 0.9 })
  } else {
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }
}
