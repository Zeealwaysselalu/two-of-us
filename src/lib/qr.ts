type BlockGroup = {
  count: number
  dataCodewords: number
}

type VersionInfo = {
  eccCodewords: number
  groups: Array<BlockGroup>
  alignmentCenters: Array<number>
}

const VERSIONS: Array<VersionInfo> = [
  {
    eccCodewords: 7,
    groups: [{ count: 1, dataCodewords: 19 }],
    alignmentCenters: [],
  },
  {
    eccCodewords: 10,
    groups: [{ count: 1, dataCodewords: 34 }],
    alignmentCenters: [6, 18],
  },
  {
    eccCodewords: 15,
    groups: [{ count: 1, dataCodewords: 55 }],
    alignmentCenters: [6, 22],
  },
  {
    eccCodewords: 20,
    groups: [{ count: 1, dataCodewords: 80 }],
    alignmentCenters: [6, 26],
  },
  {
    eccCodewords: 26,
    groups: [{ count: 1, dataCodewords: 108 }],
    alignmentCenters: [6, 30],
  },
  {
    eccCodewords: 18,
    groups: [{ count: 2, dataCodewords: 68 }],
    alignmentCenters: [6, 34],
  },
  {
    eccCodewords: 20,
    groups: [{ count: 2, dataCodewords: 78 }],
    alignmentCenters: [6, 22, 38],
  },
  {
    eccCodewords: 24,
    groups: [{ count: 2, dataCodewords: 97 }],
    alignmentCenters: [6, 24, 42],
  },
  {
    eccCodewords: 30,
    groups: [{ count: 2, dataCodewords: 116 }],
    alignmentCenters: [6, 26, 46],
  },
  {
    eccCodewords: 18,
    groups: [
      { count: 2, dataCodewords: 68 },
      { count: 2, dataCodewords: 69 },
    ],
    alignmentCenters: [6, 28, 50],
  },
]

function appendBits(bits: Array<number>, value: number, length: number) {
  for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1)
}

function makeDataCodewords(
  bytes: Uint8Array,
  version: number,
  capacity: number,
) {
  const bits: Array<number> = []
  appendBits(bits, 0b0100, 4)
  appendBits(bits, bytes.length, version < 10 ? 8 : 16)
  for (const byte of bytes) appendBits(bits, byte, 8)

  const capacityBits = capacity * 8
  for (
    let i = 0, count = Math.min(4, capacityBits - bits.length);
    i < count;
    i++
  ) {
    bits.push(0)
  }
  while (bits.length % 8 !== 0) bits.push(0)

  const codewords: Array<number> = []
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j]
    codewords.push(byte)
  }
  for (let pad = 0xec; codewords.length < capacity; pad ^= 0xec ^ 0x11) {
    codewords.push(pad)
  }
  return codewords
}

function multiply(a: number, b: number) {
  let product = 0
  for (let i = 0; i < 8; i++) {
    if ((b & 1) !== 0) product ^= a
    b >>>= 1
    a <<= 1
    if ((a & 0x100) !== 0) a ^= 0x11d
  }
  return product
}

function reedSolomonDivisor(degree: number) {
  const result = Array<number>(degree).fill(0)
  result[degree - 1] = 1
  let root = 1
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = multiply(result[j], root)
      if (j + 1 < degree) result[j] ^= result[j + 1]
    }
    root = multiply(root, 2)
  }
  return result
}

function reedSolomonRemainder(data: Array<number>, divisor: Array<number>) {
  const result = Array<number>(divisor.length).fill(0)
  for (const byte of data) {
    const factor = byte ^ result[0]
    result.copyWithin(0, 1)
    result[result.length - 1] = 0
    for (let i = 0; i < result.length; i++) {
      result[i] ^= multiply(divisor[i], factor)
    }
  }
  return result
}

