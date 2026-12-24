'use client'

import type { Stay } from '@/lib/stay'
import { Photo } from '@/services/app/_components'

/** 나서기 전 방 안의 아침. 필름처럼 틈 없이 이어 붙인다. 휴대폰에서는 옆으로 넘긴다. */
export function Moments({ moments }: { moments: Stay['moments'] }) {
  if (!moments.length) return null
  return (
    <section aria-label="나서기 전 방 안의 아침" className="bg-char text-char-ink">
      <ul className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
        {moments.map(({ text, image }) => (
          <li key={text} className="w-[74vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto lg:min-w-[22vw] lg:flex-1">
            <Photo image={image} alt="" sizes="(min-width: 1024px) 25vw, 74vw" className="aspect-[4/5] w-full bg-char" />
            <p className="px-5 pt-5 pb-8 text-body-sm text-char-muted sm:pb-10">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
