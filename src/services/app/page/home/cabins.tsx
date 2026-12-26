'use client'

import Link from 'next/link'
import { won, type Room, type Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle, type useNight } from '@/services/app/_components'

/** 첫 채는 소개 글과 나란히 크게, 나머지는 아래에 둘씩 놓는다. */
export function Cabins({ stay, rooms, offers, night, closed }: { stay: Stay; rooms: Room[] } & Pick<ReturnType<typeof useNight>, 'offers' | 'night' | 'closed'>) {
  const { title, text } = stay.intro
  return (
    <section className="bg-char text-char-ink">
      <div className={cn(container, 'grid gap-x-10 gap-y-10 py-10 sm:gap-y-20 sm:py-24 lg:grid-cols-12')}>
        <div className="lg:col-span-4 lg:pr-6">
          <h2 className={sectionTitle}>{title}</h2>
          <p className="mt-6 max-w-sm text-body leading-[1.9] text-char-muted sm:mt-8">{text}</p>
        </div>
        {rooms.map((room, index) => <Cabin key={room.id} room={room} offer={offers.find(({ id }) => id === room.id)} unavailable={night ? closed ?? '예약 마감' : null} className={index === 0 ? 'lg:col-span-8' : index % 2 ? 'lg:col-span-5' : 'lg:col-span-7'} wide={index === 0} />)}
      </div>
    </section>
  )
}

function Cabin({ room, offer, unavailable, className, wide }: { room: Room; offer?: ReturnType<typeof useNight>['best']; unavailable: string | null; className: string; wide: boolean }) {
  return (
    <Link href={`/rooms/${room.slug}${offer ? `?night=${offer.start}` : ''}`} className={cn('group block outline-none focus-visible:ring-focus focus-visible:ring-ring', className)}>
      <Photo image={room.photos[0]} alt={`숲속의 ${room.name} 오두막`} sizes={wide ? '(min-width: 1024px) 860px, 100vw' : '(min-width: 1024px) 740px, 100vw'} className="aspect-[3/2] w-full" />
      <span className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
        <span className="font-display text-[1.75rem] leading-none font-light tracking-[-.03em] decoration-1 underline-offset-[8px] group-hover:underline">{room.name}</span>
        <span className="text-body tabular-nums">{offer ? `${offer.count}박 ${won(offer.total)}` : unavailable ?? `1박 ${won(room.fromPrice)}부터`}</span>
      </span>
      <span className="mt-3 block text-body text-char-muted">{room.tagline}</span>
      <span className="mt-1 block text-[0.8125rem] text-char-muted">{room.view} · {room.size} · 기준 {room.basePeople}명 / 최대 {room.maxPeople}명</span>
    </Link>
  )
}
