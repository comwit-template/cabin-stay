'use client'

import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'
import { useStay } from '@/services/app/state/stay'
import { BookingCard } from './booking-card'
import { FindForm } from './find-form'
import { RecentList } from './recent-list'

export default function BookingPage() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const booking = useBooking((state) => ({ shown: state.shown }))
  if (!stay.view.data) return null
  if (booking.shown) return <BookingCard booking={booking.shown} stay={stay.view.data.stay} room={stay.view.data.rooms.find(({ id }) => id === booking.shown!.roomId)} />
  const still = stay.view.data.stay.moments[1] ?? stay.view.data.stay.moments[0]
  return (
    <div className={cn(container, 'grid gap-12 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-[26rem_1fr] lg:gap-20')}>
      <div>
        <h1 className={pageTitle}>예약 확인</h1>
        <p className="mt-2 text-body text-soft-foreground">{sampleSite ? '이 브라우저에서 체험한 내역만 조회할 수 있습니다. 체험 시 사용한 예약번호와 전화번호를 입력해 주세요.' : '예약번호와 신청할 때 입력한 전화번호로 조회합니다.'}</p>
        <FindForm />
      </div>
      <RecentList>
        {still ? <Photo image={still.image} alt="" sizes="400px" className="aspect-[4/5] w-full max-w-[25rem] justify-self-end max-lg:hidden" /> : null}
      </RecentList>
    </div>
  )
}
