'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { SEASONS, type Season, type Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle } from '@/services/app/_components'

const ORDER = Object.keys(SEASONS) as Season[]
/** 고른 철이 차지하는 폭(%). 나머지는 남은 폭을 똑같이 나눈다. */
const WIDE = 64

/** 같은 자리에서 찍은 네 철을 한 장처럼 이어 붙인다. 철을 고르면 그 칸이 넓어진다. */
export function Forest({ forest }: { forest: Stay['forest'] }) {
  const [season, setSeason] = useState<Season | null>(null)
  const widths = ORDER.map((name) => (!season ? 25 : name === season ? WIDE : (100 - WIDE) / 3))
  return (
    <section className={cn(container, 'py-24 sm:py-40')}>
      <h2 className={sectionTitle}>{forest.title}</h2>
      <div className="relative mt-10 aspect-[4/5] overflow-hidden sm:mt-14 sm:aspect-[3/2] lg:aspect-[2/1]">
        {ORDER.map((name, index) => {
          const left = widths.slice(0, index).reduce((sum, width) => sum + width, 0)
          return (
            <Photo
              key={name}
              image={forest.images[name]}
              alt={`${SEASONS[name]}의 숲`}
              sizes="(min-width: 1360px) 1280px, 100vw"
              style={{ clipPath: `inset(0 ${100 - left - widths[index]}% 0 ${left}%)` }}
              className="absolute inset-0 size-full transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
            />
          )
        })}
      </div>
      <div role="group" aria-label="철 고르기" style={{ gridTemplateColumns: widths.map((width) => `${width}fr`).join(' ') }} className="grid transition-[grid-template-columns] duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none">
        {ORDER.map((name) => (
          <Button
            key={name}
            type="button"
            variant="plain"
            size="none"
            aria-pressed={season === name}
            onClick={() => setSeason(season === name ? null : name)}
            className={cn('flex h-14 min-w-0 items-center justify-start text-body active:scale-100', season && season !== name ? 'text-muted-foreground' : 'font-medium')}
          >
            {SEASONS[name]}
          </Button>
        ))}
      </div>
    </section>
  )
}
