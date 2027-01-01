export function clamp01(v: number) {
  return Math.max(0, Math.min(1, v))
}

export function pad2(n: number) {
  return n < 10 ? '0' + n : String(n)
}

export function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}

export function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

export function easeInOutQuart(t: number) {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2
}

export function slugifyCouple(str: string) {
  const cleaned = String(str || '')
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return cleaned || 'nadia-raka'
}

export function formatIndonesianDate(isoStr: string) {
  try {
    const parts = String(isoStr || '2026-11-14')
      .split('-')
      .map(Number)
    if (parts.length !== 3 || parts.some(Number.isNaN)) {
      return 'Sabtu, 14 November 2026'
    }
    const dt = new Date(parts[0], parts[1] - 1, parts[2])
    const days = [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu',
    ]
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ]
    return `${days[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`
  } catch {
    return 'Sabtu, 14 November 2026'
  }
}

export function safeCopyText(text: string): Promise<boolean> {
  return new Promise((resolve) => {
    const fallbackCopy = () => {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(ta)
        resolve(Boolean(ok))
      } catch {
        resolve(false)
      }
    }

    const clipboard = navigator.clipboard as Clipboard | undefined
    if (!clipboard || typeof clipboard.writeText !== 'function') {
      fallbackCopy()
      return
    }
    void clipboard
      .writeText(text)
      .then(() => resolve(true))
      .catch(fallbackCopy)
  })
}

export function buildDemoPath(couple: string, theme: string, guest?: string) {
  const slug = slugifyCouple(couple)
  const params = new URLSearchParams()
  params.set('theme', theme)
  if (guest) params.set('to', guest)
  return `/demo/${slug}?${params.toString()}`
}

export function buildAlbumPath(couple: string) {
  return `/album/${slugifyCouple(couple)}`
}
