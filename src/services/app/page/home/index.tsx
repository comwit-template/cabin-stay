'use client'

import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { MorningLine, useNight, useNightParam } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'
import { Cabins } from './cabins'
import { Forest } from './forest'
import { Hero } from './hero'
import { Moments } from './moments'
import { Road } from './road'

export default function Home() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [picked, setPicked] = useNightParam()
  const { stay: info, rooms = [] } = stay.view.data ?? {}
  const { today, night, closed, reserveHref, offers, best, failed } = useNight(rooms, picked)
  if (!info) return null
  const choice = { stay: info, today, night, onNight: setPicked }
  return (
    <>
      <Hero {...choice} closed={failed ?? closed} reserveHref={reserveHref} best={best} />
      <Cabins stay={info} rooms={rooms} offers={offers} night={night} closed={closed} />
      <MorningLine {...choice}>
        <Button asChild className="mt-6 h-12 px-6"><Link href={reserveHref}>{best ? `${best.count}박 가능한 오두막 보기` : '예약 가능일 보기'}</Link></Button>
      </MorningLine>
      <Moments moments={info.moments} />
      <Forest forest={info.forest} />
      <Road stay={info} />
    </>
  )
}
