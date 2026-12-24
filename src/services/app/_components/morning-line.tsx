'use client'

import { useState } from 'react'
import Link from 'next/link'
import { dayLabel, type Day } from '@/lib/booking'
import { clock, morningAfter, type WalkPlan } from '@/lib/morning'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { NightPicker } from './night-picker'
import { Photo } from './photo'
import { bigNumber, container, sectionTitle } from './styles'

/** 날짜를 읽기 전에 줄 높이만 잡아 두는 밤. 시각은 가려 둔다. */
const BLANK_NIGHT = '2026-12-26'
/** 길 하나의 자리 이름. 홈의 줄에서 아침 산책 화면의 그 길로 바로 간다. */
export const walkAnchor = (name: string) => `walk-${name.replaceAll(/\s+/g, '-')}`

/**
 * 묵는 날의 아침. 어두울 때부터 해 뜰 때까지 한 줄로 내려오며 길마다 나설 시각을 적는다.
 * 줄 사이의 간격은 시각의 간격과 같은 비율이고, 바탕은 아래로 갈수록 밝아진다.
 */
export function MorningLine({ stay, night, today, onNight, heading: Heading = 'h2', children }: {
  stay: Stay
  night: Day | null
  today: Day | null
  onNight(night: Day): void
  heading?: 'h1' | 'h2'
  /** 해 뜨는 시각 옆에 놓는 단추 */
  children?: React.ReactNode
}) {
  const { morning } = stay
  const { day, sunrise, dawn, plans } = morningAfter(night ?? BLANK_NIGHT, stay)
  const [seen, setSeen] = useState<string | null>(null)
  const shown = plans.find(({ walk }) => walk.name === seen) ?? plans[0]
  const hidden = night ? '' : 'invisible'
  const stops = [...plans.map((plan) => ({ at: plan.leave, plan })), { at: dawn, plan: null }].toSorted((a, b) => a.at - b.at)
  return (
    <section aria-label={morning.title}>
      <div className="bg-[linear-gradient(to_bottom,var(--char),var(--char-soft))] text-char-ink">
        <div className={cn(container, 'grid gap-x-20 pt-16 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:gap-x-32')}>
          <div>
            <Heading className={sectionTitle}>{morning.title}</Heading>
            <p className="mt-5 text-[0.8125rem] text-char-muted">묵는 밤</p>
            <NightPicker place={morning} night={night} today={today} onChange={onNight} />
            <ol className="relative mt-10 sm:mt-14">
              {/* 밤에서 해 뜰 때까지 이어지는 줄 */}
              <span aria-hidden="true" className="absolute top-3 bottom-0 left-0 w-px bg-char-ink/30" />
              {stops.map(({ at, plan }, index) => (
                <li key={plan?.walk.name ?? 'dawn'} style={{ paddingBottom: `${Math.max(1.75, ((stops[index + 1]?.at ?? sunrise) - at) * 0.14)}rem` }} className="relative pl-6 sm:pl-10">
                  <span aria-hidden="true" className={cn('absolute top-3 left-0 h-px bg-char-ink/60', plan ? 'w-4 sm:w-7' : 'w-2 sm:w-3')} />
                  {plan ? (
                    <WalkRow plan={plan} night={night} hidden={hidden} on={plan === shown} onSee={() => setSeen(plan.walk.name)} />
                  ) : (
                    <p className="flex gap-4 text-[0.8125rem] leading-6 text-char-muted">
                      <span className={cn('tabular-nums', hidden)}>{clock(at)}</span>길이 보이기 시작해요
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
          {shown ? (
            <div className="hidden lg:block">
              <figure className="sticky top-28">
                <Photo key={shown.walk.name} image={shown.walk.image} alt={shown.walk.name} sizes="400px" className="view-in aspect-[4/5] w-full bg-char" />
                <figcaption className="mt-4 text-[0.8125rem] text-char-muted">{shown.walk.name}</figcaption>
              </figure>
            </div>
          ) : null}
        </div>
      </div>
      <div className="bg-[linear-gradient(to_bottom,var(--char-soft),#57635c_34%,var(--fog)_66%,var(--canvas))]">
        <div className={cn(container, 'pb-20 sm:pb-32')}>
          <div className="relative pt-[clamp(13rem,30vw,25rem)]">
            <span aria-hidden="true" className="absolute top-0 left-0 h-[clamp(10.5rem,26vw,21.5rem)] w-px bg-[linear-gradient(to_bottom,rgb(236_238_235/.3),var(--ink))]" />
            <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
              <div>
                <p className={cn('text-body', hidden)}>{dayLabel(day)} 해 뜨는 시각</p>
                <p aria-live="polite" className={cn(bigNumber, 'mt-3 -ml-[.05em] text-[clamp(5.25rem,19vw,15rem)] leading-[.86]', hidden)}>{clock(sunrise)}</p>
              </div>
              <div className="max-w-xs pb-2">
                <p className="text-[0.8125rem] leading-[1.75] text-soft-foreground">{morning.note}</p>
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WalkRow({ plan: { walk, leave, dark }, night, hidden, on, onSee }: { plan: WalkPlan; night: Day | null; hidden: string; on: boolean; onSee(): void }) {
  return (
    <Link
      href={`/morning${night ? `?night=${night}` : ''}#${walkAnchor(walk.name)}`}
      onMouseEnter={onSee}
      onFocus={onSee}
      className={cn('grid grid-cols-[1fr_4.5rem] items-start gap-x-5 outline-none transition-opacity duration-slow focus-visible:ring-focus focus-visible:ring-char-ink sm:grid-cols-[11rem_1fr_5.5rem] sm:gap-x-8 lg:grid-cols-[13rem_1fr]', !on && 'lg:opacity-75 lg:hover:opacity-100')}
    >
      <span className={cn(bigNumber, 'block text-[3rem] leading-[.86] sm:text-[3.75rem] lg:text-[4.5rem]', hidden)}>{clock(leave)}</span>
      <span className="col-start-1 mt-3 block sm:col-start-2 sm:mt-0">
        <span className="block text-[1.125rem] leading-6 font-medium">{walk.name}</span>
        <span className="mt-1 block text-[0.8125rem] leading-[1.7] text-char-muted">
          걸어서 {walk.minutes}분, {walk.slope}
          <span className={cn('block', hidden)}>{dark ? '손전등을 챙기세요' : '손전등 없이 걸어요'}</span>
        </span>
      </span>
      <Photo image={walk.image} alt="" sizes="88px" className="col-start-2 row-span-2 row-start-1 aspect-[4/5] w-full bg-char sm:col-start-3 sm:row-span-1 lg:hidden" />
    </Link>
  )
}
