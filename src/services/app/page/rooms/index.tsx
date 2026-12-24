'use client'

import Link from 'next/link'
import { rangeProblem, addDays, type Night } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { won, type Room } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { container, NightPicker, pageTitle, Photo, textLink, useNight, useNightParam } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'

/** 오두막을 한 채씩 크게 보여 준다. 고른 밤에 비어 있는지와 그 밤의 값도 함께 적는다. */
export default function Rooms() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  const [picked, setPicked] = useNightParam()
  const { stay: info, rooms = [] } = stay.view.data ?? {}
  const { today, nights, night, failed } = useNight(rooms, picked)
  if (!info) return null

  /** 고른 밤의 값. 묵을 수 없으면 까닭, 아직 모르면 null */
  function stateOf(room: Room): { price: number } | { problem: string } | null {
    const list = nights?.find(({ id }) => id === room.id)?.nights
    if (!list || !night || !today) return null
    const problem = rangeProblem(room, list, { start: night, end: addDays(night, room.minNights) }, today)
    return problem ? { problem } : { price: list.find(({ day }: Night) => day === night)!.price }
  }

  return (
    <div className="pb-24 sm:pb-40">
      <div className={cn(container, 'flex flex-wrap items-end justify-between gap-x-16 gap-y-8 pt-12 pb-10 sm:pt-20 sm:pb-16')}>
        <h1 className={pageTitle}>오두막</h1>
        <div>
          <p className="text-[0.8125rem] text-muted-foreground">묵는 밤</p>
          <NightPicker place={info.morning} night={night} today={today} onChange={setPicked} className="sm:-mr-3.5 sm:ml-0" />
        </div>
        {failed ? <p role="alert" className="w-full text-body text-destructive">{failed}</p> : null}
      </div>
      <ul className="space-y-20 sm:space-y-32">
        {rooms.map((room, index) => <CabinRow key={room.id} room={room} state={stateOf(room)} night={night} right={index % 2 === 1} />)}
      </ul>
    </div>
  )
}

function CabinRow({ room, state, night, right }: { room: Room; state: { price: number } | { problem: string } | null; night: string | null; right: boolean }) {
  const open = state !== null && 'price' in state
  const facts = [['창', room.view], ['크기', room.size], ['인원', `최대 ${room.maxPeople}명`], ['잠자리', room.beds.map(({ name }) => name).join(', ')]]
  return (
    <li className={cn('grid items-end gap-x-14 gap-y-8', right ? 'lg:grid-cols-[minmax(0,1fr)_62vw]' : 'lg:grid-cols-[62vw_minmax(0,1fr)]')}>
      <Link href={`/rooms/${room.slug}`} aria-label={`${room.name} 둘러보기`} tabIndex={-1} className={cn(right && 'lg:order-2')}>
        <Photo image={room.photos[0]} alt={`숲속의 ${room.name} 오두막`} sizes="(min-width: 1024px) 62vw, 100vw" className="aspect-[3/2] w-full" />
      </Link>
      <div className={cn('px-5 sm:px-10', right ? 'lg:pr-0 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]' : 'lg:pl-0')}>
        <h2 className="font-display text-[2.5rem] leading-none font-extralight tracking-[-.04em] sm:text-[3.5rem]">{room.name}</h2>
        <p className="mt-4 text-body text-soft-foreground">{room.tagline}</p>
        <dl className="mt-7 grid grid-cols-[3.5rem_1fr] gap-y-2 text-[0.875rem]">
          {facts.map(([name, value]) => (
            <div key={name} className="contents"><dt className="text-muted-foreground">{name}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p aria-live="polite" className="mt-7 min-h-7 text-[1.125rem] tabular-nums">
          {state === null ? `${won(room.fromPrice)}부터` : 'price' in state ? won(state.price) : <span className="text-body text-muted-foreground">{state.problem.includes('찬 밤') ? '이 밤은 마감이에요' : state.problem}</span>}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <Button asChild className="h-12 px-6">
            <Link href={open ? `/reserve?in=${night}&out=${addDays(night!, room.minNights)}&room=${room.slug}&step=people` : `/rooms/${room.slug}#dates`}>{open ? '이 밤 예약하기' : '빈 밤 찾기'}</Link>
          </Button>
          <Link href={`/rooms/${room.slug}`} className={textLink}>둘러보기</Link>
        </div>
      </div>
    </li>
  )
}
