'use client'

import { useParams } from 'next/navigation'
import { useState } from 'react'
import { addDays, canStart } from '@/lib/booking'
import { container, Missing, useNightParam, useNights, type StayPick } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'
import { cn } from '@/lib/utils'
import { Gallery } from './gallery'
import { OtherRooms } from './other-rooms'
import { ReserveBar } from './reserve-bar'
import { RoomDates } from './room-dates'
import { RoomFacts } from './room-facts'

export default function RoomDetail() {
  const { slug } = useParams<{ slug?: string }>()
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [manual, setPick] = useState<StayPick | null>(null)
  const [night] = useNightParam()
  const { today, nights } = useNights(stay.view.data?.rooms ?? [])
  if (!stay.view.data || !slug) return null
  const { rooms, stay: info } = stay.view.data
  const room = rooms.find((item) => item.slug === slug)
  if (!room) return <Missing title="찾는 오두막이 없어요" href="/rooms" label="오두막 보기" />
  const available = night && today && nights && canStart(nights.filter(({ id }) => id === room.id), night, today)
  const pick = manual ?? (available ? { start: night, end: addDays(night, room.minNights) } : { start: null, end: null })
  return (
    <>
      <Gallery room={room} />
      <div className={cn(container, 'grid gap-12 pt-10 pb-20 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-24 lg:pb-32')}>
        <div className="min-w-0">
          <RoomFacts room={room} stay={info} />
          <RoomDates room={room} pick={pick} onPick={setPick} />
        </div>
        <ReserveBar room={room} pick={pick} />
      </div>
      <OtherRooms rooms={rooms.filter((item) => item.id !== room.id)} />
    </>
  )
}
