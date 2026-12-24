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
    title: '창은\n하나면 돼요',
    text: '전나무 숲에 검게 그을린 나무로 작은 오두막을 세 채 지었어요. 벽마다 창을 내는 대신 방마다 가장 좋은 쪽으로 큰 창을 하나씩만 냈어요.',
  },
  morning: {
    title: '묵는 날의 아침',
    latitude: 37.73,
    longitude: 128.59,
    wait: 10,
    note: '날짜와 위치로 계산한 시각이에요. 산에 가려 해가 더 늦게 보일 수 있어요.',
    closed: '걸을 수 없는 길이 있는 날은 입실할 때 알려 드려요.',
    walks: [
      { name: '전나무길', minutes: 15, slope: '평지', text: '오두막 앞에서 바로 시작해요. 굵은 전나무 사이로 난 흙길이라 처음 걷기 좋아요.', image: tall('walk-fir') },
      { name: '이끼 개울길', minutes: 25, slope: '디딤돌과 흙길', text: '개울을 따라 디딤돌을 밟고 걸어요. 돌에 이끼가 많아 바닥이 미끄럽지 않은 신발이 좋아요.', image: tall('walk-moss') },
      { name: '낙엽송 언덕', minutes: 40, slope: '완만한 오르막', text: '숲을 벗어나 마른 풀밭을 올라요. 동쪽이 트여 있어 앉아서 기다리기 좋아요.', image: tall('walk-larch') },
      { name: '너럭바위', minutes: 60, slope: '가파른 오르막', text: '능선 끝의 넓은 바위까지 올라가요. 바람이 세니 겉옷을 하나 더 챙겨 주세요.', image: tall('walk-rock') },
    ],
  },
  moments: [
    { text: '난로 위에 주전자를 올려 두고', image: tall('still-kettle') },
    { text: '유리 바깥에 맺힌 이슬을 보다가', image: tall('still-dew') },
    { text: '담요를 하나 두르고', image: tall('still-blanket') },
    { text: '젖어도 되는 신발을 신어요', image: tall('still-boots') },
  ],
  forest: {
    title: '언제 와도\n같은 자리의 숲',
    images: { spring: wide('forest-spring'), summer: wide('forest-summer'), autumn: wide('forest-autumn'), winter: wide('forest-winter') },
  },
  hours: { checkIn: '15:00', checkOut: '11:00' },
  extras: [
    { id: 'firewood', name: '장작 한 다발', note: '저녁 내내 땔 만큼 난로 옆에 쌓아 둘게요', price: 15000, per: 'stay', checkOut: '' },
    { id: 'basket', name: '아침 바구니', note: '빵과 과일, 원두를 전날 저녁 문 앞에 둘게요', price: 16000, per: 'person', checkOut: '' },
    { id: 'late', name: '늦은 퇴실', note: '오후 1시까지 천천히 계세요', price: 40000, per: 'stay', checkOut: '13:00' },
  ],
  bookableMonths: 4,
  house: [
    { title: '난로와 불', text: '불은 방 안의 난로에서만 피워 주세요. 밖에서 불을 쓸 수 있는 자리와 날은 입실할 때 알려 드려요.' },
    { title: '산책', text: '해 뜨기 전에는 숲이 캄캄해요. 손전등은 문 옆에 걸려 있으니 들고 나가세요.' },
    { title: '먹을 것', text: '방마다 작은 부엌과 냄비, 그릇이 있어요. 가까운 가게가 멀어서 장은 미리 봐 오시는 게 편해요.' },
    { title: '조용한 시간', text: '숲에서는 소리가 멀리 가요. 밤 10시부터는 밖에서 목소리를 낮춰 주세요.' },
    { title: '쓰레기', text: '산짐승이 뒤질 수 있어 밖에 두지 말고 방 안의 통에 넣어 주세요.' },
  ],
  refund: [
    { when: '입실 ○일 전까지', rule: '모두 돌려드려요 (견본)' },
    { when: '그 뒤', rule: '숙소가 정한 기준으로 돌려드려요 (견본)' },
  ],
  location: {
    title: '포장길이 끝나고\n조금 더',
    address: '○○도 ○○군 ○○면 전나무길 12 (견본 주소)',
    image: wide('road'),
    mapUrl: '',
    guides: [
      { title: '차로', text: '○○ 나들목에서 25분쯤 걸려요. 마지막 1km는 자갈길이라 천천히 올라와 주세요.' },
      { title: '버스로', text: '○○ 터미널에 내려 전화 주시면 택시를 불러 드려요.' },
      { title: '늦게 도착할 때', text: '숲길에 가로등이 없어요. 해가 지기 전에 오시는 게 편하고, 늦으면 입구까지 마중 나갈게요.' },
      { title: '주차', text: '오두막마다 한 대씩 문 앞에 세울 수 있어요.' },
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
    tagline: '침대 옆이 바로 전나무 숲이에요',
    size: '26㎡',
    view: '동쪽, 전나무 숲',
    photos: photos('fir', 'out', 'bed', 'stove', 'bath'),
    beds: [{ name: '퀸 침대 하나', note: '창에 붙어 있어요' }],
    facilities: common,
    notes: ['방이 하나로 이어져 있어요.'],
    basePeople: 2, maxPeople: 2, extraPrice: 0, minNights: 1, maxNights: 14,
    rates: week(210000, 240000, 290000),
    active: true,
  },
  {
    slug: 'creek',
    name: 'Creek',
    tagline: '물소리를 들으며 욕조에 앉는 집',
    size: '38㎡',
    view: '남쪽, 개울',
    photos: photos('creek', 'out', 'bed', 'table', 'bath'),
    beds: [
      { name: '퀸 침대 하나', note: '둘이 넉넉히' },
      { name: '바닥 이부자리', note: '세 분일 때 펴 드려요' },
    ],
    facilities: ['물가를 보는 돌 욕조', '물 쪽으로 난 나무 마루', ...common],
    notes: ['개울이 가까워 밤에도 물소리가 들려요.', '아이와 오시면 마루에서 눈을 떼지 말아 주세요.'],
    basePeople: 2, maxPeople: 3, extraPrice: 40000, minNights: 1, maxNights: 14,
    rates: week(270000, 300000, 360000),
    active: true,
  },
  {
    slug: 'ridge',
    name: 'Ridge',
    tagline: '가장 높은 자리에서 능선을 봐요',
    size: '56㎡',
    view: '동쪽, 겹친 능선',
    photos: photos('ridge', 'out', 'living', 'bed', 'bath'),
    beds: [
      { name: '2층 퀸 침대 하나', note: '지붕 아래' },
      { name: '1층 소파 침대', note: '세 분부터 펴 드려요' },
    ],
    facilities: ['거실과 침실이 나뉜 두 층', '능선을 보는 욕조', ...common],
    notes: ['주차한 자리에서 돌계단을 올라와야 해요.', '2층 계단이 가팔라요.'],
    basePeople: 2, maxPeople: 4, extraPrice: 40000, minNights: 1, maxNights: 14,
    rates: week(340000, 380000, 450000),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'arrival', label: '언제쯤 도착하세요?', kind: 'choice', options: ['오후 3–5시', '오후 5–7시', '7시 넘어서'], required: true },
  { id: 'car', label: '무엇을 타고 오세요?', kind: 'choice', options: ['차', '버스와 택시'], required: false },
]
