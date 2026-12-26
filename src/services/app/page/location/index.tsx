'use client'

import { sampleSite } from '@/lib/site-mode'
import { useState } from 'react'
import Link from 'next/link'
import { CheckIcon, CopyIcon, ExternalLinkIcon, PhoneIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useStay } from '@/services/app/state/stay'

export default function Location() {
  const stay = useStay((state) => ({ view: state.view.suspend() }))
  if (!stay.view.data) return null
  const { location, contact, name } = stay.view.data.stay
  return (
    <div className="pb-24 sm:pb-36">
      <div className="bg-char">
        <Photo eager image={location.image} alt={`${name}로 들어오는 숲길`} sizes="(min-width: 1360px) 1360px, 100vw" className="mx-auto aspect-[3/2] w-full max-w-[1360px] bg-char lg:max-h-[78svh] lg:object-[50%_60%]" />
      </div>
      <div className={cn(container, 'grid gap-12 pt-12 sm:pt-20 lg:grid-cols-2 lg:gap-24')}>
        <div>
          <h1 className={pageTitle}>{location.title}</h1>
          <address className="mt-8 not-italic">
            <p className="text-body-lg text-pretty">{location.address}</p>
            <p className="mt-6 flex flex-wrap gap-2">
              <CopyButton text={location.address} />
              {location.mapUrl ? (
                <Button asChild variant="outline" className="h-12 px-5">
                  <Link href={location.mapUrl} prefetch={false} target="_blank" rel="noreferrer"><ExternalLinkIcon /> 지도에서 열기</Link>
                </Button>
              ) : null}
              {!sampleSite ? (
                <Button asChild variant="outline" className="h-12 px-5">
                  <a href={`tel:${contact.phone}`}><PhoneIcon /> 전화하기</a>
                </Button>
              ) : null}
            </p>
          </address>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          {location.guides.map((guide) => (
            <div key={guide.title} className="grid gap-2 py-6 sm:grid-cols-[9rem_1fr]">
              <dt className="text-body font-medium">{guide.title}</dt>
              <dd className="text-body text-pretty text-soft-foreground">{guide.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      type="button"
      className="h-12 px-5"
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setCopied(true),
          () => toast.error('복사하지 못했어요. 주소를 길게 눌러 주세요.'),
        )
      }
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? '복사했어요' : '주소 복사'}
    </Button>
  )
}