function addErrorCorrection(data: Array<number>, info: VersionInfo) {
  const blocks: Array<{ data: Array<number>; ecc: Array<number> }> = []
  let offset = 0
  const divisor = reedSolomonDivisor(info.eccCodewords)
  for (const group of info.groups) {
    for (let i = 0; i < group.count; i++) {
      const block = data.slice(offset, offset + group.dataCodewords)
      offset += group.dataCodewords
      blocks.push({ data: block, ecc: reedSolomonRemainder(block, divisor) })
    }
  }
  if (offset !== data.length)
    throw new Error('QR data block configuration is invalid.')

  const result: Array<number> = []
  const maxDataLength = Math.max(...blocks.map((block) => block.data.length))
  for (let i = 0; i < maxDataLength; i++) {
    for (const block of blocks) {
      if (i < block.data.length) result.push(block.data[i])
    }
  }
  for (let i = 0; i < info.eccCodewords; i++) {
    for (const block of blocks) result.push(block.ecc[i])
  }
  return result
}

function bitLength(value: number) {
  let length = 0
  while (value !== 0) {
    length++
    value >>>= 1
  }
  return length
}

function bchRemainder(value: number, polynomial: number) {
  let result = value
  while (bitLength(result) >= bitLength(polynomial)) {
    result ^= polynomial << (bitLength(result) - bitLength(polynomial))
  }
  return result
}

function drawFormatBits(
  modules: Array<Array<boolean>>,
  functions: Array<Array<boolean>>,
  mask: number,
) {
  const size = modules.length
  const data = (0b01 << 3) | mask
  const bits = ((data << 10) | bchRemainder(data << 10, 0x537)) ^ 0x5412
  const set = (x: number, y: number, dark: boolean) => {
    modules[y][x] = dark
    functions[y][x] = true
  }

  for (let i = 0; i <= 5; i++) set(8, i, ((bits >>> i) & 1) !== 0)
  set(8, 7, ((bits >>> 6) & 1) !== 0)
  set(8, 8, ((bits >>> 7) & 1) !== 0)
  set(7, 8, ((bits >>> 8) & 1) !== 0)
  for (let i = 9; i < 15; i++) set(14 - i, 8, ((bits >>> i) & 1) !== 0)
  for (let i = 0; i < 8; i++) {
    set(size - 1 - i, 8, ((bits >>> i) & 1) !== 0)
  }
  for (let i = 8; i < 15; i++) {
    set(8, size - 15 + i, ((bits >>> i) & 1) !== 0)
  }
  set(8, size - 8, true)
}

function drawVersionBits(
  modules: Array<Array<boolean>>,
  functions: Array<Array<boolean>>,
  version: number,
) {
  if (version < 7) return
  const size = modules.length
  const remainder = bchRemainder(version << 12, 0x1f25)
  const bits = (version << 12) | remainder
  for (let i = 0; i < 18; i++) {
    const dark = ((bits >>> i) & 1) !== 0
    const a = size - 11 + (i % 3)
    const b = Math.floor(i / 3)
    modules[b][a] = dark
    modules[a][b] = dark
    functions[b][a] = true
    functions[a][b] = true
  }
}

function maskBit(mask: number, row: number, col: number) {
  switch (mask) {
    case 0:
      return (row + col) % 2 === 0
    case 1:
      return row % 2 === 0
    case 2:
      return col % 3 === 0
    case 3:
      return (row + col) % 3 === 0
    case 4:
      return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0
    case 5:
      return ((row * col) % 2) + ((row * col) % 3) === 0
    case 6:
      return (((row * col) % 2) + ((row * col) % 3)) % 2 === 0
    case 7:
      return (((row + col) % 2) + ((row * col) % 3)) % 2 === 0
    default:
      throw new Error('Invalid QR mask.')
  }
}

function penaltyScore(modules: Array<Array<boolean>>) {
  const size = modules.length
  let score = 0
  let darkCount = 0

  const lines = [
    ...modules,
    ...Array.from({ length: size }, (_, col) => modules.map((row) => row[col])),
  ]
  for (const line of lines) {
    let runColor = line[0]
    let runLength = 1
    for (let i = 1; i <= size; i++) {
      const color = line[i]
      if (i < size && color === runColor) {
        runLength++
      } else {
        if (runLength >= 5) score += runLength - 2
        runColor = color
        runLength = 1
      }
    }
    for (let i = 0; i <= size - 11; i++) {
      const window = line
        .slice(i, i + 11)
        .map(Number)
        .join('')
      if (window === '00001011101' || window === '10111010000') score += 40
    }
  }

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (modules[row][col]) darkCount++
      if (
        row + 1 < size &&
        col + 1 < size &&
        modules[row][col] === modules[row + 1][col] &&
        modules[row][col] === modules[row][col + 1] &&
        modules[row][col] === modules[row + 1][col + 1]
      ) {
        score += 3
      }
    }
  }
  score +=
    Math.floor(Math.abs(darkCount * 20 - size * size * 10) / (size * size)) * 10
  return score
}

