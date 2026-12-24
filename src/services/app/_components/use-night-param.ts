'use client'

import { useSearchParams } from 'next/navigation'
import { isDay, type Day } from '@/lib/booking'

/** 고른 밤을 주소에 둔다. 새로 고쳐도, 다른 사람에게 보내도 남는다. */
export function useNightParam(): [Day | null, (night: Day) => void] {
  const asked = useSearchParams().get('night')
  return [asked && isDay(asked) ? asked : null, (night) => window.history.replaceState(null, '', `?night=${night}`)]
}
