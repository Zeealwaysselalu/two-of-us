import { icsEscape } from '#/lib/ics'
import { buildQrSvgInner, buildQrSvgMarkup } from '#/lib/qr'

export type ThemeId =
  'botani' | 'jawa' | 'monokrom' | 'klasik' | 'senja' | 'nusantara'

export type ThemeDef = {
  name: string
  bg: string
  surface: string
  alt: string
  ink: string
  muted: string
  accent: string
  soft: string
  border: string
  borderStyle: 'solid' | 'double'
  scriptTitle: boolean
}

export const THEMES: Record<ThemeId, ThemeDef> = {
  botani: {
    name: 'Linen Botani',
    bg: '#F7F4EE',
    surface: '#FAF8F4',
    alt: '#EFEAE0',
    ink: '#1C1A17',
    muted: '#666059',
    accent: '#365341',
    soft: '#6E7B68',
    border: '#DDD6C9',
    borderStyle: 'solid',
    scriptTitle: true,
  },
  jawa: {
    name: 'Kertas Jawa',
    bg: '#F4EFE4',
    surface: '#F9F6EF',
    alt: '#EAE2D1',
    ink: '#2A1E17',
    muted: '#6E5A49',
    accent: '#6B4226',
    soft: '#8F6D43',
    border: '#B89F7D',
    borderStyle: 'double',
    scriptTitle: true,
  },
  monokrom: {
    name: 'Monokrom Editorial',
    bg: '#FAFAFA',
    surface: '#FFFFFF',
    alt: '#EFEFEF',
    ink: '#141414',
    muted: '#525252',
    accent: '#141414',
    soft: '#3A3A3A',
    border: '#141414',
    borderStyle: 'solid',
    scriptTitle: false,
  },
  klasik: {
    name: 'Surat Klasik',
    bg: '#F8F8F6',
    surface: '#FFFFFF',
    alt: '#EEF0F3',
    ink: '#1D2533',
    muted: '#5E6B7E',
    accent: '#24324A',
    soft: '#4A5D7C',
    border: '#D4D7DC',
    borderStyle: 'solid',
    scriptTitle: true,
  },
  senja: {
    name: 'Pesisir Senja',
    bg: '#F8EFE6',
    surface: '#FCF6F0',
    alt: '#EFE0D1',
    ink: '#3A2218',
    muted: '#7E5440',
    accent: '#A64B2A',
    soft: '#B87B56',
    border: '#E2C8B3',
    borderStyle: 'solid',
    scriptTitle: true,
  },
  nusantara: {
    name: 'Nusantara Modern',
    bg: '#1B1917',
    surface: '#24211E',
    alt: '#2E2A26',
    ink: '#F5EFE6',
    muted: '#B8AFA3',
    accent: '#C69C53',
    soft: '#D8B679',
    border: '#3F3933',
    borderStyle: 'solid',
    scriptTitle: true,
  },
}

export const THEME_IDS = Object.keys(THEMES) as Array<ThemeId>

export const PHOTOS = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=700&q=80',
]

export const STORAGE_KEY = 'twoofus_studio_dashboard_v4'
export const LEGACY_KEYS = [
  'twoofus_studio_dashboard_v3',
  'twoofus_studio_dashboard_v2',
]

export type DashboardTab = 'editor' | 'whatsapp' | 'rsvp' | 'album'

export type ScheduleItem = {
  id: string
  title: string
  date: string
  startTime: string
  endTime: string
  untilDone: boolean
  tz: string
  venue: string
  address: string
  maps: string
  note: string
  visible: boolean
}

export type StoryItem = {
  id: string
  title: string
  period: string
  body: string
  photo: string
}

export type GalleryPhoto = {
  id: string
  url: string
  caption: string
  sizeKb: number
}

export type BankAccount = {
  id: string
  name: string
  num: string
  holder: string
}

export type QrisState = {
  enabled: boolean
  dataUrl: string | null
  origDataUrl: string | null
  label: string
  note: string
  meta: string
}

export type Guest = {
  id: string
  name: string
  phone: string
  sent: boolean
}

export type RsvpStatus = 'hadir' | 'ragu' | 'tidak'

export type Rsvp = {
  id: string
  name: string
  status: RsvpStatus
  pax: number
  wish: string
}

export type AlbumPhoto = {
  id: string
  url: string
  guest: string
  sizeKb: number
}

