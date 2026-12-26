'use client'

import Link from 'next/link'
import { won, type Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle } from '@/services/app/_components'

export function OtherRooms({ rooms }: { rooms: Room[] }) {
  if (!rooms.length) return null
  return (
    <section className="pb-24 sm:pb-36">
      <h2 className={cn(container, sectionTitle)}>다른 오두막</h2>
      <ul className="no-scrollbar bleed mt-8 flex snap-x gap-4 overflow-x-auto sm:gap-8">
        {rooms.map((room) => (
          <li key={room.id} className="w-[78vw] shrink-0 snap-start sm:w-[34rem]">
            <Link href={`/rooms/${room.slug}`} className="group block">
              <Photo image={room.photos[0]} alt={`숲속의 ${room.name} 오두막`} sizes="(min-width: 640px) 544px, 78vw" className="aspect-[3/2] w-full" />
              <span className="mt-4 block font-display text-[1.25rem] underline-offset-[6px] group-hover:underline">{room.name}</span>
              <span className="mt-1 block text-[0.8125rem] text-muted-foreground">1박 {won(room.fromPrice)}부터</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
