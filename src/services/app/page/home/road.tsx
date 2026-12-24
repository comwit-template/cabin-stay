'use client'

import Link from 'next/link'
import type { Stay } from '@/lib/stay'
import { Photo, sectionTitle, textLink } from '@/services/app/_components'

export function Road({ stay }: { stay: Stay }) {
  const { title, image, address } = stay.location
  return (
    <section className="grid items-end lg:grid-cols-[minmax(0,1fr)_60vw]">
      <div className="px-5 pb-12 sm:px-10 lg:pb-16 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]">
        <h2 className={sectionTitle}>{title}</h2>
        <p className="mt-5 text-body text-soft-foreground">{address}</p>
        <p className="mt-3"><Link href="/location" className={textLink}>오시는 길</Link></p>
      </div>
      <Photo image={image} alt={`${stay.name}로 들어오는 숲길`} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-[3/2] w-full" />
    </section>
  )
}