export type AlbumPaper = 'ivory' | 'botani' | 'arang'

export type DashboardState = {
  slug: string
  sampleGuest: string
  couple: string
  coverUrl: string
  brideFull: string
  brideParents: string
  groomFull: string
  groomParents: string
  quote: string
  music: string
  theme: ThemeId
  schedules: Array<ScheduleItem>
  storiesEnabled: boolean
  stories: Array<StoryItem>
  gallery: Array<GalleryPhoto>
  banks: Array<BankAccount>
  qris: QrisState
  waTemplate: string
  guests: Array<Guest>
  rsvps: Array<Rsvp>
  albumPaper: AlbumPaper
  albumView: 'grid' | 'list'
  albumCaption: string
  albumPhotos: Array<AlbumPhoto>
}

let idCounter = 0

export function uid(prefix: string) {
  idCounter += 1
  if (
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return `${prefix}_${globalThis.crypto.randomUUID().slice(0, 8)}`
  }
  return `${prefix}_${Date.now().toString(36)}_${idCounter}_${Math.random().toString(36).slice(2, 6)}`
}

export function slugify(s: string) {
  return (
    String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      // Batasi slug agar URL album tetap muat di QR yang didukung.
      .slice(0, 60) || 'undangan'
  )
}

const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const MONTHS = [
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

export function formatDateID(iso: string) {
  if (!iso) return 'Tanggal belum diatur'
  const d = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export function defaultSchedules(): Array<ScheduleItem> {
  return [
    {
      id: 'sch-1',
      title: 'Akad Nikah',
      date: '2026-11-14',
      startTime: '08:00',
      endTime: '10:00',
      untilDone: false,
      tz: 'WIB',
      venue: 'Masjid Al-Azhar / Plataran Senayan',
      address: 'Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan',
      maps: 'https://maps.google.com/?q=Masjid+Agung+Al-Azhar+Jakarta',
      note: 'Busana nuansa putih / ivory',
      visible: true,
    },
    {
      id: 'sch-2',
      title: 'Resepsi',
      date: '2026-11-14',
      startTime: '11:00',
      endTime: '14:00',
      untilDone: false,
      tz: 'WIB',
      venue: 'Plataran Senayan',
      address: 'Jl. Jenderal Sudirman Kav. 54-55, Jakarta Pusat',
      maps: 'https://maps.google.com/?q=Plataran+Senayan+Jakarta',
      note: 'Smart casual / Batik',
      visible: true,
    },
  ]
}

export function defaultStories(): Array<StoryItem> {
  return [
    {
      id: 'sty-1',
      title: 'Pertama Bertemu',
      period: '2021',
      body: 'Berawal dari diskusi kecil di kedai kopi Kemang, obrolan sederhana tentang buku dan desain berubah menjadi pertemuan rutin setiap akhir pekan.',
      photo: '',
    },
    {
      id: 'sty-2',
      title: 'Menjalin Komitmen',
      period: '2023',
      body: 'Setelah dua tahun saling mengenal lebih dalam, kami memutuskan melangkah dengan lebih serius dan saling memperkenalkan keluarga besar.',
      photo: '',
    },
    {
      id: 'sty-3',
      title: 'Menuju Pelaminan',
      period: '2026',
      body: 'Dengan restu kedua orang tua, kami siap memulai babak baru sebagai pasangan suami istri dan merayakan hari bahagia ini bersama Anda.',
      photo: '',
    },
  ]
}

export function defaultState(): DashboardState {
  return {
    slug: 'nadia-raka',
    sampleGuest: 'Budi Santoso & Partner',
    couple: 'Nadia & Raka',
    coverUrl: PHOTOS[0],
    brideFull: 'Nadia Larasati, S.Ds.',
    brideParents: 'Putri dari Bpk. Hendra Kusuma & Ibu Ratna Dewi',
    groomFull: 'Raka Pratama, S.Kom.',
    groomParents: 'Putra dari Bpk. Surya Wijaya & Ibu Sri Wahyuni',
    quote:
      '“Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup agar kamu merasa tenteram di sampingnya.”',
    music: 'Acoustic Piano — Kita Selamanya',
    theme: 'botani',
    schedules: defaultSchedules(),
    storiesEnabled: true,
    stories: defaultStories(),
    gallery: [
      {
        id: 'gal-1',
        url: PHOTOS[1],
        caption: 'Sore di Kota Tua',
        sizeKb: 220,
      },
      {
        id: 'gal-2',
        url: PHOTOS[2],
        caption: 'Menjelang Senja',
        sizeKb: 195,
      },
      {
        id: 'gal-3',
        url: PHOTOS[3],
        caption: 'Langkah Pertama',
        sizeKb: 210,
      },
    ],
    banks: [
      {
        id: 'bnk-1',
        name: 'BCA',
        num: '5420 8819 20',
        holder: 'Nadia Larasati',
      },
    ],
    qris: {
      enabled: true,
      dataUrl: null,
      origDataUrl: null,
      label: 'a.n. Nadia Larasati · QRIS GoPay',
      note: 'Pastikan nama penerima sesuai sebelum membayar',
      meta: '',
    },
    waTemplate:
      'Kepada Yth. {tamu},\n\nDengan penuh sukacita kami mengundang Anda hadir di pernikahan {pasangan} pada {tanggal}.\n\nTautan undangan:\n{link}\n\nTerima kasih atas doa restunya.',
    guests: [
      {
        id: 'gst-1',
        name: 'Budi Santoso & Partner',
        phone: '6281299001122',
        sent: false,
      },
      {
        id: 'gst-2',
        name: 'Keluarga Bpk. Darmawan',
        phone: '6281188776655',
        sent: true,
      },
      {
        id: 'gst-3',
        name: 'Dina Maharani',
        phone: '6281344556677',
        sent: false,
      },
    ],
    rsvps: [
      {
        id: 'rsv-1',
        name: 'Keluarga Bpk. Darmawan',
        status: 'hadir',
        pax: 3,
        wish: 'Semoga sakinah, mawaddah, warahmah.',
      },
      {
        id: 'rsv-2',
        name: 'Sinta & Farhan',
        status: 'hadir',
        pax: 2,
        wish: 'Selamat menempuh hidup baru Nadia & Raka!',
      },
      {
        id: 'rsv-3',
        name: 'Dimas Arya',
        status: 'ragu',
        pax: 1,
        wish: 'InsyaAllah diusahakan hadir ya!',
      },
      {
        id: 'rsv-4',
        name: 'Tante Rika',
        status: 'tidak',
        pax: 0,
        wish: 'Mohon maaf belum bisa hadir, doa terbaik selalu.',
      },
    ],
    albumPaper: 'ivory',
    albumView: 'grid',
    albumCaption: 'Pindai untuk mengunggah foto momen pernikahan kami',
    albumPhotos: [
      { id: 'alb-1', url: PHOTOS[0], guest: 'Sinta Wijaya', sizeKb: 280 },
      { id: 'alb-2', url: PHOTOS[1], guest: 'Budi Santoso', sizeKb: 305 },
      { id: 'alb-3', url: PHOTOS[2], guest: 'Dina Maharani', sizeKb: 240 },
    ],
  }
}

function readStorage(key: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function loadState(): DashboardState {
  const base = defaultState()
  try {
    let raw = readStorage(STORAGE_KEY)
    if (!raw) {
      for (const k of LEGACY_KEYS) {
        const legacy = readStorage(k)
        if (legacy) {
          raw = legacy
          break
        }
      }
    }
    if (!raw) return base
    const p = JSON.parse(raw) as Record<string, unknown>

    let rawSchedules = Array.isArray(p.schedules)
      ? (p.schedules as Array<Partial<ScheduleItem>>)
      : []
    if (rawSchedules.length === 0) rawSchedules = base.schedules
    const schedules: Array<ScheduleItem> = rawSchedules.map((s) => ({
      id: s.id || uid('sch'),
      title: typeof s.title === 'string' ? s.title : 'Acara',
      date: s.date || '2026-11-14',
      startTime: s.startTime || '08:00',
      endTime: s.endTime || '10:00',
      untilDone: Boolean(s.untilDone),
      tz: s.tz || 'WIB',
      venue: s.venue || '',
      address: s.address || '',
      maps: s.maps || '',
      note: s.note || '',
      visible: s.visible !== false,
    }))

    let rawStories = Array.isArray(p.stories)
      ? (p.stories as Array<Partial<StoryItem>>)
      : []
    if (rawStories.length === 0) rawStories = base.stories
    const stories: Array<StoryItem> = rawStories.map((st) => ({
      id: st.id || uid('sty'),
      title: typeof st.title === 'string' ? st.title : '',
      period: typeof st.period === 'string' ? st.period : '',
      body: typeof st.body === 'string' ? st.body : '',
      photo: st.photo || '',
    }))

    let banks: Array<BankAccount> | null = Array.isArray(p.banks)
      ? (p.banks as Array<BankAccount>)
      : null
    if (!banks) {
      banks = []
      const b1 = p.bank1 as
        { name?: string; num?: string; holder?: string } | undefined
      if (b1?.num) {
        banks.push({
          id: uid('bnk'),
          name: b1.name || 'BCA',
          num: b1.num,
          holder: b1.holder || '',
        })
      }
      const b2 = p.bank2 as
        { name?: string; num?: string; holder?: string } | undefined
      if (p.bank2Enabled && b2?.num) {
        banks.push({
          id: uid('bnk'),
          name: b2.name || 'GoPay',
          num: b2.num,
          holder: b2.holder || '',
        })
      }
      if (banks.length === 0) banks = base.banks
    }

    const merged: DashboardState = {
      ...base,
      ...(p as Partial<DashboardState>),
      theme:
        typeof p.theme === 'string' && p.theme in THEMES
          ? (p.theme as ThemeId)
          : base.theme,
      albumPaper:
        p.albumPaper === 'botani' || p.albumPaper === 'arang'
          ? p.albumPaper
          : base.albumPaper,
      albumView: p.albumView === 'list' ? 'list' : 'grid',
      couple: typeof p.couple === 'string' ? p.couple : base.couple,
      slug: typeof p.slug === 'string' ? p.slug : base.slug,
      albumCaption:
        typeof p.albumCaption === 'string' ? p.albumCaption : base.albumCaption,
      waTemplate:
        typeof p.waTemplate === 'string' ? p.waTemplate : base.waTemplate,
      guests: Array.isArray(p.guests) ? p.guests.filter(Boolean) : base.guests,
      rsvps: Array.isArray(p.rsvps) ? p.rsvps.filter(Boolean) : base.rsvps,
      gallery: Array.isArray(p.gallery)
        ? p.gallery.filter(Boolean)
        : base.gallery,
      albumPhotos: Array.isArray(p.albumPhotos)
        ? p.albumPhotos.filter(Boolean)
        : base.albumPhotos,
      schedules,
      stories,
      storiesEnabled: p.storiesEnabled !== false,
      banks,
      qris: {
        ...base.qris,
        ...(p.qris as Partial<QrisState> | undefined),
      },
    }
    return merged
  } catch {
    return base
  }
}

export function saveState(state: DashboardState): boolean {
  if (typeof window === 'undefined') return true
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function clearStoredState() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    LEGACY_KEYS.forEach((k) => window.localStorage.removeItem(k))
  } catch {
    // abaikan kegagalan penyimpanan
  }
}

export function getAlbumShortlink(slug: string) {
  return `twoofus.id/q/${slug || 'nadia-raka'}`
}

export function getFirstActiveDateText(state: DashboardState) {
  const first =
    state.schedules.find((s) => s.visible !== false) || state.schedules.at(0)
  return first ? formatDateID(first.date) : '—'
}

export function buildWaMsg(state: DashboardState, guest: string) {
  const link = `https://twoofus.id/2026/${state.slug}?to=${encodeURIComponent(guest)}`
  return String(state.waTemplate)
    .replace(/\{tamu\}/g, () => guest)
    .replace(/\{pasangan\}/g, () => state.couple)
    .replace(/\{tanggal\}/g, () => getFirstActiveDateText(state))
    .replace(/\{link\}/g, () => link)
}

export function compressPhoto(
  file: File,
  maxWidth: number,
  quality: number,
): Promise<{ url: string; sizeKb: number }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Gambar gagal dibaca.'))
    reader.onload = (ev) => {
      const img = new Image()
      img.onload = () => {
        const sc = Math.min(1, maxWidth / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.max(1, Math.round(img.width * sc))
        c.height = Math.max(1, Math.round(img.height * sc))
        const ctx = c.getContext('2d')
        if (!ctx) {
          reject(new Error('Browser tidak mendukung pemrosesan gambar.'))
          return
        }
        try {
          ctx.drawImage(img, 0, 0, c.width, c.height)
          const url = c.toDataURL('image/jpeg', quality)
          const sizeKb = Math.max(10, Math.round((url.length * 0.75) / 1024))
          resolve({ url, sizeKb })
        } catch {
          reject(new Error('Gambar tidak dapat dikompres.'))
        }
      }
      img.onerror = () => reject(new Error('Format gambar tidak dapat dibaca.'))
      img.src = String(ev.target?.result || '')
    }
    reader.readAsDataURL(file)
  })
}

