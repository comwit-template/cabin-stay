'use client'

import { dayLabel, daysBetween } from '@/lib/booking'
import { clockLabel, leaveAnswer, type Question, type Room, type Stay, type StayExtra } from '@/lib/stay'
import { sunrises } from '@/lib/morning'
import { pageTitle } from '@/services/app/_components'
import { sampleSite } from '@/lib/site-mode'
import type { Guest } from './guest-step'

export function ConfirmStep({ draft, guest, questions, stay }: { draft: { start: string; end: string; room: Room; people: number; extras: StayExtra[] }; guest: Guest; questions: Question[]; stay: Stay }) {
  const { start, end, room, people, extras } = draft
  const rows = [
    ['입실', `${dayLabel(start)} ${clockLabel(stay.hours.checkIn)}부터`],
    ['퇴실', `${dayLabel(end)} ${leaveAnswer(extras)[0]?.value ?? clockLabel(stay.hours.checkOut)}까지`],
    ['오두막', `${room.name}, ${people}명, ${daysBetween(start, end)}박`],
    ['해 뜨는 시각', sunrises(start, end, stay)],
    ...(extras.length ? [['더하기', extras.map(({ name }) => name).join(', ')]] : []),
    ['예약자', [guest.name, guest.phone].filter(Boolean).join(' · ')],
    ...questions.flatMap(({ id, label }) => (guest.answers[id] ? [[label, guest.answers[id]]] : [])),
    ...(guest.memo.trim() ? [['부탁할 말', guest.memo]] : []),
  ]
  return (
    <>
      <h1 className={pageTitle}>이대로 신청할까요?</h1>
      <dl className="mt-7 divide-y divide-border border-y border-border">
        {rows.map(([name, value]) => (
          <div key={name} className="grid gap-0.5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-label text-muted-foreground">{name}</dt>
            <dd className="text-body whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-9 text-title-md">신청한 다음에는</h2>
      <p className="mt-2 text-body text-soft-foreground">숙소에서 확인하고 예약을 확정한 뒤 전화나 문자로 알려드려요. 묵는 값은 확정된 다음 계좌로 보내 주세요.</p>
      {stay.refund.length ? (
        <>
          <h2 className="mt-7 text-title-md">취소와 환불</h2>
          <ul className="mt-2 space-y-1 text-body text-soft-foreground">
            {stay.refund.map(({ when, rule }) => <li key={when} className="flex gap-4"><span className="w-36 shrink-0">{when}</span><span>{rule}</span></li>)}
          </ul>
        </>
      ) : null}
      {sampleSite ? <p className="mt-8 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">견본이라 결제하지 않아요. 신청해도 숙소에 접수되지 않고 이 브라우저에만 남아요.</p> : null}
    </>
  )
}
