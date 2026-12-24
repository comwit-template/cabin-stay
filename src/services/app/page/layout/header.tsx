'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Wordmark } from '@/lib/components/brand-mark'
import { focusRing } from '@/lib/interaction'
import type { Stay } from '@/lib/stay'
import { cn } from '@/lib/utils'

const menu = [
  { href: '/rooms', label: '오두막' },
  { href: '/morning', label: '아침 산책' },
  { href: '/guide', label: '이용 안내' },
  { href: '/location', label: '오시는 길' },
]

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  return () => removeEventListener('scroll', update)
}

/** 창 위를 가로지르는 들보처럼 늘 어둡다. */
export function Header({ stay }: { stay: Stay }) {
  const pathname = usePathname()
  const home = pathname === '/'
  const scrolled = useSyncExternalStore(onScroll, () => scrollY > innerHeight * 0.5, () => false)
  // 홈의 벽에는 이름이 이미 크게 놓여 있어, 창을 지난 뒤에만 보여 준다.
  const onWall = home && !scrolled
  const link = (href: string) => cn('flex h-11 items-center text-[0.8125rem] underline-offset-8 hover:underline', (pathname === href || pathname.startsWith(`${href}/`)) && 'underline', focusRing)
  return (
    <header className={cn('top-0 z-sticky text-char-ink transition-colors duration-slow', home ? 'fixed inset-x-0' : 'sticky', onWall ? 'bg-transparent' : 'bg-char')}>
      <div className="mx-auto flex h-14 max-w-[1360px] items-center gap-10 px-5 sm:h-17 sm:px-10">
        <Link href="/" className={cn('flex min-h-11 items-center text-[1.25rem] leading-none transition-opacity duration-slow', onWall && 'pointer-events-none opacity-0 md:hidden', focusRing)} aria-label={`${stay.name} 처음으로`} tabIndex={onWall ? -1 : undefined}>
          <Wordmark name={stay.name} />
        </Link>
        <nav aria-label="주요 메뉴" className="hidden md:block">
          <ul className="flex gap-8">
            {menu.map(({ href, label }) => (
              <li key={href}><Link href={href} aria-current={pathname === href ? 'page' : undefined} className={link(href)}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-5 md:gap-8">
          <Link href="/guide" className={cn(link('/guide'), 'md:hidden')}>이용 안내</Link>
          <Link href="/location" className={cn(link('/location'), 'md:hidden')}>오시는 길</Link>
          <Link href="/booking" className={cn(link('/booking'), 'max-md:hidden')}>예약 확인</Link>
          <Link href="/reserve" className={cn(link('/reserve'), 'max-md:hidden')}>예약하기</Link>
        </div>
      </div>
    </header>
  )
}
