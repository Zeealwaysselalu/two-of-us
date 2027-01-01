import { formatIndonesianDate, slugifyCouple } from '#/lib/helpers'
import { buildQrSvgInner } from '#/lib/qr'

export function getQrCardUrl(couple: string) {
  return `https://twoofus.id/q/${slugifyCouple(couple)}`
}

export function buildQrCardSvg(couple: string, dateIso: string) {
  const slug = slugifyCouple(couple)
  const qr = buildQrSvgInner(getQrCardUrl(couple), '#1C1A17')
  const safeCouple = String(couple || 'Nadia & Raka')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  const safeDate = formatIndonesianDate(dateIso)
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="840" viewBox="0 0 600 840">
  <rect width="600" height="840" fill="#F7F4EE"/>
  <rect x="28" y="28" width="544" height="784" fill="#FAF8F4" stroke="#C6BEB0" stroke-width="2"/>
  <rect x="44" y="44" width="512" height="752" fill="none" stroke="#DDD6C9" stroke-width="1"/>
  <text x="300" y="110" text-anchor="middle" font-family="monospace" font-size="14" letter-spacing="4" fill="#9C4428">SCAN QR ALBUM FOTO BERSAMA</text>
  <text x="300" y="176" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#1C1A17">${safeCouple}</text>
  <text x="300" y="214" text-anchor="middle" font-family="monospace" font-size="14" fill="#666059">${safeDate}</text>
  <rect x="170" y="264" width="260" height="260" fill="#FFFFFF" stroke="#DDD6C9" stroke-width="2"/>
  <svg x="170" y="264" width="260" height="260" viewBox="0 0 ${qr.size} ${qr.size}" shape-rendering="crispEdges">${qr.markup}</svg>
  <text x="300" y="586" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="600" fill="#1C1A17">Foto Bareng &amp; Bagikan Momenmu</text>
  <text x="300" y="618" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666059">Scan dengan kamera HP untuk mengunggah dan melihat</text>
  <text x="300" y="640" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#666059">seluruh foto kebersamaan acara tanpa instal aplikasi.</text>
  <text x="300" y="706" text-anchor="middle" font-family="monospace" font-size="16" fill="#9C4428">twoofus.id/q/${slug}</text>
  <text x="300" y="762" text-anchor="middle" font-family="monospace" font-size="11" fill="#666059">Two Of Us — Undangan Digital &amp; Album QR</text>
</svg>`
}

export function downloadQrCardSvg(couple: string, dateIso: string) {
  try {
    const slug = slugifyCouple(couple)
    const svgMarkup = buildQrCardSvg(couple, dateIso)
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