function makeMatrix(version: number, codewords: Array<number>, mask: number) {
  const size = version * 4 + 17
  const modules = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false),
  )
  const functions = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false),
  )
  const setFunction = (x: number, y: number, dark: boolean) => {
    modules[y][x] = dark
    functions[y][x] = true
  }

  const drawFinder = (x: number, y: number) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const xx = x + dx
        const yy = y + dy
        if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue
        const inside = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6
        const distance = Math.max(Math.abs(dx - 3), Math.abs(dy - 3))
        setFunction(xx, yy, inside && distance !== 2)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(size - 7, 0)
  drawFinder(0, size - 7)
  for (let i = 8; i < size - 8; i++) {
    setFunction(i, 6, i % 2 === 0)
    setFunction(6, i, i % 2 === 0)
  }
  for (const row of VERSIONS[version - 1].alignmentCenters) {
    for (const col of VERSIONS[version - 1].alignmentCenters) {
      if (
        (col === 6 && row === 6) ||
        (col === 6 && row === size - 7) ||
        (col === size - 7 && row === 6)
      ) {
        continue
      }
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          setFunction(
            col + dx,
            row + dy,
            Math.max(Math.abs(dx), Math.abs(dy)) !== 1,
          )
        }
      }
    }
  }
  drawFormatBits(modules, functions, mask)
  drawVersionBits(modules, functions, version)

  let bitIndex = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert++) {
      const upward = ((right + 1) & 2) === 0
      const row = upward ? size - 1 - vert : vert
      for (let j = 0; j < 2; j++) {
        const col = right - j
        if (functions[row][col]) continue
        const dark =
          bitIndex < codewords.length * 8 &&
          ((codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1) !== 0
        modules[row][col] = dark !== maskBit(mask, row, col)
        bitIndex++
      }
    }
  }
  return modules
}

export function encodeQr(text: string): Array<Array<boolean>> {
  const bytes = new TextEncoder().encode(text)
  const versionIndex = VERSIONS.findIndex((info, index) => {
    const version = index + 1
    const lengthBits = version < 10 ? 8 : 16
    return (
      bytes.length < 2 ** lengthBits &&
      4 + lengthBits + bytes.length * 8 <=
        info.groups.reduce(
          (sum, group) => sum + group.count * group.dataCodewords,
          0,
        ) *
          8
    )
  })
  if (versionIndex < 0) {
    throw new RangeError('QR byte-mode payload exceeds version 10-L capacity.')
  }
  const version = versionIndex + 1
  const info = VERSIONS[versionIndex]
  const capacity = info.groups.reduce(
    (sum, group) => sum + group.count * group.dataCodewords,
    0,
  )
  const data = makeDataCodewords(bytes, version, capacity)
  const codewords = addErrorCorrection(data, info)

  let best: Array<Array<boolean>> | null = null
  let bestScore = Number.POSITIVE_INFINITY
  for (let mask = 0; mask < 8; mask++) {
    const candidate = makeMatrix(version, codewords, mask)
    const score = penaltyScore(candidate)
    if (score < bestScore) {
      best = candidate
      bestScore = score
    }
  }
  if (!best) throw new Error('QR code generation failed.')
  return best
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function buildQrSvgInner(text: string, fg = '#1C1A17') {
  const modules = encodeQr(text)
  const size = modules.length + 8
  let path = ''
  for (let row = 0; row < modules.length; row++) {
    for (let col = 0; col < modules.length; col++) {
      if (modules[row][col]) path += `M${col + 4} ${row + 4}h1v1h-1z`
    }
  }
  return {
    size,
    markup: `<rect width="${size}" height="${size}" fill="#FFFFFF"/><path fill="${escapeXml(fg)}" d="${path}"/>`,
  }
}

export function buildQrSvgMarkup(text: string, sizePx: number, fg?: string) {
  const { size, markup } = buildQrSvgInner(text, fg)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${sizePx}" height="${sizePx}" shape-rendering="crispEdges">${markup}</svg>`
}
