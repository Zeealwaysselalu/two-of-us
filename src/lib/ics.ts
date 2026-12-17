import { slugifyCouple } from '#/lib/helpers'

export function icsEscape(value: string) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

export function downloadWeddingIcs(input: {
  couple: string
  dateIso: string
  location: string
}) {
  const dClean = (input.dateIso || '2026-11-14').replace(/-/g, '')
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Two Of Us//Wedding Invitation//ID',
    'BEGIN:VEVENT',
    `UID:${slugifyCouple(input.couple)}-${dClean}@twoofus.id`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dClean}T080000`,
    `DTEND:${dClean}T140000`,
    `SUMMARY:${icsEscape('Pernikahan ' + input.couple)}`,
    `LOCATION:${icsEscape(input.location)}`,
    'DESCRIPTION:Undangan digital dari Two Of Us.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `pernikahan-${slugifyCouple(input.couple)}.ics`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
