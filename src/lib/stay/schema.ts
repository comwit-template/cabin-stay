import { z } from 'zod'
import { isDay } from '@/lib/booking/day'
import { formatPhone, isPhone } from '@/lib/booking/phone'

/**
 * 화면, 관리자 입력, DB, 견본이 함께 쓰는 내용의 모양과 입력 한도.
 * 새 칸은 여기에 먼저 더하고 관리자 입력 화면과 견본(`src/lib/sample-stay`)을 함께 고친다.
 */
const text = (max: number, name: string) =>
  z.string().trim().min(1, `${name} 칸을 채워 주세요.`).max(max, `${name} 칸은 ${max}자까지 쓸 수 있어요.`)
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 쓸 수 있어요.`)
const link = z
  .string()
  .trim()
  .max(500)
  .refine((value) => !value || value.startsWith('https://'), 'https:// 로 시작하는 주소를 넣어 주세요.')
const time = z.string().regex(/^\d{2}:\d{2}$/, '시간을 골라 주세요.')
const won = z.number().int('숫자로 적어 주세요.').min(0, '0보다 큰 값을 적어 주세요.').max(100_000_000)

export const imageSchema = z.object({
  url: z.string().min(1).max(500),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).optional(),
})
export const SEASONS = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' } as const
const seasons = <T extends z.ZodType>(value: T) => z.object({ spring: value, summer: value, autumn: value, winter: value })
const guides = (max: number) =>
  z.array(z.object({ title: text(30, '제목'), text: text(300, '내용') })).max(max)

/** 숙소 정보와 첫 화면. 한 벌만 있어서 JSON 하나로 저장한다. */
export const staySchema = z.object({
  name: text(30, '숙소 이름'),
  /** 하단과 검색에 함께 쓰는 한글 이름 */
  nameKo: optional(30),
  /** 첫 화면. 고른 밤의 철에 맞는 창 사진이 나온다. 이름과 날짜는 사진 왼쪽(휴대폰은 아래)의 어두운 벽에 놓인다. */
  hero: z.object({ tagline: text(40, '한 줄 소개'), windows: seasons(z.object({ image: imageSchema, mobileImage: imageSchema })) }),
  intro: z.object({ title: text(60, '소개 제목'), text: text(300, '소개') }),
  /** 묵는 날의 아침. 이 자리와 길의 걸리는 시간으로 나설 시각을 계산한다(`src/lib/morning`). */
  morning: z.object({
    title: text(40, '제목'),
    /** 시각을 한국 시각으로만 다루므로 한국 안의 값만 받는다. */
    latitude: z.number('위도를 숫자로 적어 주세요.').min(33, '한국 안의 위도(33~39)를 적어 주세요.').max(39, '한국 안의 위도(33~39)를 적어 주세요.'),
    longitude: z.number('경도를 숫자로 적어 주세요.').min(124, '한국 안의 경도(124~132)를 적어 주세요.').max(132, '한국 안의 경도(124~132)를 적어 주세요.'),
    /** 해가 뜨기 몇 분 전에 닿을지 */
    wait: z.number().int().min(0).max(60, '60분까지 정할 수 있어요.'),
    /** 계산한 시각이라 다를 수 있다는 안내 */
    note: text(160, '시각 안내'),
    /** 길이 막히는 날의 기준. 운영하는 분이 정해 적는다. 비우면 안 보인다. */
    closed: optional(200),
    walks: z
      .array(
        z.object({
          name: text(20, '길 이름'),
          minutes: z.number().int('걸리는 시간을 분으로 적어 주세요.').min(1, '걸리는 시간을 분으로 적어 주세요.').max(180, '180분까지 정할 수 있어요.'),
          slope: text(20, '길의 모양'),
          text: text(200, '소개'),
          image: imageSchema,
        }),
      )
      .max(6, '여섯 길까지 넣을 수 있어요.'),
  }),
  moments: z.array(z.object({ text: text(40, '글'), image: imageSchema })).max(6, '여섯 장까지 넣을 수 있어요.'),
  /** 같은 자리에서 찍은 네 철의 숲. 구도가 같아야 이어진 한 장처럼 보인다. */
  forest: z.object({ title: text(60, '제목'), images: seasons(imageSchema) }),
  hours: z.object({ checkIn: time, checkOut: time }),
  /** 예약에 더하는 것. checkOut 을 정하면 그것을 고른 손님의 나가는 시각이 바뀐다. */
  extras: z
    .array(
      z.object({
        id: z.string().min(1).max(60),
        name: text(30, '이름'),
        note: optional(80),
        price: won,
        per: z.enum(['stay', 'night', 'person']),
        checkOut: time.or(z.literal('')),
      }),
    )
    .max(8, '여덟 가지까지 넣을 수 있어요.'),
  /** 오늘부터 몇 달 뒤까지 예약을 받는지 */
  bookableMonths: z.number().int().min(1, '한 달부터 정할 수 있어요.').max(12, '열두 달까지 정할 수 있어요.'),
  house: guides(12),
  refund: z.array(z.object({ when: text(30, '때'), rule: text(60, '규정') })).max(8),
  location: z.object({
    title: text(60, '제목'),
    address: text(100, '주소'),
    image: imageSchema,
    mapUrl: link,
    guides: guides(6),
  }),
  bank: z.object({ bank: text(20, '은행'), account: text(40, '계좌번호'), holder: text(30, '예금주') }),
  contact: z.object({
    phone: text(20, '전화'),
    hours: optional(60),
    email: optional(80),
    owner: optional(20),
    businessNumber: optional(20),
    lodgingNumber: optional(40),
  }),
})

const weekRates = z
  .array(z.object({ day: z.string().regex(/^[0-6]$/), open: z.boolean(), price: won }))
  .length(7, '요일마다 가격을 정해 주세요.')
  .refine((rates) => rates.every((rate, index) => rate.day === String(index)), '요일마다 가격을 정해 주세요.')
  .refine((rates) => rates.every((rate) => !rate.open || rate.price > 0), '여는 요일에는 가격을 적어 주세요.')

/** 오두막 하나. 값과 규칙은 칸으로, 소개와 사진은 JSON 으로 저장한다. */
export const roomSchema = z
  .object({
    name: text(20, '이름'),
    tagline: text(60, '한 줄 소개'),
    size: text(20, '크기'),
    view: text(30, '창 방향'),
    photos: z.array(imageSchema).min(1, '사진을 한 장 넘게 넣어 주세요.').max(20, '사진은 20장까지 넣을 수 있어요.'),
    beds: z.array(z.object({ name: text(30, '잠자리'), note: optional(40) })).min(1, '잠자리를 적어 주세요.').max(8),
    facilities: z.array(text(30, '시설')).max(24),
    notes: z.array(text(160, '안내')).max(8),
    basePeople: z.number().int().min(1, '기준 인원을 적어 주세요.').max(30),
    maxPeople: z.number().int().min(1).max(30),
    extraPrice: won,
    minNights: z.number().int().min(1, '1박부터 정할 수 있어요.').max(30),
    maxNights: z.number().int().min(1).max(60),
    rates: weekRates,
    active: z.boolean(),
  })
  .refine((room) => room.maxPeople >= room.basePeople, { path: ['maxPeople'], error: '최대 인원은 기준 인원보다 적을 수 없어요.' })
  .refine((room) => room.maxNights >= room.minNights, { path: ['maxNights'], error: '최대 숙박일은 최소 숙박일보다 짧을 수 없어요.' })

/** 예약할 때 더 묻는 것. 업종마다 다르므로 코드가 아니라 표에 둔다. */
export const questionSchema = z
  .object({
    label: text(40, '질문'),
    kind: z.enum(['choice', 'text']),
    options: z.array(text(30, '고를 것')).max(10),
    required: z.boolean(),
  })
  .refine((value) => value.kind === 'text' || value.options.length > 1, {
    path: ['options'],
    error: '고를 것을 둘 넘게 적어 주세요.',
  })
export const questionsSchema = z.array(questionSchema.and(z.object({ id: z.string().max(60).nullable() }))).max(8)

export const BOOKING_STATUS = { requested: '신청', confirmed: '확정', cancelled: '취소', done: '이용 완료' } as const
export const bookingStatus = z.enum(['requested', 'confirmed', 'cancelled', 'done'])

const day = z.string().refine(isDay, '날짜를 골라 주세요.')
export const phoneSchema = z
  .string()
  .transform(formatPhone)
  .refine(isPhone, '전화번호를 확인해 주세요.')

export const bookingSchema = z.object({
  roomId: z.string().min(1).max(60),
  start: day,
  end: day,
  people: z.number().int(),
  name: text(20, '이름'),
  phone: phoneSchema,
  memo: optional(300),
  /** 더하기로 고른 것의 id */
  extras: z.array(z.string().max(60)).max(8),
  answers: z.record(z.string().max(60), z.string().trim().max(200)),
  /** 손님이 본 값. 그 사이 값이 바뀌었으면 신청을 받지 않고 다시 보여 준다. */
  total: z.number().int(),
  agreed: z.literal(true, '개인정보 수집과 이용에 동의해 주세요.'),
})
/** 관리자가 바꿀 수 있는 상태. 첫 번째가 다음에 할 일이다. */
export const STATUS_MOVES: Record<keyof typeof BOOKING_STATUS, (keyof typeof BOOKING_STATUS)[]> = {
  requested: ['confirmed', 'cancelled'],
  confirmed: ['done', 'cancelled'],
  done: ['confirmed'],
  cancelled: ['requested'],
}
