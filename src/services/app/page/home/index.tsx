'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Day } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { MorningLine, useNight } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'
import { Cabins } from './cabins'
import { Forest } from './forest'
import { Hero } from './hero'
import { Moments } from './moments'
import { Road } from './road'

export default function Home() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [picked, setPicked] = useState<Day | null>(null)
  const { stay: info, rooms = [] } = stay.view.data ?? {}
  const { today, night, closed, reserveHref } = useNight(rooms, picked)
  if (!info) return null
  const choice = { stay: info, today, night, onNight: setPicked }
  return (
    <>
      <Hero {...choice} closed={closed} reserveHref={reserveHref} />
      <MorningLine {...choice}>
        <Button asChild className="mt-6 h-12 px-6"><Link href={reserveHref}>{closed ? '빈 밤 찾기' : '이 밤 예약하기'}</Link></Button>
      </MorningLine>
      <Cabins stay={info} rooms={rooms} />
      <Moments moments={info.moments} />
      <Forest forest={info.forest} />
      <Road stay={info} />
    </>
  )
}
