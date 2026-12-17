import { useEffect } from 'react'

export function useScrollReveal(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const els = document.querySelectorAll('.reveal-el, .orn-draw')
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    )

    els.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add('is-pending')
        observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [enabled])
}
