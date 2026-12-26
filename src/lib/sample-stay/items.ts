import type { ImageAsset } from '@/lib/image'
import type { QuestionInput, RoomInput, Stay } from '@/lib/stay'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. */
const image = (name: string, width: number, height: number): ImageAsset => ({ url: `/stay/${name}.webp`, width, height, thumb: `/stay/${name}-s.webp` })
const wide = (name: string) => image(name, 1536, 1024)
const tall = (name: string) => image(name, 1024, 1280)
const window = (season: string) => ({ image: image(`window-${season}`, 1672, 941), mobileImage: image(`window-${season}-tall`, 1080, 1350) })

export const stay: Stay = {
  name: 'Dew Point',
  nameKo: '듀포인트',
  hero: {
    tagline: '숲속 오두막 세 채',
    windows: { spring: window('spring'), summer: window('summer'), autumn: window('autumn'), winter: window('winter') },
  },
  intro: {
    title: '오두막 세 채의\n서로 다른 전망',
    text: '오두막마다 큰 창이 하나씩 있습니다. Fir는 두 분까지, 개울가의 Creek은 세 분까지, 복층 오두막 Ridge는 네 분까지 묵을 수 있습니다.',
  },
  morning: {
    title: '일출 산책 출발 시각',
    latitude: 37.73,
    longitude: 128.59,
    wait: 10,
    note: '숙소 위치와 날짜를 기준으로 계산한 일출 시각입니다. 산에 가려 실제로는 해가 더 늦게 보일 수 있습니다.',
    closed: '통제 중인 산책길은 입실할 때 안내합니다.',
    walks: [
      { name: '전나무길', minutes: 15, slope: '평지', text: '오두막 앞에서 시작하는 평탄한 흙길입니다. 네 코스 중 가장 짧습니다.', image: tall('walk-fir') },
      { name: '이끼 개울길', minutes: 25, slope: '디딤돌과 흙길', text: '개울을 따라 이끼 낀 디딤돌을 건넙니다. 미끄럼 방지 밑창이 있는 신발을 권합니다.', image: tall('walk-moss') },
      { name: '낙엽송 언덕', minutes: 40, slope: '완만한 오르막', text: '숲 끝에서 풀밭을 따라 오르면 동쪽이 트인 언덕에 닿습니다.', image: tall('walk-larch') },
      { name: '너럭바위', minutes: 60, slope: '가파른 오르막', text: '능선 끝 바위까지 오르는 길입니다. 바람이 세니 겉옷을 챙겨 주세요.', image: tall('walk-rock') },
    ],
  },
  moments: [
    { text: '객실마다 드립 도구와 전기 주전자', image: tall('still-kettle') },
    { text: '해 뜨기 전 산책에는 문 옆 손전등', image: tall('still-dew') },
    { text: '바람이 센 너럭바위 코스에는 겉옷', image: tall('still-blanket') },
    { text: '이끼 개울길에는 미끄럼 방지 신발', image: tall('still-boots') },
  ],
  forest: {
    title: '한자리에서 본 숲의 사계절',
    images: { spring: wide('forest-spring'), summer: wide('forest-summer'), autumn: wide('forest-autumn'), winter: wide('forest-winter') },
  },
  hours: { checkIn: '15:00', checkOut: '11:00' },
  extras: [
    { id: 'firewood', name: '장작 한 다발', note: '저녁에 쓸 장작을 난로 옆에 준비합니다.', price: 15000, per: 'stay', checkOut: '' },
    { id: 'basket', name: '아침 바구니', note: '빵과 과일, 원두를 전날 저녁 문 앞에 놓아 드립니다.', price: 16000, per: 'person', checkOut: '' },
    { id: 'late', name: '늦은 퇴실', note: '퇴실 시간을 오전 11시에서 오후 1시로 연장합니다.', price: 40000, per: 'stay', checkOut: '13:00' },
  ],
  bookableMonths: 4,
  house: [
    { title: '난로와 불', text: '불은 방 안의 난로에서만 피워 주세요. 야외에서 불을 쓸 수 있는 날짜와 장소는 입실할 때 안내합니다.' },
    { title: '산책', text: '일출 전 산책에는 문 옆에 걸린 손전등을 챙겨 주세요.' },
    { title: '취사와 장보기', text: '객실마다 작은 부엌과 냄비, 그릇이 있습니다. 가게가 멀어 식재료는 미리 준비해 오시는 편이 좋습니다.' },
    { title: '조용한 시간', text: '밤 10시부터는 야외에서 목소리를 낮춰 주세요.' },
    { title: '쓰레기', text: '야생동물이 접근하지 않도록 쓰레기는 객실 안 쓰레기통에 버려 주세요.' },
  ],
  refund: [
    { when: '입실 ○일 전까지', rule: '전액 환불' },
    { when: '이후', rule: '숙소 환불 기준 적용' },
  ],
  location: {
    title: '마지막 1km는\n자갈길입니다',
    address: '○○도 ○○군 ○○면 전나무길 12',
    image: wide('road'),
    mapUrl: '',
    guides: [
      { title: '자가용', text: '○○ 나들목에서 약 25분 걸립니다. 마지막 1km는 자갈길이니 서행해 주세요.' },
      { title: '대중교통', text: '○○ 터미널에서 내린 뒤 전화 주시면 택시를 불러 드립니다.' },
      { title: '늦게 도착할 때', text: '숲길에 가로등이 없어 해 지기 전 도착을 권합니다. 늦게 오시면 입구까지 마중 나갑니다.' },
      { title: '주차', text: '각 오두막 앞에 차량 한 대를 주차할 수 있습니다.' },
    ],
  },
  bank: { bank: '○○은행', account: '000-000-000000', holder: '듀포인트(견본)' },
  contact: { phone: '010-0000-0000', hours: '오전 9시 – 오후 8시', email: '', owner: '홍길동', businessNumber: '000-00-00000', lodgingNumber: '' },
}

