'use client'

import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@comwit/ui/icons'
import { addDays, addMonths, dayLabel, daysBetween, monthDays, monthLabel, monthOf, WEEKDAYS, weekday, type Day } from '@/lib/booking'
import { BottomSheet, BottomSheetContent, BottomSheetDescription, BottomSheetHeader, BottomSheetTitle, BottomSheetTrigger } from '@/lib/components/ui/bottom-sheet'
import { Button } from '@/lib/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/lib/components/ui/popover'
import { focusRing } from '@/lib/interaction'
import { clock, sunriseAt, type Place } from '@/lib/morning'
import { cn } from '@/lib/utils'

/** 시각은 계산이라 한 해 앞까지 본다. */
const FAR = 365

type Props = { place: Place; night: Day | null; today: Day | null; onChange(night: Day): void }

/** 묵는 밤 고르기. 화살표로 하루씩 넘기고, 날짜를 누르면 달력이 나온다. */
export function NightPicker(props: Props & { className?: string }) {
  const { night, today, onChange, className } = props
  const passed = night && today ? daysBetween(today, night) : 0
  const step = 'size-11 shrink-0 p-0 hover:bg-transparent hover:text-current hover:opacity-70'
  return (
    <div className={cn('-ml-3.5 flex items-center', className)}>
      <Button type="button" variant="ghost" className={step} disabled={!night || passed <= 0} onClick={() => onChange(addDays(night!, -1))} aria-label="하루 앞 밤">
        <ChevronLeftIcon className="size-5" />
      </Button>
      <PickDay {...props} />
      <Button type="button" variant="ghost" className={step} disabled={!night || passed >= FAR} onClick={() => onChange(addDays(night!, 1))} aria-label="하루 뒤 밤">
        <ChevronRightIcon className="size-5" />
      </Button>
    </div>
  )
}

function PickDay({ place, night, today, onChange }: Props) {
  const [open, setOpen] = useState<'wide' | 'phone' | null>(null)
  const label = night ? dayLabel(night) : ' '
  const look = 'min-h-11 px-1 whitespace-nowrap sm:min-w-32 text-[1.0625rem] font-medium underline decoration-current/35 decoration-1 underline-offset-[7px] hover:decoration-current active:scale-100'
  const calendar = night && today ? (
    <NightCalendar
      place={place}
      night={night}
      today={today}
      onPick={(day) => {
        onChange(day)
        setOpen(null)
      }}
    />
  ) : null
  return (
    <>
      <Popover open={open === 'wide'} onOpenChange={(on) => setOpen(on ? 'wide' : null)}>
        <PopoverTrigger asChild>
          <Button type="button" variant="plain" size="none" disabled={!night} aria-label={`묵는 밤 ${label}, 달력 열기`} className={cn(look, 'max-md:hidden')}>{label}</Button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={16} glassVariant="frosted" className="max-h-[calc(100dvh-7rem)] w-[24rem] overflow-y-auto bg-popover p-6">{calendar}</PopoverContent>
      </Popover>
      <BottomSheet open={open === 'phone'} onOpenChange={(on) => setOpen(on ? 'phone' : null)}>
        <BottomSheetTrigger asChild>
          <Button type="button" variant="plain" size="none" disabled={!night} aria-label={`묵는 밤 ${label}, 달력 열기`} className={cn(look, 'md:hidden')}>{label}</Button>
        </BottomSheetTrigger>
        <BottomSheetContent glassVariant="frosted" className="bg-popover">
          <BottomSheetHeader>
            <BottomSheetTitle className="font-display text-[1.25rem] font-normal">어느 밤에 묵으세요?</BottomSheetTitle>
            <BottomSheetDescription className="sr-only">날짜 아래에 다음 날 해 뜨는 시각이 적혀 있어요.</BottomSheetDescription>
          </BottomSheetHeader>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">{calendar}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  )
}

/** 한 달씩 보는 달력. 날짜 아래는 그 밤을 묵고 맞는 해 뜨는 시각이다. */
function NightCalendar({ place, night, today, onPick }: { place: Place; night: Day; today: Day; onPick(day: Day): void }) {
  const [month, setMonth] = useState(monthOf(night))
  const last = addDays(today, FAR)
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-[1.125rem] font-normal">{monthLabel(month)}</h3>
        <span className="flex">
          <Button type="button" variant="ghost" className="size-11 p-0" disabled={month <= monthOf(today)} onClick={() => setMonth(addMonths(month, -1))} aria-label="앞 달"><ChevronLeftIcon className="size-5" /></Button>
          <Button type="button" variant="ghost" className="size-11 p-0" disabled={month >= monthOf(last)} onClick={() => setMonth(addMonths(month, 1))} aria-label="다음 달"><ChevronRightIcon className="size-5" /></Button>
        </span>
      </div>
      <div aria-hidden="true" className="mt-1 grid grid-cols-7 border-b border-border pb-2 text-center text-caption text-muted-foreground">
        {WEEKDAYS.map((name) => <span key={name}>{name}</span>)}
      </div>
      <div className="mt-2 grid grid-cols-7">
        {monthDays(month).map((day, index) => {
          const on = day === night
          const sunrise = clock(sunriseAt(addDays(day, 1), place))
          const off = day < today || day > last
          return (
            <Button
              key={day}
              type="button"
              variant="plain"
              size="none"
              disabled={off}
              aria-pressed={on}
              aria-label={`${dayLabel(day)} 밤, 다음 날 해 뜨는 시각 ${sunrise}`}
              onClick={() => onPick(day)}
              style={index === 0 ? { gridColumnStart: weekday(day) + 1 } : undefined}
              className={cn('flex h-14 flex-col items-center justify-center gap-0.5 active:scale-100', on ? 'bg-primary text-primary-foreground' : 'hover:bg-accent', focusRing)}
            >
              <span className="text-body leading-none font-medium tabular-nums">{Number(day.slice(8))}</span>
              <span className={cn('text-[0.75rem] leading-4 tabular-nums', on ? '' : 'text-muted-foreground', off && 'invisible')}>{sunrise}</span>
            </Button>
          )
        })}
      </div>
      <p className="mt-4 text-[0.8125rem] text-muted-foreground">날짜 아래는 다음 날 해 뜨는 시각이에요.</p>
    </div>
  )
}
