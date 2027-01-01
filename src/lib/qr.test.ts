import jsQR from 'jsqr'
import { describe, expect, it } from 'vitest'
import { buildQrCardSvg, getQrCardUrl } from './qr-card'
import { slugify } from './studio-dashboard'
import { encodeQr } from './qr'

function decodeMatrix(modules: Array<Array<boolean>>) {
  const scale = 8
  const quietZone = 4
  const side = (modules.length + quietZone * 2) * scale
  const pixels = new Uint8ClampedArray(side * side * 4)

  for (let y = 0; y < side; y++) {
    const row = Math.floor(y / scale) - quietZone
    for (let x = 0; x < side; x++) {
      const col = Math.floor(x / scale) - quietZone
      const dark = modules[row]?.[col] === true
      const index = (y * side + x) * 4
      const shade = dark ? 0 : 255
      pixels[index] = shade
      pixels[index + 1] = shade
      pixels[index + 2] = shade
      pixels[index + 3] = 255
    }
  }

  return jsQR(pixels, side, side, { inversionAttempts: 'dontInvert' })
}

function decodeCardSvg(svg: string) {
  const nested = svg.match(
    /<svg x="170" y="264" width="260" height="260" viewBox="0 0 (\d+) \1" shape-rendering="crispEdges">([\s\S]*?)<\/svg>/,
  )
  if (!nested) throw new Error('QR symbol is missing from the downloaded card.')
  const size = Number(nested[1])
  const path = nested[2].match(/<path fill="#1C1A17" d="([^"]+)"/)?.[1]
  if (!path) throw new Error('QR modules are missing from the downloaded card.')
  const dimension = size - 8
  const modules = Array.from({ length: dimension }, () =>
    Array<boolean>(dimension).fill(false),
  )
  for (const match of path.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) {
    const col = Number(match[1]) - 4
    const row = Number(match[2]) - 4
    modules[row][col] = true
  }
  return decodeMatrix(modules)
}

describe('QR encoder', () => {
  it('creates scannable album-card URLs in byte mode', () => {
    const url = getQrCardUrl('Nadia & Raka')
    expect(url).toBe('https://twoofus.id/q/nadia-raka')

    const cardSvg = buildQrCardSvg('Nadia & Raka', '2026-11-14')
    expect(cardSvg).toContain('twoofus.id/q/nadia-raka')
    const result = decodeCardSvg(cardSvg)
    expect(result?.data).toBe(url)
  })

  it('decodes multi-block and version-information symbols', () => {
    const versionSeven = encodeQr(`https://twoofus.id/q/${'a'.repeat(120)}`)
    for (let i = 0; i < 18; i++) {
      const bit = ((0x07c94 >>> i) & 1) !== 0
      const x = versionSeven.length - 11 + (i % 3)
      const y = Math.floor(i / 3)
      expect(versionSeven[y][x]).toBe(bit)
      expect(versionSeven[x][y]).toBe(bit)
    }
    for (const text of [
      `https://twoofus.id/q/${'v'.repeat(70)}`,
      `https://twoofus.id/q/${'a'.repeat(95)}`,
      `https://twoofus.id/q/${'a'.repeat(120)}`,
      `https://twoofus.id/q/${'b'.repeat(170)}`,
    ]) {
      const modules = encodeQr(text)
      expect(
        decodeMatrix(modules)?.data,
        `payload version ${(modules.length - 17) / 4}`,
      ).toBe(text)
    }
  })

  it('rejects payloads beyond its supported QR version range', () => {
    expect(() => encodeQr('x'.repeat(275))).toThrow(RangeError)
  })

  it('keeps edited slugs short enough for the QR card URL', () => {
    expect(slugify('a'.repeat(120))).toHaveLength(60)
  })
})
