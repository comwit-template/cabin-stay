'use client'

import { ChevronRightIcon } from '@comwit/ui/icons'
import { dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { BOOKING_STATUS } from '@/lib/stay'
import { sectionTitle } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

/** 견본에서만 보인다. 실제 사이트에서는 예약번호로만 찾는다. 신청한 것이 없으면 children 을 놓는다. */
export function RecentList({ children }: { children: React.ReactNode }) {
  const booking = useBooking((state) => ({ recent: state.recent.load(), actions: state.actions }))
  if (!booking.recent.data.length) return children
  return (
    <section>
      <h2 className={sectionTitle}>최근 예약 체험 내역</h2>
      <p className="mt-2 text-label text-muted-foreground">이 브라우저에만 저장한 내역입니다.</p>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {booking.recent.data.map((item) => (
          <li key={item.id}>
            <Button type="button" variant="plain" size="none" onClick={() => booking.actions.show(item)} className="flex w-full items-center gap-5 py-4 text-left">
              <span className="font-display text-title-lg font-normal">{item.roomName}</span>
              <span className="min-w-0 flex-1 text-label text-soft-foreground">{dayLabel(item.start)}, {item.nights}박</span>
              <span className="text-label">{item.status === 'requested' ? '확정 대기' : BOOKING_STATUS[item.status]}</span>
              <ChevronRightIcon className="size-5 text-muted-foreground" />
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