export function inspectImageMagicBytes(buffer: ArrayBuffer): string | null {
  const bytes = new Uint8Array(buffer)
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return 'image/png'
  }
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff
  ) {
    return 'image/jpeg'
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp'
  }
  return null
}

export function makeDemoQrisDataUrl(label: string): string {
  if (typeof document === 'undefined') return ''
  const c = document.createElement('canvas')
  c.width = 720
  c.height = 720
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, 720, 720)
  ctx.strokeStyle = '#DDD6C9'
  ctx.lineWidth = 4
  ctx.strokeRect(24, 24, 672, 672)
  ctx.fillStyle = '#1C1A17'
  ctx.font = 'bold 28px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('QRIS · CONTOH UNGGAHAN', 360, 88)
  ctx.fillStyle = '#666059'
  ctx.font = '18px monospace'
  ctx.fillText('BUKAN QRIS PEMBAYARAN ASLI', 360, 120)
  const startX = 160
  const startY = 160
  const size = 400
  const cells = 10
  const cs = size / cells
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      const isCorner =
        (r < 3 && col < 3) || (r < 3 && col > 6) || (r > 6 && col < 3)
      if (isCorner || (r + col) % 2 === 0) {
        ctx.fillStyle = isCorner ? '#1C1A17' : '#D5CEC2'
        ctx.fillRect(startX + col * cs + 3, startY + r * cs + 3, cs - 6, cs - 6)
      }
    }
  }
  ctx.save()
  ctx.translate(360, 360)
  ctx.rotate(-0.22)
  ctx.fillStyle = 'rgba(156, 68, 40, 0.94)'
  ctx.fillRect(-260, -48, 520, 96)
  ctx.fillStyle = '#FFFFFF'
  ctx.font = 'bold 26px sans-serif'
  ctx.fillText('CONTOH GAMBAR DEMO', 0, -4)
  ctx.font = '16px monospace'
  ctx.fillText('Unggah QRIS asli Anda', 0, 26)
  ctx.restore()
  ctx.fillStyle = '#1C1A17'
  ctx.font = '18px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(label || 'a.n. Nadia Larasati · QRIS', 360, 628)
  return c.toDataURL('image/png')
}

