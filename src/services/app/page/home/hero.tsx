'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Day } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { Wordmark } from '@/lib/components/brand-mark'
import { clock, morningAfter, seasonOf } from '@/lib/morning'
import type { Season, Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'
import { bigNumber, lightButton, NightPicker, textLink } from '@/services/app/_components'

/** 아직 어두운 방. 정사각 창 하나로만 숲이 보이고, 고른 밤의 철에 맞춰 창밖이 바뀐다. */
export function Hero({ stay, night, today, closed, reserveHref, onNight }: { stay: Stay; night: Day | null; today: Day | null; closed: string | null; reserveHref: string; onNight(night: Day): void }) {
  const { image } = stay.hero.windows.winter
  const morning = night ? morningAfter(night, stay) : null
  return (
    <section
      style={{ '--ratio': image.width / image.height } as React.CSSProperties}
      className="window-wall relative overflow-hidden bg-char text-char-ink wide:h-svh wide:min-h-[34rem]"
    >
      <div className="wall relative -mt-[5%] aspect-[4/5] w-full wide:mt-0 wide:w-auto">
        <WindowView windows={stay.hero.windows} season={night ? seasonOf(night) : 'winter'} />
        {/* 벽의 아래쪽을 다음 구역의 색으로 이어 준다. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-[linear-gradient(to_top,var(--char)_6%,transparent)] wide:hidden" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-[linear-gradient(to_top,var(--char),transparent)] wide:block" />
      <div className="wall-text on-lintel relative -mt-[31%] px-5 sm:px-10 short:-mt-[38%] wide:mt-0 wide:px-0">
        <h1 className="name-in text-[clamp(2.75rem,13.5vw,5.5rem)] leading-[.8] wide:text-[clamp(2.75rem,4.7vw,5.25rem)]"><Wordmark name={stay.name} /></h1>
        <p className="mt-4 text-[0.8125rem] text-char-muted wide:mt-6 wide:text-body-sm short:hidden">{stay.hero.tagline}</p>
      </div>
      <div className="wall-text on-sill relative px-5 pt-5 pb-10 short:pt-3 sm:px-10 wide:px-0 wide:py-0">
        <dl className="grid grid-cols-[1fr_auto] items-end gap-x-3 border-t border-char-ink/25 pt-4 short:pt-2.5 wide:pt-5">
          <div>
            <dt className="text-[0.8125rem] text-char-muted">묵는 밤</dt>
            <dd><NightPicker place={stay.morning} night={night} today={today} onChange={onNight} /></dd>
          </div>
          <div className="text-right">
            <dt className="text-[0.8125rem] text-char-muted">다음 날 해 뜨는 시각</dt>
            <dd aria-live="polite" className={cn(bigNumber, 'flex h-11 items-center justify-end text-[2.5rem] leading-none', !morning && 'invisible')}>{morning ? clock(morning.sunrise) : '00:00'}</dd>
          </div>
        </dl>
        <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 wide:mt-6">
          <Button asChild className={cn(lightButton, 'h-12 px-6')}><Link href={reserveHref}>{closed ? '빈 밤 찾기' : '이 밤 예약하기'}</Link></Button>
          {closed ? <span className="text-[0.8125rem] text-char-muted">{closed}</span> : <Link href={`/morning${night ? `?night=${night}` : ''}`} className={textLink}>산책 나설 시각</Link>}
        </p>
      </div>
    </section>
  )
}

/** 철이 바뀌면 새 사진을 다 받은 뒤 앞 사진 위로 천천히 겹친다. */
function WindowView({ windows, season }: { windows: Stay['hero']['windows']; season: Season }) {
  const [views, setViews] = useState<{ under: Season | null; top: Season }>({ under: null, top: season })
  const [loaded, setLoaded] = useState<Season | null>(null)
  if (views.top !== season) setViews({ under: loaded === views.top || !views.under ? views.top : views.under, top: season })
  const picture = (name: Season, first: boolean) => {
    const { image, mobileImage } = windows[name]
    return (
      <picture key={name}>
        <source media="(min-aspect-ratio: 6/5)" srcSet={image.url} width={image.width} height={image.height} />
        <img
          src={mobileImage.url}
          width={mobileImage.width}
          height={mobileImage.height}
          alt={first ? '어두운 나무 벽의 정사각 창 너머로 보이는 안개 낀 숲' : ''}
          fetchPriority={first ? 'high' : undefined}
          onLoad={() => setLoaded(name)}
          className={cn('absolute inset-0 size-full object-cover', !first && (loaded === name ? 'view-in' : 'opacity-0'))}
        />
      </picture>
    )
  }
  return (
    <>
      {views.under ? picture(views.under, true) : null}
      {picture(views.top, !views.under)}
    </>
  )
}
