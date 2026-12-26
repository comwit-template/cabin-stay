'use client'

import type { RoomNights } from '@/lib/booking'
import { CalendarBones, pageTitle, StayCalendar } from '@/services/app/_components'
import type { Draft } from './use-draft'

export function DateStep({ draft, nights, today }: { draft: Draft; nights: RoomNights[] | null; today: string | null }) {
  const { start, end, go } = draft
  return (
    <>
      <h1 className={pageTitle}>{start && !end ? '퇴실일 선택' : '입실일 선택'}</h1>
      <p className="mt-2 mb-6 text-body text-soft-foreground lg:mb-8">날짜별 1박 최저 요금 (만 원 단위)</p>
      {nights && today ? (
        <StayCalendar stacked rooms={nights} today={today} value={{ start, end }} onChange={(pick) => go({ in: pick.start, out: pick.end })} />
      ) : (
        <CalendarBones />
      )}
    </>
  )
}
