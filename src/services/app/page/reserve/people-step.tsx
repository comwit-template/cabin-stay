'use client'

import { CheckIcon, MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EXTRA_PER, won, type Room, type StayExtra } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { pageTitle } from '@/services/app/_components'

export function PeopleStep({ room, people, onChange, offered, extras, onExtras }: { room: Room; people: number; onChange(people: number): void; offered: StayExtra[]; extras: StayExtra[]; onExtras(ids: string[]): void }) {
  const extra = Math.max(0, people - room.basePeople)
  const picked = extras.map(({ id }) => id)
  return (
    <>
      <h1 className={pageTitle}>투숙 인원</h1>
      <p className="mt-2 text-body text-soft-foreground">{room.name} · 기준 {room.basePeople}명 / 최대 {room.maxPeople}명 (어린이 포함)</p>
      <div className="mt-8 flex items-center gap-6">
        <Button type="button" variant="outline" className="size-13 p-0" disabled={people <= 1} onClick={() => onChange(people - 1)} aria-label="한 명 줄이기">
          <MinusIcon className="size-5" />
        </Button>
        <output aria-live="polite" className="min-w-20 text-center font-display text-[2.25rem] leading-none">{people}명</output>
        <Button type="button" variant="outline" className="size-13 p-0" disabled={people >= room.maxPeople} onClick={() => onChange(people + 1)} aria-label="한 명 늘리기">
          <PlusIcon className="size-5" />
        </Button>
      </div>
      {!extra && room.maxPeople > room.basePeople && room.extraPrice ? <p className="mt-5 text-body text-soft-foreground">추가 인원 1인 1박당 {won(room.extraPrice)}</p> : null}
      {extra && room.extraPrice ? <p className="mt-5 text-body text-soft-foreground">추가 인원 {extra}명 · 1박당 {won(extra * room.extraPrice)}</p> : null}
      {offered.length ? (
        <section className="mt-14">
          <h2 className="font-display text-[1.375rem]">추가 옵션</h2>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {offered.map(({ id, name, note, price, per }) => {
              const on = picked.includes(id)
              return (
                <li key={id}>
                  <Button
                    type="button"
                    variant="plain"
                    size="none"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => onExtras(on ? picked.filter((other) => other !== id) : [...picked, id])}
                    className="flex w-full items-center gap-4 py-5 text-left whitespace-normal active:scale-100"
                  >
                    <span className={cn('grid size-6 shrink-0 place-items-center border', on ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>{on ? <CheckIcon className="size-4" /> : null}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[1.125rem] leading-snug">{name}</span>
                      {note ? <span className="mt-0.5 block text-[0.8125rem] font-normal text-muted-foreground">{note}</span> : null}
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-body tabular-nums">{won(price)}</span>
                      <span className="block text-[0.75rem] font-normal text-muted-foreground">{EXTRA_PER[per]}</span>
                    </span>
                  </Button>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}
    </>
  )
}
