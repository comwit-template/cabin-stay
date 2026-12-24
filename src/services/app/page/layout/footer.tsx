'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wordmark } from '@/lib/components/brand-mark'
import { sampleSite } from '@/lib/site-mode'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container } from '@/services/app/_components'

export function Footer({ stay }: { stay: Stay }) {
  const pathname = usePathname()
  if (pathname === '/reserve') return null
  const { contact, location } = stay
  const facts = [
    contact.owner && `대표 ${contact.owner}`,
    contact.businessNumber && `사업자등록번호 ${contact.businessNumber}`,
    contact.lodgingNumber && `숙박업 신고번호 ${contact.lodgingNumber}`,
  ].filter(Boolean)
  return (
    <footer className="mt-auto bg-char text-char-ink">
      <div className={cn(container, 'grid gap-12 py-16 md:grid-cols-[1fr_auto] md:py-20', pathname.startsWith('/rooms/') && 'pb-36 lg:pb-20')}>
        <div>
          <p className="text-[2.25rem] leading-none sm:text-[3rem]"><Wordmark name={stay.name} /></p>
          <address className="mt-8 space-y-1.5 text-[0.8125rem] text-char-muted not-italic">
            {stay.nameKo ? <p>{stay.nameKo}</p> : null}
            <p>{location.address}</p>
            <p>
              <a href={`tel:${contact.phone}`} className="text-char-ink tabular-nums underline-offset-4 hover:underline">{contact.phone}</a>
              {contact.hours ? <span className="ml-3">{contact.hours}</span> : null}
            </p>
            {contact.email ? <p>{contact.email}</p> : null}
            {facts.length ? <p>{facts.join(', ')}</p> : null}
          </address>
        </div>
        <nav aria-label="아래 메뉴" className="grid grid-cols-2 content-start gap-x-10 text-[0.8125rem]">
          {[['/rooms', '오두막'], ['/reserve', '예약하기'], ['/morning', '아침 산책'], ['/booking', '예약 확인'], ['/guide', '이용 안내'], ['/location', '오시는 길']].map(([href, label]) => (
            <Link key={href} href={href} className="flex min-h-11 items-center underline-offset-4 hover:underline">{label}</Link>
          ))}
        </nav>
        {sampleSite ? <p className="text-[0.8125rem] text-char-muted md:col-span-2">견본 사이트예요. 숙소와 연락처, 예약 현황은 가상이고 사진은 AI로 만들었어요.</p> : null}
      </div>
    </footer>
  )
}
