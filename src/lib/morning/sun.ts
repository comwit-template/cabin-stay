import type { Day } from '@/lib/booking'

/**
 * 해 뜨는 시각. 날짜와 위도·경도로만 계산하고 인터넷에 묻지 않는다.
 * 미국 해양대기청(NOAA)의 태양 위치 식을 쓴다. 평지 지평선 기준이라 산에 가리면 실제로는 더 늦게 보인다.
 *
 * 결과는 한국 시각으로 0시부터 센 분이다. 보는 사람의 시간대를 쓰지 않는다.
 */
export type Place = { latitude: number; longitude: number }
/** 0시부터 센 분 */
export type Minute = number

/** 해의 윗가장자리가 지평선에 닿을 때. 대기 굴절과 해의 크기를 넣은 각도 */
const SUNRISE = 90.833
/** 시민박명이 시작할 때. 이때부터 손전등 없이도 길이 보인다. */
const DAWN = 96
const KST = 9 * 60

const sin = (degree: number) => Math.sin((degree * Math.PI) / 180)
const cos = (degree: number) => Math.cos((degree * Math.PI) / 180)
const tan = (degree: number) => Math.tan((degree * Math.PI) / 180)
const angle = (radian: number) => (radian * 180) / Math.PI

/** 그 순간의 균시차(분)와 태양 적위(도) */
function sunAt(time: number): { equation: number; declination: number } {
  const century = (time / 86_400_000 + 2440587.5 - 2451545) / 36525
  const longitude = (280.46646 + century * (36000.76983 + century * 0.0003032)) % 360
  const anomaly = 357.52911 + century * (35999.05029 - 0.0001537 * century)
  const eccentricity = 0.016708634 - century * (0.000042037 + 0.0000001267 * century)
  const center =
    sin(anomaly) * (1.914602 - century * (0.004817 + 0.000014 * century)) + sin(2 * anomaly) * (0.019993 - 0.000101 * century) + sin(3 * anomaly) * 0.000289
  const node = 125.04 - 1934.136 * century
  const apparent = longitude + center - 0.00569 - 0.00478 * sin(node)
  const tilt = 23 + (26 + (21.448 - century * (46.815 + century * (0.00059 - century * 0.001813))) / 60) / 60 + 0.00256 * cos(node)
  const y = tan(tilt / 2) ** 2
  const equation =
    4 * angle(y * sin(2 * longitude) - 2 * eccentricity * sin(anomaly) + 4 * eccentricity * y * sin(anomaly) * cos(2 * longitude) - 0.5 * y * y * sin(4 * longitude) - 1.25 * eccentricity ** 2 * sin(2 * anomaly))
  return { equation, declination: angle(Math.asin(sin(tilt) * sin(apparent))) }
}

/** 해가 떠오르며 그 각도를 지나는 시각. 반올림하지 않은 분 */
function risingAt(day: Day, { latitude, longitude }: Place, zenith: number): number {
  const midnight = Date.parse(`${day}T00:00:00Z`)
  // 한국의 아침은 세계 표준시로 전날 밤이라 0보다 작게 나온다.
  let utc = -3 * 60
  // 해 뜨는 순간의 태양 위치로 두 번 다시 계산하면 초 단위까지 맞는다.
  for (let turn = 0; turn < 3; turn += 1) {
    const { equation, declination } = sunAt(midnight + utc * 60_000)
    const hour = angle(Math.acos(cos(zenith) / (cos(latitude) * cos(declination)) - tan(latitude) * tan(declination)))
    utc = 720 - 4 * longitude - equation - 4 * hour
  }
  return utc + KST
}

/** 해 뜨는 시각. ('2026-12-27', 서울) → 465 (07:45) */
export const sunriseAt = (day: Day, place: Place): Minute => Math.round(risingAt(day, place, SUNRISE))
/** 길이 보이기 시작하는 시각. 이보다 일찍 나서면 손전등이 필요하다. */
export const dawnAt = (day: Day, place: Place): Minute => Math.round(risingAt(day, place, DAWN))

const two = (value: number) => String(value).padStart(2, '0')
/** 459 → 07:39 */
export const clock = (minute: Minute): string => `${two(Math.floor(minute / 60))}:${two(minute % 60)}`
