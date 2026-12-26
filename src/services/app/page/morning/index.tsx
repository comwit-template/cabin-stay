'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { clock, morningAfter } from '@/lib/morning'
import { cn } from '@/lib/utils'
import { bigNumber, container, MorningLine, Photo, useNight, useNightParam, walkAnchor } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'

export default function MorningWalks() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [picked, setPicked] = useNightParam()
  const { stay: info, rooms = [] } = stay.view.data ?? {}
  const { today, night, best, reserveHref } = useNight(rooms, picked)
  if (!info) return null
  const { walks, closed: closedNote } = info.morning
  const plans = night ? morningAfter(night, info).plans : []
  return (
    <>
      <MorningLine stay={info} today={today} night={night} onNight={setPicked} heading="h1">
        <Button asChild className="mt-6 h-12 px-6"><Link href={reserveHref}>{best ? `${best.count}박 가능한 오두막 보기` : '예약 가능일 보기'}</Link></Button>
      </MorningLine>
      {walks.length ? (
        <section aria-label="산책길" className={cn(container, 'pb-24 sm:pb-40')}>
          <ul className="grid gap-x-10 gap-y-16 sm:grid-cols-2 sm:gap-y-24 lg:gap-x-24">
            {walks.map((walk, index) => {
              const leave = plans.find((plan) => plan.walk === walk)?.leave
              return (
                <li key={walk.name} id={walkAnchor(walk.name)} className={cn('scroll-mt-24', index % 2 === 1 && 'sm:mt-32')}>
                  <Photo image={walk.image} alt={walk.name} sizes="(min-width: 640px) 46vw, 100vw" className="aspect-[4/5] w-full" />
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="text-[1.375rem] leading-tight font-medium">{walk.name}</h2>
                      <p className="mt-2 text-[0.8125rem] text-muted-foreground">걸어서 {walk.minutes}분, {walk.slope}</p>
                    </div>
                    <p className="shrink-0 text-right">
                      <span className={cn(bigNumber, 'block text-[2.5rem] leading-[.9]', leave === undefined && 'invisible')}>{clock(leave ?? 0)}</span>
                      <span className="mt-2 block text-[0.8125rem] text-muted-foreground">출발 시각</span>
                    </p>
                  </div>
                  <p className="mt-4 max-w-md text-body leading-[1.85] text-soft-foreground">{walk.text}</p>
                </li>
              )
            })}
          </ul>
          {closedNote ? <p className="mt-20 border-t border-border pt-6 text-body text-soft-foreground sm:mt-28">{closedNote}</p> : null}
        </section>
      ) : null}
    </>
  )
}
