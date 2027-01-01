import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  buildCsvContent,
  buildIcsCalendar,
  buildWaMsg,
  defaultSchedules,
  defaultState,
  loadState,
  STORAGE_KEY,
} from './studio-dashboard'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('studio dashboard exports', () => {
  it('escapes CSV quotes and neutralizes formula-leading RSVP values', () => {
    const state = defaultState()
    state.rsvps = [
      {
        id: 'rsvp-1',
        name: '=1+1',
        status: 'hadir',
        pax: 2,
        wish: 'Ucapan "manis", ya',
      },
      {
        id: 'rsvp-2',
        name: '+2',
        status: 'tidak',
        pax: 1,
        wish: '@SUM(A1:A2)',
      },
    ]

    const csv = buildCsvContent(state)

    expect(csv).toContain(`"'=1+1","hadir","2","Ucapan ""manis"", ya"`)
    expect(csv).toContain(`"'+2","tidak","1","'@SUM(A1:A2)"`)
  })

  it('converts Indonesian time zones to UTC and falls back to a one-hour duration', () => {
    const schedules = ['WIB', 'WITA', 'WIT'].map((tz, index) => ({
      ...defaultSchedules()[0],
      id: `zone-${index}`,
      title: tz,
      tz,
      date: '2026-11-14',
      startTime: '08:00',
      endTime: '09:00',
    }))
    schedules.push({
      ...defaultSchedules()[0],
      id: 'fallback-duration',
      title: 'Fallback',
      tz: 'WIB',
      date: '2026-11-14',
      startTime: '08:00',
      endTime: 'invalid',
    })
    const state = { ...defaultState(), schedules }

    const { count, content } = buildIcsCalendar(state)
    const events = content.split('BEGIN:VEVENT')

    expect(count).toBe(4)
    expect(events[1]).toContain('DTSTART:20261114T010000Z')
    expect(events[2]).toContain('DTSTART:20261114T000000Z')
    expect(events[3]).toContain('DTSTART:20261113T230000Z')
    expect(events[4]).toContain('DTEND:20261114T020000Z')
  })

  it('keeps replacement tokens such as $& literal in personalized WhatsApp text', () => {
    const state = {
      ...defaultState(),
      couple: 'Nadia & Raka $&',
      waTemplate: 'Halo {tamu}, salam dari {pasangan}.',
    }

    expect(buildWaMsg(state, '$&')).toBe('Halo $&, salam dari Nadia & Raka $&.')
  })

  it('removes empty entries from stored list fields and restores defaults for invalid arrays', () => {
    const stored = {
      guests: [
        null,
        false,
        { id: 'guest-1', name: 'Ayu', phone: '', sent: false },
      ],
      rsvps: [
        null,
        { id: 'rsvp-1', name: 'Bima', status: 'hadir', pax: 1, wish: '' },
      ],
      gallery: [null],
      albumPhotos: [false],
      schedules: [],
      stories: [],
    }
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) =>
          key === STORAGE_KEY ? JSON.stringify(stored) : null,
      },
    })

    const state = loadState()

    expect(state.guests).toHaveLength(1)
    expect(state.rsvps).toHaveLength(1)
    expect(state.gallery).toEqual([])
    expect(state.albumPhotos).toEqual([])
    expect(state.schedules).toHaveLength(defaultSchedules().length)
  })
})
