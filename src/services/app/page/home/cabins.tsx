'use client'

import Link from 'next/link'
import { won, type Room, type Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle } from '@/services/app/_components'

/** 첫 채는 소개 글과 나란히 크게, 나머지는 아래에 둘씩 놓는다. */
export function Cabins({ stay, rooms }: { stay: Stay; rooms: Room[] }) {
  const { title, text } = stay.intro
  return (
    <section className={cn(container, 'grid gap-x-10 gap-y-14 pt-8 pb-24 sm:gap-y-24 sm:pt-16 sm:pb-40 lg:grid-cols-12')}>
      <div className="lg:col-span-4 lg:pr-6">
        <h2 className={sectionTitle}>{title}</h2>
        <p className="mt-6 max-w-sm text-body leading-[1.9] text-soft-foreground sm:mt-8">{text}</p>
      </div>
      {rooms.map((room, index) => <Cabin key={room.id} room={room} className={index === 0 ? 'lg:col-span-8' : index % 2 ? 'lg:col-span-5' : 'lg:col-span-7'} wide={index === 0} />)}
    </section>
  )
}

function Cabin({ room, className, wide }: { room: Room; className: string; wide: boolean }) {
  return (
    <Link href={`/rooms/${room.slug}`} className={cn('group block outline-none focus-visible:ring-focus focus-visible:ring-ring', className)}>
      <Photo image={room.photos[0]} alt={`숲속의 ${room.name} 오두막`} sizes={wide ? '(min-width: 1024px) 860px, 100vw' : '(min-width: 1024px) 740px, 100vw'} className="aspect-[3/2] w-full" />
      <span className="mt-5 flex items-baseline justify-between gap-4">
        <span className="font-display text-[1.75rem] leading-none font-light tracking-[-.03em] decoration-1 underline-offset-[8px] group-hover:underline">{room.name}</span>
        <span className="text-body tabular-nums">{won(room.fromPrice)}부터</span>
      </span>
      <span className="mt-3 block text-body text-soft-foreground">{room.tagline}</span>
      <span className="mt-1 block text-[0.8125rem] text-muted-foreground">{room.size}, 최대 {room.maxPeople}명</span>
    </Link>
  )
}
