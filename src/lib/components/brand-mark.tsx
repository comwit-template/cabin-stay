/** 어두운 벽의 정사각 창과 창턱. 관리자와 하단에 쓴다. */
export function BrandMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className={className}>
      <path d="M8.7 5.7h22.6v22.6H8.7zM5 33h30" />
    </svg>
  )
}

/** 로고 글자. 폭이 넓고 가는 산세리프로 쓴다. */
export function Wordmark({ name, className }: { name: string; className?: string }) {
  return (
    <span className={className} style={{ fontFamily: 'var(--display-font)', fontVariationSettings: '"wdth" 125', fontWeight: 250, letterSpacing: '-.035em', whiteSpace: 'nowrap' }}>
      {name}
    </span>
  )
}