export function buildAlbumQrSvg(text: string, sizePx: number, fg?: string) {
  return buildQrSvgMarkup(text, sizePx, fg)
}

export function albumQrDataUrl(text: string, sizePx: number, fg?: string) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    buildAlbumQrSvg(text, sizePx, fg),
  )}`
}

function icsStamp() {
  return new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
}

// Zona waktu Indonesia dipetakan ke offset UTC agar jam acara tidak bergeser di kalender tamu.
const TZ_OFFSET_HOURS: Record<string, number> = { WIB: 7, WITA: 8, WIT: 9 }
const DEFAULT_EVENT_START = new Date(Date.UTC(2026, 10, 14, 1, 0))

function icsUtc(
  dateIso: string,
  time: string,
  offsetHours: number,
): Date | null {
  const [y, m, d] = String(dateIso || '')
    .split('-')
    .map(Number)
  const [hh, mm] = String(time || '')
    .split(':')
    .map(Number)
  if (![y, m, d, hh, mm].every(Number.isFinite)) return null
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - offsetHours * 3600_000)
}

function toIcsUtc(d: Date) {
  return d
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
}

export function buildIcsCalendar(state: DashboardState) {
  const active = state.schedules.filter((s) => s.visible !== false)
  if (active.length === 0) return { count: 0, content: '' }
  const stamp = icsStamp()
  const events = active.map((s) => {
    const offset = TZ_OFFSET_HOURS[s.tz || 'WIB'] ?? 7
    const start =
      icsUtc(s.date, s.startTime || '08:00', offset) || DEFAULT_EVENT_START
    let end = s.untilDone
      ? icsUtc(s.date, '23:59', offset)
      : icsUtc(s.date, s.endTime || '10:00', offset)
    if (!end || end <= start) end = new Date(start.getTime() + 3600_000)
    const loc = [s.venue, s.address].filter(Boolean).join(', ')
    return [
      'BEGIN:VEVENT',
      `UID:${s.id}@twoofus.id`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${toIcsUtc(start)}`,
      `DTEND:${toIcsUtc(end)}`,
      `SUMMARY:${icsEscape(`${s.title || 'Acara'} — ${state.couple}`)}`,
      `LOCATION:${icsEscape(loc)}`,
      `DESCRIPTION:${icsEscape(s.note || 'Undangan Pernikahan Two Of Us')}`,
      'END:VEVENT',
    ].join('\r\n')
  })
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Two Of Us//Studio//ID',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n')
  return { count: active.length, content: ics }
}

