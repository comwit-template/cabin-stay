'use client'

import { useMemo } from 'react'
import type { Room } from '@/lib/stay'
import { CalendarBones, sectionTitle, StayCalendar, useNights, type StayPick } from '@/services/app/_components'

export function RoomDates({ room, pick, onPick }: { room: Room; pick: StayPick; onPick(pick: StayPick): void }) {
  const rooms = useMemo(() => [room], [room])
  const { today, nights, failed } = useNights(rooms)
  return (
    <section id="dates" className="scroll-mt-20 border-t border-border pt-10 sm:pt-14">
      <h2 className={sectionTitle}>숙박일 선택</h2>
      <p aria-live="polite" className="mt-2 mb-6 text-body text-soft-foreground">
        {pick.start && !pick.end ? '퇴실일을 선택해 주세요.' : pick.end ? '다른 입실일을 선택하면 숙박 일정을 새로 정할 수 있습니다.' : room.minNights > 1 ? `입실일을 선택해 주세요. ${room.minNights}박부터 예약 가능합니다.` : '입실일을 선택해 주세요.'}
      </p>
      {failed ? <p role="alert" className="text-body text-destructive">{failed}</p> : null}
      {today && nights ? <StayCalendar rooms={nights} today={today} value={pick} onChange={onPick} /> : failed ? null : <CalendarBones />}
    </section>
  )
}
