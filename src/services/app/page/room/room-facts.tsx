'use client'

import Link from 'next/link'
import { clockLabel, won, type Room, type Stay } from '@/lib/stay'
import { textLink } from '@/services/app/_components'

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <h2 className="text-body font-medium">{title}</h2>
      <div className="text-body text-soft-foreground">{children}</div>
    </section>
  )
}

export function RoomFacts({ room, stay }: { room: Room; stay: Stay }) {
  const facts = [['전망', room.view], ['크기', room.size], ['인원', room.basePeople === room.maxPeople ? `${room.maxPeople}명` : `기준 ${room.basePeople}명, 최대 ${room.maxPeople}명`]]
  return (
    <>
      <dl className="mb-12 grid grid-cols-2 gap-x-8 gap-y-6 sm:mb-16 sm:grid-cols-3">
        {facts.map(([name, value]) => (
          <div key={name}><dt className="text-[0.8125rem] text-muted-foreground">{name}</dt><dd className="mt-1.5 text-[1.0625rem]">{value}</dd></div>
        ))}
      </dl>
      <Part title="잠자리">
        <ul className="space-y-1.5">
          {room.beds.map((bed) => (
            <li key={bed.name}><span className="text-foreground">{bed.name}</span>{bed.note ? <span className="ml-3 text-[0.8125rem] text-muted-foreground">{bed.note}</span> : null}</li>
          ))}
        </ul>
        {room.extraPrice ? <p className="mt-3 text-[0.8125rem]">기준 {room.basePeople}명 초과 시 1인 1박당 {won(room.extraPrice)}을 추가합니다.</p> : null}
      </Part>
      {room.facilities.length ? (
        <Part title="객실 시설">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {room.facilities.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </Part>
      ) : null}
      <Part title="이용 안내">
        <ul className="space-y-2.5">
          <li>입실 {clockLabel(stay.hours.checkIn)}부터 · 퇴실 {clockLabel(stay.hours.checkOut)}까지</li>
          {room.notes.map((note) => <li key={note}>{note}</li>)}
        </ul>
        <p className="mt-3"><Link href="/guide" className={textLink}>이용 안내 모두 보기</Link></p>
      </Part>
    </>
  )
}
