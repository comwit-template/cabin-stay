'use client'

import Link from 'next/link'
import { dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { sampleSite } from '@/lib/site-mode'
import { clockLabel, LEAVE_AT, won, type Booking, type Room, type Stay } from '@/lib/stay'
import { sunrises } from '@/lib/morning'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

const HEADS: Record<Booking['status'], { title: string; text: string }> = {
  requested: { title: '신청이 들어갔어요', text: '숙소에서 확인하고 있어요. 확정되면 적어 주신 번호로 알려드려요.' },
  confirmed: { title: '예약이 확정됐어요', text: '아래 계좌로 묵는 값을 보내 주시면 준비를 마칠게요.' },
  cancelled: { title: '취소된 예약이에요', text: '다른 날짜가 필요하면 다시 골라 주세요.' },
  done: { title: '잘 다녀가셨나요?', text: '묵어 주셔서 고마워요.' },
}

export function BookingCard({ booking: item, stay, room }: { booking: Booking; stay: Stay; room?: Room }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const head = HEADS[item.status]
  const live = item.status === 'requested' || item.status === 'confirmed'
  const rows = [
    ['예약번호', item.code],
    ['입실', `${dayLabel(item.start)} ${clockLabel(stay.hours.checkIn)}부터`],
    ['퇴실', `${dayLabel(item.end)} ${item.answers.find(({ label }) => label === LEAVE_AT)?.value ?? clockLabel(stay.hours.checkOut)}까지`],
    ['해 뜨는 시각', sunrises(item.start, item.end, stay)],
    ['오두막', `${item.roomName}, ${item.people}명`],
    ['예약자', `${item.name} · ${item.phone}`],
    ...item.answers.filter(({ label }) => label !== LEAVE_AT).map(({ label, value }) => [label, value]),
    ...(item.memo ? [['부탁한 말', item.memo]] : []),
  ]
  return (
    <div className={cn(container, 'grid gap-10 pt-8 pb-20 sm:pt-14 sm:pb-28 lg:grid-cols-[1fr_26rem] lg:gap-20')}>
      <div>
        <h1 className={pageTitle}>{head.title}</h1>
        <p className="mt-2 text-body text-soft-foreground">{head.text}</p>
        {sampleSite ? <p className="mt-5 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">견본이라 실제로는 접수도 결제도 되지 않았어요. 이 브라우저에만 남아 있어요.</p> : null}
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
          <h2 className="font-display text-[1.25rem]">묵는 값</h2>
          <dl className="mt-4 space-y-2 text-body">
            {item.lines.map(({ label, amount }) => (
              <div key={label} className="flex justify-between gap-4"><dt className="text-soft-foreground">{label}</dt><dd className="tabular-nums">{won(amount)}</dd></div>
            ))}
            <div className="flex items-baseline justify-between border-t border-border pt-3"><dt>모두</dt><dd className="font-display text-[1.375rem] font-light">{won(item.total)}</dd></div>
          </dl>
          {live ? (
            <>
              <h2 className="mt-8 font-display text-[1.25rem]">입금 계좌</h2>
              <p className="mt-2 text-body tabular-nums">{stay.bank.bank} {stay.bank.account}</p>
              <p className="text-label text-muted-foreground">{stay.bank.holder}{item.status === 'requested' ? ' · 확정된 다음 보내 주세요' : ''}</p>
            </>
          ) : null}
        </div>
      </aside>
    </div>
  )
}
