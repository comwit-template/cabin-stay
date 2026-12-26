'use client'

import { sampleSite } from '@/lib/site-mode'
import Link from 'next/link'
import { won, EXTRA_PER, type Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { bigNumber, container, pageTitle, Photo, textLink } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'

export default function Guide() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  if (!stay.view.data) return null
  const { hours, house, refund, extras, moments, morning } = stay.view.data.stay
  const guides = morning.closed ? [...house, { title: '산책길 통제', text: morning.closed }] : house
  return (
    <div className={cn(container, 'grid gap-x-24 pt-12 pb-24 sm:pt-20 sm:pb-36 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:gap-x-32')}>
      <div>
        <h1 className={pageTitle}>이용 안내</h1>
        <dl className="mt-10 grid grid-cols-2 gap-6 sm:mt-14 sm:max-w-xl">
          <Hour name="입실" at={hours.checkIn} unit="부터" />
          <Hour name="퇴실" at={hours.checkOut} unit="까지" />
        </dl>
        <dl className="mt-14 border-t border-border sm:mt-20">
          {guides.map(({ title, text }) => <Row key={title} title={title}><p>{text}</p></Row>)}
          {extras.length ? (
            <Row title="추가 옵션">
              <ul className="space-y-3">
                {extras.map(({ id, name, note, price, per }) => (
                  <li key={id} className="flex justify-between gap-6">
                    <span><span className="text-foreground">{name}</span>{note ? <span className="block text-[0.8125rem] text-muted-foreground">{note}</span> : null}</span>
                    <span className="shrink-0 text-right tabular-nums">{won(price)}<span className="block text-[0.8125rem] text-muted-foreground">{EXTRA_PER[per]}</span></span>
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}
          {refund.length ? (
            <Row title="취소·환불 기준">
              {sampleSite ? (
                <p>예약 체험에서는 결제나 환불이 없습니다. 예약 확인에서 체험 신청을 취소할 수 있습니다.</p>
              ) : (
                <ul className="space-y-2">
                  {refund.map(({ when, rule }) => <li key={when} className="grid gap-x-6 sm:grid-cols-[10rem_1fr]"><span className="text-foreground">{when}</span><span>{rule}</span></li>)}
                </ul>
              )}
            </Row>
          ) : null}
        </dl>
        <p className="mt-8"><Link href="/morning" className={textLink}>산책 출발 시각 보기</Link></p>
      </div>
      <Still moments={moments} />
    </div>
  )
}

function Still({ moments }: { moments: Stay['moments'] }) {
  if (!moments[0]) return null
  return (
    <div className="max-lg:hidden">
      <Photo image={moments[0].image} alt="" sizes="400px" className="sticky top-28 aspect-[4/5] w-full" />
    </div>
  )
}

function Hour({ name, at, unit }: { name: string; at: string; unit: string }) {
  return (
    <div className="border-t border-foreground pt-4">
      <dt className="text-[0.8125rem] text-muted-foreground">{name}</dt>
      <dd className={cn(bigNumber, 'mt-3 text-[clamp(2.75rem,13vw,5rem)] leading-[.9]')}>{at}<span className="sr-only"> {unit}</span></dd>
    </div>
  )
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[10rem_1fr] sm:gap-6">
      <dt className="text-body font-medium">{title}</dt>
      <dd className="text-body leading-[1.8] text-soft-foreground">{children}</dd>
    </div>
  )
}