const week = (weekdays: number, friday: number, saturday: number): RoomInput['rates'] =>
  [weekdays, weekdays, weekdays, weekdays, weekdays, friday, saturday].map((price, day) => ({ day: String(day), open: true, price }))

const photos = (id: string, ...names: string[]) => names.map((name) => wide(`${id}-${name}`))
const common = ['작은 부엌과 그릇', '드립 도구와 전기 주전자', '난로', '바닥 난방', '손전등', '수건']

/** 오두막. slug 는 주소(/rooms/fir)에 쓴다. */
export const rooms: (RoomInput & { slug: string })[] = [
  {
    slug: 'fir',
    name: 'Fir',
    tagline: '전나무 숲을 마주한 창가 침대',
    size: '26㎡',
    view: '동쪽, 전나무 숲',
    photos: photos('fir', 'out', 'bed', 'stove', 'bath'),
    beds: [{ name: '퀸 침대 1개', note: '창가' }],
    facilities: common,
    notes: ['침실과 주방이 한 공간에 있습니다.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(210000, 240000, 290000),
    active: true,
  },
  {
    slug: 'creek',
    name: 'Creek',
    tagline: '개울을 바라보는 돌 욕조와 나무 마루',
    size: '38㎡',
    view: '남쪽, 개울',
    photos: photos('creek', 'out', 'bed', 'table', 'bath'),
    beds: [
      { name: '퀸 침대 1개', note: '2인용' },
      { name: '바닥 이부자리', note: '3인 투숙 시 제공' },
    ],
    facilities: ['물가를 보는 돌 욕조', '물 쪽으로 난 나무 마루', ...common],
    notes: ['개울이 가까워 밤에도 물소리가 들립니다.', '마루에서는 아이 곁을 지켜 주세요.'],
    basePeople: 2, maxPeople: 3, extraPrice: 40000, minNights: 1, maxNights: 14,
    rates: week(270000, 300000, 360000),
    active: true,
  },
  {
    slug: 'ridge',
    name: 'Ridge',
    tagline: '거실과 침실을 층별로 나눈 복층 오두막',
    size: '56㎡',
    view: '동쪽, 겹친 능선',
    photos: photos('ridge', 'out', 'living', 'bed', 'bath'),
    beds: [
      { name: '2층 퀸 침대 1개', note: '지붕 아래' },
      { name: '1층 소파 침대', note: '3인 이상 투숙 시 준비' },
    ],
    facilities: ['거실과 침실이 나뉜 두 층', '능선을 보는 욕조', ...common],
    notes: ['주차 공간에서 오두막까지 돌계단을 올라야 합니다.', '침실로 올라가는 계단이 가파릅니다.'],
    basePeople: 2, maxPeople: 4, extraPrice: 40000, minNights: 1, maxNights: 14,
    rates: week(340000, 380000, 450000),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'arrival', label: '도착 예정 시간', kind: 'choice', options: ['오후 3–5시', '오후 5–7시', '오후 7시 이후'], required: true },
  { id: 'car', label: '교통편', kind: 'choice', options: ['차', '버스와 택시'], required: false },
]
