'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import type { Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Lightbox, Photo } from '@/services/app/_components'

/** 어두운 벽에 건 사진. 휴대폰은 옆으로 넘기고, 넓은 화면은 한 장을 크게 두고 나머지를 옆에 세로로 잇는다. */
export function Gallery({ room }: { room: Room }) {
  const [viewing, setViewing] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const { photos, name } = room
  const more = photos.length - 4
  return (
    <div className="bg-char text-char-ink">
      <div className={cn(container, 'relative max-sm:px-0 lg:pt-4')}>
        <ul
          onScroll={(event) => setShown(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto lg:grid lg:grid-cols-[75%_calc(25%-1rem)] lg:grid-rows-3 lg:gap-x-4 lg:overflow-visible"
        >
          {photos.map((photo, index) => (
            <li key={photo.url} className={cn('w-full shrink-0 snap-start', index === 0 && 'lg:row-span-3', index === 1 && 'lg:self-start', index === 2 && 'lg:self-center', index === 3 && 'lg:self-end', index > 3 && 'lg:hidden', photos.length === 1 && 'lg:col-span-2')}>
              <Button type="button" variant="plain" size="none" className="relative block w-full active:scale-100" onClick={() => setViewing(index)} aria-label={`${name} 사진 ${index + 1} 크게 보기`}>
                <Photo image={photo} alt={`${name} 사진 ${index + 1}`} eager={index === 0} sizes={index === 0 ? '(min-width: 1024px) 960px, 100vw' : '(min-width: 1024px) 310px, 100vw'} className="aspect-[3/2] w-full bg-char" />
                {index === 3 && more > 0 ? <span className="absolute inset-0 hidden place-items-center bg-char/60 text-body lg:grid">{more}장 더</span> : null}
              </Button>
            </li>
          ))}
        </ul>
        <span className="pointer-events-none absolute right-5 bottom-4 text-[0.8125rem] tabular-nums [text-shadow:0_0_10px_rgb(0_0_0/.8)] sm:right-14 lg:hidden">{shown + 1} / {photos.length}</span>
      </div>
      <div className={cn(container, 'flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-8 pb-10 sm:pt-12 sm:pb-14')}>
        <h1 className="font-display text-[clamp(3.25rem,10vw,7rem)] leading-[.82] font-extralight tracking-[-.05em]">{name}</h1>
        <p className="text-body text-char-muted">{room.tagline}</p>
      </div>
      <Lightbox title={name} photos={photos} index={viewing} onChange={setViewing} />
    </div>
  )
}
