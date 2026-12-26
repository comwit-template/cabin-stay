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
    ['일출 시각', sunrises(start, end, stay)],
    ...(extras.length ? [['추가 옵션', extras.map(({ name }) => name).join(', ')]] : []),
    ['예약자', [guest.name, guest.phone].filter(Boolean).join(' · ')],
    ...questions.flatMap(({ id, label }) => (guest.answers[id] ? [[label, guest.answers[id]]] : [])),
    ...(guest.memo.trim() ? [['요청 사항', guest.memo]] : []),
  ]
  return (
    <>
      <h1 className={pageTitle}>예약 신청 내용</h1>
      {sampleSite ? <p className="mt-5 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">이 브라우저에만 신청 내용을 저장합니다. 숙소에 전송하지 않으며 실제 예약이나 결제는 없습니다.</p> : null}
      <dl className="mt-7 divide-y divide-border border-y border-border">
        {rows.map(([name, value]) => (
          <div key={name} className="grid gap-0.5 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-label text-muted-foreground">{name}</dt>
            <dd className="text-body whitespace-pre-line">{value}</dd>
          </div>
        ))}
      </dl>
      {!sampleSite ? (
        <>
          <h2 className="mt-9 text-title-md">예약 확정과 입금</h2>
          <p className="mt-2 text-body text-soft-foreground">숙소에서 예약을 확정하면 전화나 문자로 안내드립니다. 확정 안내를 받은 후 숙박 요금을 입금해 주세요.</p>
        </>
      ) : null}
      {!sampleSite && stay.refund.length ? (
        <>
          <h2 className="mt-7 text-title-md">취소·환불 기준</h2>
          <ul className="mt-2 space-y-1 text-body text-soft-foreground">
            {stay.refund.map(({ when, rule }) => <li key={when} className="flex gap-4"><span className="w-36 shrink-0">{when}</span><span>{rule}</span></li>)}
          </ul>
        </>
      ) : null}
    </>
  )
}
