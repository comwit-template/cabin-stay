import { addDays, daysBetween, daysFrom, weekday, type Day } from '@/lib/booking'

/**
 * 견본 예약 현황. 정해 둔 날짜가 아니라 주마다 되풀이되는 무늬로 만들기 때문에
 * 언제 열어도 빈 밤과 찬 밤이 섞여 있고, 같은 날짜는 내일 다시 봐도 같은 모습이다.
 * 토요일에는 대개 다 차고, 평일에는 한두 채가 비어 있게 했다.
 */
type Stays = [first: number, nights: number, closed?: true][]
// 한 줄이 한 주, 그 안의 세 칸이 세 오두막이다. 0 은 월요일 밤, 5 는 토요일 밤.
const WEEKS: Stays[][] = [
  [[[2, 2], [5, 1]], [[4, 2]], [[0, 1], [5, 1]]],
  [[[1, 1], [5, 1]], [[0, 2], [5, 1]], [[3, 3]]],
  [[[3, 3]], [[1, 1], [5, 1]], [[0, 2, true], [4, 2]]],
  [[[0, 2], [5, 1]], [[3, 3]], [[2, 1], [5, 1]]],
  [[[4, 2]], [[2, 2], [5, 1]], [[1, 2], [4, 2]]],
]
const MONDAY = '2024-01-01'

export type SampleStay = { start: Day; end: Day; closed: boolean }

/** from 이 든 주부터 to 가 든 주까지 한 채에 잡힌 예약과 쉬는 날 */
export function sampleStays(roomIndex: number, from: Day, to: Day): SampleStay[] {
  const first = addDays(from, -((weekday(from) + 6) % 7))
  return daysFrom(first, to)
    .filter((day) => weekday(day) === 1)
    .flatMap((monday) => {
      const week = daysBetween(MONDAY, monday) / 7
      const rooms = WEEKS[week % WEEKS.length]
      return rooms[roomIndex % rooms.length].map(([start, nights, closed]) => ({
        start: addDays(monday, start),
        end: addDays(monday, start + nights),
        closed: Boolean(closed),
      }))
    })
}

export function sampleTaken(roomIndex: number, from: Day, to: Day): Map<string, 'booked' | 'closed'> {
  return new Map(
    sampleStays(roomIndex, from, to).flatMap(({ start, end, closed }) =>
      daysFrom(start, end).map((day) => [day, closed ? 'closed' : 'booked'] as const),
    ),
  )
}
