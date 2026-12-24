import { addDays, daysFrom, shortDay, type Day } from '@/lib/booking'
import type { Season, Stay, Walk } from '@/lib/stay'
import { clock, dawnAt, sunriseAt, type Minute } from './sun'

export type WalkPlan = {
  walk: Walk
  /** 숙소에서 나서는 시각. 5분 단위로 앞당겨 적는다. */
  leave: Minute
  /** 아직 어두울 때 나서는지 */
  dark: boolean
}
export type Morning = { day: Day; sunrise: Minute; dawn: Minute; plans: WalkPlan[] }

const STEP = 5

/**
 * 그날 밤을 묵고 맞는 아침. 해 뜨는 시각에서 걸리는 시간과 미리 가 있을 시간을 빼서 나설 시각을 정한다.
 * 일찍 나서는 길부터 늘어놓는다. 화면은 이 함수로만 시각을 구한다.
 */
export function morningAfter(night: Day, { morning }: Pick<Stay, 'morning'>): Morning {
  const day = addDays(night, 1)
  const sunrise = sunriseAt(day, morning)
  const dawn = dawnAt(day, morning)
  const plans = morning.walks
    .map((walk) => {
      const leave = Math.floor((sunrise - walk.minutes - morning.wait) / STEP) * STEP
      return { walk, leave, dark: leave < dawn }
    })
    .toSorted((a, b) => a.leave - b.leave)
  return { day, sunrise, dawn, plans }
}

/** 묵는 동안 맞는 아침마다의 해 뜨는 시각. 사흘이 넘으면 첫날과 마지막 날만 적는다. '12.27 07:39, 12.28 07:39' */
export function sunrises(start: Day, end: Day, { morning }: Pick<Stay, 'morning'>): string {
  const label = (night: Day) => `${shortDay(addDays(night, 1))} ${clock(sunriseAt(addDays(night, 1), morning))}`
  const nights = daysFrom(start, end)
  return nights.length > 3 ? `${label(nights[0])} – ${label(nights.at(-1)!)}` : nights.map(label).join(', ')
}

/** 3·4·5월은 봄, 6·7·8월은 여름, 9·10·11월은 가을, 나머지는 겨울 */
export function seasonOf(day: Day): Season {
  return (['winter', 'spring', 'summer', 'autumn'] as const)[Math.floor((Number(day.slice(5, 7)) % 12) / 3)]
}