export function downloadIcs(state: DashboardState): number {
  const { count, content } = buildIcsCalendar(state)
  if (count === 0) return 0
  const url = URL.createObjectURL(
    new Blob([content], { type: 'text/calendar;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = `jadwal-pernikahan-${state.slug}.ics`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return count
}

function csvCell(value: unknown) {
  let text = String(value ?? '')
  // Cegah formula Excel saat nama/ucapan diawali =, +, -, @ atau tab.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

export function buildCsvContent(state: DashboardState) {
  return [
    ['Nama', 'Status', 'Kursi', 'Ucapan'],
    ...state.rsvps.map((r) => [r.name, r.status, r.pax, r.wish]),
  ]
    .map((row) => row.map(csvCell).join(','))
    .join('\n')
}

export function exportCsv(state: DashboardState) {
  if (typeof document === 'undefined') return
  const csv = buildCsvContent(state)
  const url = URL.createObjectURL(
    new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = `rsvp-${state.slug}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function escapeXml(value: string) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function albumPaperColors(paper: AlbumPaper) {
  const map: Record<AlbumPaper, { bg: string; fg: string }> = {
    ivory: { bg: '#F7F4EE', fg: '#1C1A17' },
    botani: { bg: '#E6ECE5', fg: '#1C2A20' },
    arang: { bg: '#1C1A17', fg: '#F7F4EE' },
  }
  return map[paper]
}

export function downloadAlbumQrSvg(state: DashboardState) {
  if (typeof document === 'undefined') return
  const shortlink = getAlbumShortlink(state.slug)
  const p = albumPaperColors(state.albumPaper)
  const qr = buildQrSvgInner(`https://${shortlink}`, '#1C1A17')
  const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="400" height="540" viewBox="0 0 400 540"><rect width="400" height="540" fill="${p.bg}"/><text x="200" y="76" text-anchor="middle" font-family="monospace" font-size="11" fill="${p.fg}" opacity="0.7">ALBUM FOTO TAMU</text><text x="200" y="130" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="36" fill="${p.fg}">${escapeXml(state.couple)}</text><svg x="75" y="165" width="250" height="250" viewBox="0 0 ${qr.size} ${qr.size}" shape-rendering="crispEdges">${qr.markup}</svg><text x="200" y="446" text-anchor="middle" font-family="sans-serif" font-size="11" fill="${p.fg}" opacity="0.8">${escapeXml(state.albumCaption)}</text><text x="200" y="476" text-anchor="middle" font-family="monospace" font-size="12" fill="${p.fg}">${escapeXml(shortlink)}</text></svg>`
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `kartu-qr-album-${state.slug}.svg`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadQrisImage(state: DashboardState) {
  if (typeof document === 'undefined' || !state.qris.dataUrl) return false
  const a = document.createElement('a')
  a.href = state.qris.dataUrl
  a.download = `qris-${state.slug}.${state.qris.dataUrl.includes('image/webp') ? 'webp' : 'png'}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  return true
}

export function themeVarsStyle(theme: ThemeDef): Record<string, string> {
  return {
    '--inv-bg': theme.bg,
    '--inv-surface': theme.surface,
    '--inv-surface-alt': theme.alt,
    '--inv-ink': theme.ink,
    '--inv-muted': theme.muted,
    '--inv-accent': theme.accent,
    '--inv-soft': theme.soft,
    '--inv-accent-soft': theme.soft,
    '--inv-border': theme.border,
    '--inv-border-style': theme.borderStyle,
  }
}
