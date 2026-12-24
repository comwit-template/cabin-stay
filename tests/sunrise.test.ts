import { afterEach, describe, expect, it, vi } from 'vitest'
import { addDays, daysFrom } from '@/lib/booking'
import { clock, dawnAt, morningAfter, seasonOf, sunriseAt, sunrises, type Place } from '@/lib/morning'
import { sampleData } from '@/lib/sample-stay'

const seoul: Place = { latitude: 37.5665, longitude: 126.978 }
const gangneung: Place = { latitude: 37.7519, longitude: 128.8761 }
const jeju: Place = { latitude: 33.4996, longitude: 126.5312 }
const busan: Place = { latitude: 35.1796, longitude: 129.0756 }

/** 2026-12-25 에 api.sunrise-sunset.org 에서 받아 적은 한국 시각(해 뜸, 시민박명). 초까지 있어 1분 안으로 맞는지 본다. */
const KNOWN: [string, Place, string, string][] = [
  ['2026-01-01', seoul, '07:46:47', '07:17:44'],
  ['2026-01-01', gangneung, '07:39:42', '07:10:34'],
  ['2026-03-20', seoul, '06:35:54', '06:09:53'],
  ['2026-03-20', busan, '06:27:36', '06:02:23'],
  ['2026-06-21', seoul, '05:10:58', '04:39:50'],
  ['2026-06-21', gangneung, '05:02:49', '04:31:34'],
  ['2026-06-21', jeju, '05:24:18', '04:55:23'],
  ['2026-09-23', seoul, '06:20:27', '05:54:25'],
  ['2026-09-23', jeju, '06:22:26', '05:57:42'],
  ['2026-12-27', seoul, '07:45:28', '07:16:18'],
  ['2026-12-27', gangneung, '07:38:24', '07:09:09'],
  ['2026-12-27', busan, '07:30:34', '07:02:28'],
]
/** 한국천문연구원이 2025-12-24 에 발표한 2026년 1월 1일 해돋이 시각. https://www.etnews.com/20251229000012 */
const KASI: [string, Place][] = [['07:47', seoul], ['07:40', gangneung], ['07:32', busan], ['07:38', jeju]]
const exact = (time: string) => {
  const [hour, minute, second = 0] = time.split(':').map(Number)
  return hour * 60 + minute + second / 60
}

describe('해 뜨는 시각', () => {
  afterEach(() => vi.unstubAllEnvs())
  it('한국천문연구원이 발표한 시각과 같다', () => {
    for (const [time, place] of KASI) expect(clock(sunriseAt('2026-01-01', place))).toBe(time)
  })
  it('네 철의 알려진 시각과 1분 안으로 같다', () => {
    for (const [day, place, sunrise, dawn] of KNOWN) {
      expect(Math.abs(sunriseAt(day, place) - exact(sunrise)), `${day} ${clock(sunriseAt(day, place))}`).toBeLessThanOrEqual(1)
      expect(Math.abs(dawnAt(day, place) - exact(dawn)), `${day} ${clock(dawnAt(day, place))}`).toBeLessThanOrEqual(1)
    }
  })
  it('어느 시간대에서 열어도 한국 시각이다', () => {
    for (const zone of ['Asia/Seoul', 'America/New_York', 'Pacific/Auckland', 'UTC']) {
      vi.stubEnv('TZ', zone)
      expect(clock(sunriseAt('2026-01-01', seoul)), zone).toBe('07:47')
      expect(clock(sunriseAt('2026-06-21', seoul)), zone).toBe('05:11')
    }
  })
  it('하루 사이에는 2분 넘게 바뀌지 않고, 길은 해보다 먼저 밝아진다', () => {
    const days = daysFrom('2027-01-01', '2028-03-02')
    const year = days.map((day) => sunriseAt(day, seoul))
    year.slice(1).forEach((minute, index) => expect(Math.abs(minute - year[index])).toBeLessThanOrEqual(2))
    expect([Math.min(...year), Math.max(...year)].map(clock)).toEqual(['05:10', '07:47'])
    for (const day of days) expect(sunriseAt(day, seoul) - dawnAt(day, seoul)).toBeGreaterThan(20)
  })
})

describe('묵는 날의 아침', () => {
  const [walk] = sampleData.stay.morning.walks
  const walks = [['가까운 길', 15], ['먼 길', 60], ['가운데 길', 35]].map(([name, minutes]) => ({ ...walk, name: String(name), minutes: Number(minutes) }))
  const stay = { morning: { ...sampleData.stay.morning, ...seoul, wait: 10, walks } }

  it('고른 밤의 다음 날 해 뜨는 시각을 쓴다', () => {
    expect(morningAfter('2026-12-26', stay)).toMatchObject({ day: '2026-12-27', sunrise: sunriseAt('2026-12-27', seoul) })
    // 해가 바뀌는 밤과 윤년의 2월 마지막 밤
    expect(morningAfter('2026-12-31', stay).day).toBe('2027-01-01')
    expect(morningAfter('2028-02-28', stay).day).toBe('2028-02-29')
  })
  it('걸리는 시간과 미리 닿을 시간을 빼고 5분 단위로 앞당겨, 일찍 나서는 길부터 적는다', () => {
    // 07:46 에 해가 뜬다. 60분 길은 06:35, 35분 길은 07:00, 15분 길은 07:20.
    expect(morningAfter('2026-12-26', stay).plans.map(({ walk, leave }) => [walk.name, clock(leave)])).toEqual([['먼 길', '06:35'], ['가운데 길', '07:00'], ['가까운 길', '07:20']])
    for (const night of daysFrom('2027-01-01', '2028-01-01')) {
      const { sunrise, dawn, plans } = morningAfter(night, stay)
      for (const { walk, leave, dark } of plans) {
        expect(leave % 5).toBe(0)
        const early = sunrise - leave - walk.minutes
        expect(early, night).toBeGreaterThanOrEqual(10)
        expect(early, night).toBeLessThan(15)
        expect(dark).toBe(leave < dawn)
      }
    }
  })
  it('위치와 걸리는 시간을 바꾸면 시각이 따라 바뀐다', () => {
    const east = { morning: { ...stay.morning, ...gangneung } }
    expect(morningAfter('2026-12-26', east).sunrise).toBeLessThan(morningAfter('2026-12-26', stay).sunrise)
    const slow = { morning: { ...stay.morning, walks: [{ ...walks[0], minutes: 45 }] } }
    expect(clock(morningAfter('2026-12-26', slow).plans[0].leave)).toBe('06:50')
    expect(morningAfter('2026-12-26', { morning: { ...stay.morning, walks: [] } }).plans).toEqual([])
  })
  it('여러 밤을 묵으면 아침마다, 길게 묵으면 첫날과 마지막 날을 적는다', () => {
    expect(sunrises('2026-12-31', '2027-01-02', stay)).toBe('1.1 07:47, 1.2 07:47')
    expect(sunrises('2026-06-20', addDays('2026-06-20', 7), stay)).toBe('6.21 05:11 – 6.27 05:13')
  })
  it('달마다 철이 하나씩 있다', () => {
    const months = Array.from({ length: 12 }, (_, index) => seasonOf(`2027-${String(index + 1).padStart(2, '0')}-10`))
    expect(months).toEqual(['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'])
  })
})
