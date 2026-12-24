'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CalendarDaysIcon, HouseIcon, SearchIcon } from '@comwit/ui/icons'
import { cn } from '@/lib/utils'

/** 뾰족지붕 오두막과 정사각 창 */
function CabinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 3.5 13H6v8h12v-8h2.5zM10 13h4v4h-4z" />
    </svg>
  )
}
/** 지평선 위로 올라오는 해 */
function MorningIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 19h18M7 19a5 5 0 0 1 10 0M12 5v4M4.9 11.9l1.8 1.8M19.1 11.9l-1.8 1.8" />
    </svg>
  )
}

const tabs = [
  { href: '/', label: '홈', icon: HouseIcon },
  { href: '/rooms', label: '오두막', icon: CabinIcon },
  { href: '/morning', label: '아침', icon: MorningIcon },
  { href: '/reserve', label: '예약', icon: CalendarDaysIcon },
  { href: '/booking', label: '예약 확인', icon: SearchIcon },
]
/** 예약하는 중이거나 오두막을 고르는 화면은 아래에 그 화면의 단추를 둔다. */
const hasOwnBar = (pathname: string) => pathname === '/reserve' || pathname.startsWith('/rooms/')

export function TabBar() {
  const pathname = usePathname()
  if (hasOwnBar(pathname)) return null
  return (
    <>
      <div aria-hidden="true" className="h-[calc(3.75rem+env(safe-area-inset-bottom))] bg-char md:hidden" />
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-appbar border-t border-char-ink/15 bg-char pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-5">
          {tabs.map(({ href, label, icon: Icon }) => {
            const current = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={cn('flex h-15 flex-col items-center justify-center gap-1 text-[0.6875rem] font-medium', current ? 'text-char-ink' : 'text-char-muted')}
                >
                  <Icon className="size-[1.375rem]" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
