'use client'

import { useMemo } from 'react'
import { arrivalOffers, arrivalNights, type Day, type Night, type RoomNights } from '@/lib/booking'
import type { Room } from '@/lib/stay'
import { useBooking } from '@/services/app/state/booking'

/** 오두막 하나의 규칙과 밤 */
export type RoomCalendar = RoomNights & { id: string }

/** 달력을 오두막의 규칙과 묶는다. 오늘 날짜가 필요해 브라우저에서 읽으므로 처음에는 null 이다. */
export function useNights(rooms: Room[]) {
  const booking = useBooking((state) => ({ calendar: state.calendar.load() }))
  const { data, isError, error } = booking.calendar
  const nights = useMemo<RoomCalendar[] | null>(
    () => (data ? rooms.flatMap((room) => (data.rooms[room.id] ? [{ id: room.id, rule: room, nights: data.rooms[room.id] }] : [])) : null),
    [data, rooms],
  )
  return { today: data?.today ?? null, nights, failed: isError ? (error ?? '예약 일정을 불러오지 못했습니다.') : null }
}

/**
 * 밤 하나를 고르는 화면의 값. 고르기 전에는 가장 가까운 빈 밤이다.
 * 해 뜨는 시각은 예약과 상관없이 볼 수 있으므로 찬 밤이나 아직 예약을 받지 않는 밤도 고를 수 있다.
 */
export function useNight(rooms: Room[], picked: Day | null) {
  const { today, nights, failed } = useNights(rooms)
  const arrivals = useMemo<Night[]>(() => (nights && today ? arrivalNights(nights, today) : []), [nights, today])
  const night = picked && today && picked >= today ? picked : (arrivals.find(({ state }) => state === 'open')?.day ?? today)
  const state = arrivals.find(({ day }) => day === night)?.state ?? null
  const offers = nights && today && night ? arrivalOffers(nights, night, today) : []
  const best = offers[0]
  const open = state === 'open'
  return {
    today, nights, failed, night, offers, best,
    /** 그 밤에 들어올 수 있는지 */
    open,
    /** 들어올 수 없는 까닭. 들어올 수 있거나 아직 읽는 중이면 null */
    closed: !night || !nights || open ? null : state ? '예약 마감' : '예약 기간 전',
    reserveHref: best ? `/reserve?in=${best.start}&out=${best.end}&step=room` : '/reserve',
  }
}
