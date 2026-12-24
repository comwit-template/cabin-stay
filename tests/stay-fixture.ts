import { sampleData } from '@/lib/sample-stay'

/** 예약 규칙 테스트가 쓰는 오두막. 견본 오두막을 우리 숙소로 바꿔도 규칙 테스트는 그대로 돈다. */
const [base] = sampleData.rooms
const room = (slug: string, name: string, people: [base: number, max: number], minNights: number, price: number): typeof base => ({
  ...base,
  slug,
  name,
  basePeople: people[0],
  maxPeople: people[1],
  extraPrice: 30000,
  minNights,
  maxNights: 7,
  rates: [...'0123456'].map((day) => ({ day, open: true, price })),
})
export const stayFixture: typeof sampleData = {
  stay: { ...sampleData.stay, bookableMonths: 4, extras: [{ id: 'late', name: '늦은 퇴실', note: '', price: 40000, per: 'stay', checkOut: '14:00' }] },
  rooms: [room('large', '큰 방', [4, 6], 2, 380000), room('middle', '중간 방', [2, 4], 1, 240000), room('small', '작은 방', [2, 2], 1, 170000)],
  questions: [
    { id: 'arrival', label: '언제쯤 도착하세요?', kind: 'choice', options: ['오후 3–5시', '오후 5–7시'], required: true },
    { id: 'breakfast', label: '아침 식사를 준비할까요?', kind: 'choice', options: ['네', '괜찮아요'], required: true },
  ],
}
