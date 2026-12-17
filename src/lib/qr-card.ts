import { formatIndonesianDate, slugifyCouple } from '#/lib/helpers'

export function downloadQrCardSvg(couple: string, dateIso: string) {
  try {
    const slug = slugifyCouple(couple)
    const safeCouple = String(couple || 'Nadia & Raka')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    const safeDate = formatIndonesianDate(dateIso)
    const svgMarkup = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840">
  <rect width="600" height="840" fill="#F7F4EE"/>
  <rect x="28" y="28" width="544" height="784" fill="#FAF8F4" stroke="#C6BEB0" stroke-width="2"/>
  <rect x="44" y="44" width="512" height="752" fill="none" stroke="#DDD6C9" stroke-width="1"/>
  <text x="300" y="110" text-anchor="middle" font-family="monospace" font-size="14" letter-spacing="4" fill="#9C4428">SCAN QR ALBUM FOTO BERSAMA</text>
  <text x="300" y="176" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#1C1A17">${safeCouple}</text>
  <text x="300" y="214" text-anchor="middle" font-family="monospace" font-size="14" fill="#666059">${safeDate}</text>
  <rect x="170" y="264" width="260" height="260" fill="#FFFFFF" stroke="#DDD6C9" stroke-width="2"/>
  <g transform="translate(190, 284) scale(2.2)" fill="#1C1A17">
    <rect x="4" y="4" width="28" height="28" fill="none" stroke="#1C1A17" stroke-width="6"/>
    <rect x="12" y="12" width="12" height="12"/>
    <rect x="68" y="4" width="28" height="28" fill="none" stroke="#1C1A17" stroke-width="6"/>
    <rect x="76" y="12" width="12" height="12"/>
    <rect x="4" y="68" width="28" height="28" fill="none" stroke="#1C1A17" stroke-width="6"/>
    <rect x="12" y="76" width="12" height="12"/>
    <rect x="40" y="6" width="6" height="6"/><rect x="52" y="6" width="6" height="6"/><rect x="46" y="14" width="6" height="6"/>
    <rect x="40" y="24" width="12" height="6"/><rect x="58" y="24" width="6" height="6"/>
    <rect x="6" y="40" width="6" height="12"/><rect x="18" y="40" width="12" height="6"/><rect x="18" y="52" width="6" height="6"/>
    <rect x="36" y="38" width="8" height="8"/><rect x="48" y="38" width="12" height="6"/><rect x="42" y="50" width="10" height="10"/>
    <rect x="66" y="40" width="6" height="12"/><rect x="78" y="40" width="14" height="6"/><rect x="78" y="52" width="8" height="8"/>
    <rect x="38" y="68" width="12" height="6"/><rect x="56" y="68" width="8" height="8"/><rect x="42" y="80" width="8" height="12"/>
    <rect x="56" y="82" width="10" height="6"/><rect x="72" y="70" width="6" height="14"/><rect x="84" y="74" width="10" height="6"/><rect x="78" y="86" width="14" height="8"/>
  </g>
  <text x="300" y="586" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="600" fill="#1C1A17">Foto Bareng &amp; Bagikan Momenmu</text>
  <text x="300" y="618" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666059">Scan dengan kamera HP untuk mengunggah dan melihat</text>
  <text x="300" y="640" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666059">seluruh foto kebersamaan acara tanpa instal aplikasi.</text>
  <text x="300" y="706" text-anchor="middle" font-family="monospace" font-size="16" fill="#9C4428">twoofus.id/${slug}/album</text>
  <text x="300" y="762" text-anchor="middle" font-family="monospace" font-size="11" fill="#666059">Two Of Us — Undangan Digital &amp; Album QR</text>
</svg>`
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `kartu-qr-album-${slug}.svg`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch (err) {
    console.error('QR card download failed:', err)
  }
}
