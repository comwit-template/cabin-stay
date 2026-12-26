'use client'

import Link from 'next/link'
import { dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { BOOKING_STATUS, clockLabel, LEAVE_AT, won, type Booking, type Room, type Stay } from '@/lib/stay'
import { sunrises } from '@/lib/morning'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

const HEADS: Record<Booking['status'], { title: string; text: string }> = {
  requested: { title: '예약 확정 대기', text: '예약 신청을 접수했습니다. 숙소에서 예약을 확정하면 전화나 문자로 안내드립니다.' },
  confirmed: { title: '예약 확정', text: '아래 계좌로 숙박 요금을 입금해 주세요. 취소는 숙소에 전화로 문의해 주세요.' },
  cancelled: { title: '예약 취소 완료', text: '다른 날짜로 예약하려면 새로 신청해 주세요.' },
  done: { title: '이용 완료', text: '숙박 일정과 요금 내역입니다.' },
}

export function BookingCard({ booking: item, stay, room }: { booking: Booking; stay: Stay; room?: Room }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const head = HEADS[item.status]
  const live = item.status === 'requested' || item.status === 'confirmed'
  const rows = [
    ['예약번호', item.code],
    ['입실', `${dayLabel(item.start)} ${clockLabel(stay.hours.checkIn)}부터`],
    ['퇴실', `${dayLabel(item.end)} ${item.answers.find(({ label }) => label === LEAVE_AT)?.value ?? clockLabel(stay.hours.checkOut)}까지`],
    ['일출 시각', sunrises(item.start, item.end, stay)],
    ['오두막', `${item.roomName}, ${item.people}명`],
    ['예약자', `${item.name} · ${item.phone}`],
    ...item.answers.filter(({ label }) => label !== LEAVE_AT).map(({ label, value }) => [label, value]),
    ...(item.memo ? [['요청 사항', item.memo]] : []),
  ]
  return (
    <div className={cn(container, 'grid gap-10 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-[1fr_26rem] lg:gap-20')}>
      <div>
        <h1 className={pageTitle}>{sampleSite ? `예약 체험 · ${item.status === 'requested' ? '확정 대기' : BOOKING_STATUS[item.status]}` : head.title}</h1>
        <p className="mt-2 text-body text-soft-foreground">{sampleSite ? '이 브라우저에만 저장한 내역입니다.' : head.text}</p>
        {sampleSite ? <p className="mt-5 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">숙소에 신청을 보내지 않았습니다. 실제 예약이나 결제는 없으며 확정 연락도 오지 않습니다.</p> : null}
        <dl className="mt-7 divide-y divide-border border-y border-border">
          {rows.map(([name, value]) => (
            <div key={name} className="grid gap-0.5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-label text-muted-foreground">{name}</dt>
              <dd className={cn('text-body whitespace-pre-line', name === '예약번호' && 'font-semibold tracking-wider')}>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-12 bg-card px-5" onClick={() => booking.actions.show(null)}>다른 예약 찾기</Button>
          {item.status === 'requested' ? (
            <Button type="button" variant="ghost" className="h-12 px-5 text-destructive" disabled={booking.busy} onClick={() => booking.actions.cancel(item).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}>신청 취소</Button>
          ) : null}
          {live ? null : <Button asChild className="h-12 px-5"><Link href="/reserve">다시 예약하기</Link></Button>}
        </div>
      </div>
      <aside className="self-start bg-card">
        {room ? <Photo image={room.photos[1] ?? room.photos[0]} alt={`${room.name}`} sizes="(min-width: 1024px) 416px, 100vw" className="aspect-[3/2] w-full" /> : null}
        <div className="p-6 sm:p-7">
          <h2 className="font-display text-[1.25rem]">숙박 요금</h2>
          <dl className="mt-4 space-y-2 text-body">
            {item.lines.map(({ label, amount }) => (
              <div key={label} className="flex justify-between gap-4"><dt className="text-soft-foreground">{label}</dt><dd className="tabular-nums">{won(amount)}</dd></div>
            ))}
            <div className="flex items-baseline justify-between border-t border-border pt-3"><dt>총액</dt><dd className="font-display text-[1.375rem] font-light">{won(item.total)}</dd></div>
          </dl>
          {live && !sampleSite ? (
            <>
              <h2 className="mt-8 font-display text-[1.25rem]">입금 계좌</h2>
              <p className="mt-2 text-body tabular-nums">{stay.bank.bank} {stay.bank.account}</p>
              <p className="text-label text-muted-foreground">{stay.bank.holder}{item.status === 'requested' ? ' · 예약 확정 후 입금해 주세요' : ''}</p>
            </>
          ) : null}
        </div>
      </aside>
    </div>
  )
}
