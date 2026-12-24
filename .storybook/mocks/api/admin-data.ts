import { addDays, buildNights, daysBetween, kstToday, quote, weekday, type Day } from '../../../src/lib/booking'
import type { BookingStatus, RoomInput } from '../../../src/lib/stay'
import { sampleData, sampleStays } from '../../../src/lib/sample-stay'
import type { AdminBooking } from '../../../src/services/admin/api/booking'
import type { AdminRoom } from '../../../src/services/admin/api/room'
import type { StayContent } from '../../../src/services/admin/api/stay'

const NAMES = ['김서윤', '이도현', '박하린', '최은재', '정우진', '한소이', '오지안', '윤가온', '강다온', '임세아', '조하율', '서이든', '문채원', '배리안']

/** 견본 예약 현황에 이름을 붙인 관리자 화면. 날짜는 손님 화면과 같다. */
function make() {
  const today = kstToday()
  const from = addDays(today, -28)
  const rooms: AdminRoom[] = sampleData.rooms.map(({ slug, ...room }) => ({ ...structuredClone(room), id: slug }))
  const blocks: { roomId: string; start: Day; reason: string }[] = []
  const bookings: AdminBooking[] = []
  rooms.forEach((room, index) => {
    for (const { start, end, closed } of sampleStays(index, from, addDays(today, 60))) {
      if (closed) {
        blocks.push({ roomId: room.id, start, reason: '난로 손질' })
        continue
      }
      const count = bookings.length
      const until = daysBetween(today, start)
      const status: BookingStatus = end <= today ? 'done' : until > 5 && count % 3 === 0 ? 'requested' : 'confirmed'
      const people = Math.min(room.maxPeople, 2 + (count % 4))
      const price = quote(room, buildNights(room.rates, new Map(), start, end), { start, end }, people, count % 2 ? [] : sampleData.stay.extras.slice(0, 1))
      bookings.push({
        id: `b${count}`, code: `M${String(count).padStart(3, '2')}-DEW${2 + (count % 8)}`, roomId: room.id, roomName: room.name, start, end,
        nights: price.nights, people, name: NAMES[count % NAMES.length], phone: '010-0000-0000',
        memo: count % 4 === 0 ? '해 지기 전에 도착할게요. 너럭바위 길을 걸어 보고 싶어요.' : '',
        answers: [{ label: '언제쯤 도착하세요?', value: '오후 3–5시' }],
        lines: price.lines, total: price.total, status, note: '', createdLabel: `${addDays(start < today ? start : today, -2 - (weekday(start) % 3)).replaceAll('-', '. ')}. 14:2${count % 10}`,
      })
    }
  })
  const stay: StayContent = structuredClone({ stay: sampleData.stay, questions: sampleData.questions })
  return { today, rooms, blocks, bookings, stay, prices: new Map<string, number>() }
}

/** 이야기마다 새로 만드는 관리자 자료. 화면에서 고치면 여기 남는다. */
export let data = make()
export const resetData = () => {
  data = make()
}
export type { RoomInput }
