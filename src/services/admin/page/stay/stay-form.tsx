'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Label } from '@/lib/components/ui/label'
import { TextField } from '@/lib/components/ui/text-field'
import { TimePicker } from '@/lib/components/ui/time-picker'
import { EXTRA_PER, questionsSchema, SEASONS, staySchema, type Season, type Stay } from '@/lib/stay'
import { AdminSection, ImageField, NumberInput, PickChips, RowsEditor, TextInput } from '@/services/admin/_components'
import type { EditedQuestion, StayContent } from '@/services/admin/state/stay'
import { DegreeInput, sunriseNote } from './degree-input'

/** 어느 묶음이 잘못됐는지 사람이 읽는 이름으로 알려 준다. */
const PLACES: Record<string, string> = {
  name: '첫 화면', nameKo: '첫 화면', hero: '첫 화면', intro: '소개', morning: '묵는 날의 아침', moments: '방 안의 아침', forest: '네 철의 숲', hours: '시간',
  extras: '더할 것', bookableMonths: '예약 받기', house: '이용 안내', refund: '취소와 환불', location: '오시는 길', bank: '입금 계좌', contact: '연락처',
}
const ORDER = Object.keys(SEASONS) as Season[]
const KINDS = { choice: '고르기', text: '적기' } as const

export function StayForm({ initial, busy, onSave }: { initial: StayContent; busy: boolean; onSave(content: StayContent): Promise<void> }) {
  const [stay, setStay] = useState(initial.stay)
  const [questions, setQuestions] = useState<EditedQuestion[]>(initial.questions)
  const [error, setError] = useState<string | null>(null)
  /** 묶음 하나의 일부만 바꾼다. */
  const set = <K extends 'hero' | 'intro' | 'morning' | 'forest' | 'hours' | 'location' | 'bank' | 'contact'>(key: K, change: Partial<Stay[K]>) => {
    setError(null)
    setStay((now) => ({ ...now, [key]: { ...now[key], ...change } }))
  }
  const put = (change: Partial<Stay>) => {
    setError(null)
    setStay((now) => ({ ...now, ...change }))
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    const parsed = staySchema.safeParse(stay)
    if (!parsed.success) {
      const [issue] = parsed.error.issues
      return setError(`${PLACES[String(issue.path[0])] ?? ''}: ${issue.message}`)
    }
    const asked = questionsSchema.safeParse(questions.map((question) => ({ ...question, options: question.kind === 'choice' ? question.options.map((option) => option.trim()).filter(Boolean) : [] })))
    if (!asked.success) return setError(`예약할 때 묻는 것: ${asked.error.issues[0].message}`)
    setError(null)
    await onSave({ stay: parsed.data, questions: asked.data })
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="숙소 이름" value={stay.name} onChange={(name) => put({ name })} />
          <TextInput label="한글 이름" value={stay.nameKo} onChange={(nameKo) => put({ nameKo })} />
          <TextInput label="이름 아래 한 줄" value={stay.hero.tagline} onChange={(tagline) => set('hero', { tagline })} />
        </div>
      </AdminSection>

      <AdminSection title="첫 화면의 창" description="손님이 고른 밤의 철에 맞는 사진이 나와요. 이름과 날짜가 놓이도록 넓은 사진은 왼쪽, 휴대폰 사진은 아래쪽을 어둡게 비워 주세요. 창의 자리는 네 철이 같아야 해요.">
        <ul className="divide-y divide-border">
          {ORDER.map((season) => {
            const change = (next: Partial<Stay['hero']['windows'][Season]>) => set('hero', { windows: { ...stay.hero.windows, [season]: { ...stay.hero.windows[season], ...next } } })
            return (
              <li key={season} className="flex flex-wrap gap-8 py-5 first:pt-0 last:pb-0">
                <ImageField label={`${SEASONS[season]}, 넓은 화면 (16:9)`} image={stay.hero.windows[season].image} onChange={(image) => image && change({ image })} />
                <ImageField label={`${SEASONS[season]}, 휴대폰 (4:5)`} image={stay.hero.windows[season].mobileImage} onChange={(mobileImage) => mobileImage && change({ mobileImage })} />
              </li>
            )
          })}
        </ul>
      </AdminSection>

      <AdminSection title="묵는 날의 아침" description="위치와 걸리는 시간을 바꾸면 해 뜨는 시각과 나설 시각이 함께 바뀌어요.">
        <TextInput label="제목" value={stay.morning.title} onChange={(title) => set('morning', { title })} />
        <div className="grid gap-4 sm:grid-cols-2">
          <DegreeInput label="위도" value={stay.morning.latitude} helperText="지도 앱에서 숙소를 길게 누르면 나와요. 37.73처럼 적어 주세요." onChange={(latitude) => set('morning', { latitude })} />
          <DegreeInput label="경도" value={stay.morning.longitude} helperText="128.59처럼 적어 주세요." onChange={(longitude) => set('morning', { longitude })} />
        </div>
        <p aria-live="polite" className="text-label">{sunriseNote(stay.morning)}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberInput label="해 뜨기 전에 미리 닿을 시간" unit="분" value={stay.morning.wait} onChange={(wait) => set('morning', { wait })} />
        </div>
        <TextInput label="시각 안내" multiline value={stay.morning.note} onChange={(note) => set('morning', { note })} />
        <TextInput label="길이 막히는 날" multiline helperText="눈이나 비가 온 뒤처럼 길을 닫는 기준을 적어 주세요. 비우면 안 보여요." value={stay.morning.closed} onChange={(closed) => set('morning', { closed })} />
        <RowsEditor rows={stay.morning.walks} noun="길" blank={() => ({ name: '', minutes: 20, slope: '평지', text: '', image: stay.forest.images.summer })} onChange={(walks) => set('morning', { walks })}>
          {(walk, change) => (
            <>
              <TextInput label="길 이름" value={walk.name} onChange={(name) => change({ name })} />
              <TextInput label="길의 모양" value={walk.slope} onChange={(slope) => change({ slope })} />
              <NumberInput label="해를 볼 자리까지 걷는 시간" unit="분" value={walk.minutes} onChange={(minutes) => change({ minutes })} />
              <TextInput label="소개" multiline value={walk.text} onChange={(text) => change({ text })} />
              <ImageField label="사진 (세로 4:5)" image={walk.image} onChange={(image) => image && change({ image })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="소개">
        <TextInput label="제목" multiline value={stay.intro.title} onChange={(title) => set('intro', { title })} />
        <TextInput label="글" multiline value={stay.intro.text} onChange={(text) => set('intro', { text })} />
      </AdminSection>

      <AdminSection title="방 안의 아침">
        <RowsEditor rows={stay.moments} noun="장면" blank={() => ({ text: '', image: stay.forest.images.summer })} onChange={(moments) => put({ moments })}>
          {(scene, change) => (
            <>
              <TextInput label="글" value={scene.text} onChange={(text) => change({ text })} />
              <ImageField label="사진 (세로 4:5)" image={scene.image} onChange={(image) => image && change({ image })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="네 철의 숲" description="같은 자리에서 찍은 사진 네 장을 한 장처럼 이어 보여 줘요. 구도가 다르면 이음새가 어긋나요.">
        <TextInput label="제목" multiline value={stay.forest.title} onChange={(title) => set('forest', { title })} />
        <div className="flex flex-wrap gap-8">
          {ORDER.map((season) => <ImageField key={season} label={`${SEASONS[season]} (가로 3:2)`} image={stay.forest.images[season]} onChange={(image) => image && set('forest', { images: { ...stay.forest.images, [season]: image } })} />)}
        </div>
      </AdminSection>

      <AdminSection title="예약 받기">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextField label="입실 시간"><TimePicker value={stay.hours.checkIn} onChange={(checkIn) => set('hours', { checkIn })} className="h-11 bg-card" /></TextField>
          <TextField label="퇴실 시간"><TimePicker value={stay.hours.checkOut} onChange={(checkOut) => set('hours', { checkOut })} className="h-11 bg-card" /></TextField>
          <NumberInput label="몇 달 뒤까지" unit="달" value={stay.bookableMonths} onChange={(bookableMonths) => put({ bookableMonths })} />
        </div>
      </AdminSection>

      <AdminSection title="더할 것" description="예약할 때 손님이 고르면 값이 더해져요.">
        <RowsEditor rows={stay.extras} noun="더할 것" blank={() => ({ id: crypto.randomUUID(), name: '', note: '', price: 0, per: 'stay' as const, checkOut: '' })} onChange={(extras) => put({ extras })}>
          {(extra, change) => (
            <>
              <TextInput label="이름" value={extra.name} onChange={(name) => change({ name })} />
              <TextInput label="덧붙이는 말" value={extra.note} onChange={(note) => change({ note })} />
              <NumberInput label="값" unit="원" value={extra.price} onChange={(price) => change({ price })} />
              <PickChips label="세는 방법" options={Object.values(EXTRA_PER)} value={EXTRA_PER[extra.per]} onChange={(label) => change({ per: (Object.keys(EXTRA_PER) as (keyof typeof EXTRA_PER)[]).find((key) => EXTRA_PER[key] === label) })} />
              <Label className="flex min-h-11 items-center gap-2.5 text-label"><Checkbox checked={extra.checkOut !== ''} onCheckedChange={(on) => change({ checkOut: on === true ? stay.hours.checkOut : '' })} /> 고르면 퇴실 시간이 늦어져요</Label>
              {extra.checkOut ? <TextField label="바뀌는 퇴실 시간"><TimePicker value={extra.checkOut} onChange={(checkOut) => change({ checkOut })} className="h-11 bg-card" /></TextField> : null}
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="예약할 때 묻는 것" description="이름과 전화번호, 부탁할 말은 늘 물어요.">
        <RowsEditor rows={questions} noun="질문" blank={() => ({ id: null, label: '', kind: 'choice' as const, options: ['', ''], required: false })} onChange={setQuestions}>
          {(question, change) => (
            <>
              <TextInput label="질문" value={question.label} onChange={(label) => change({ label })} />
              <PickChips label="답하는 방법" options={Object.values(KINDS)} value={KINDS[question.kind]} onChange={(label) => change({ kind: label === KINDS.choice ? 'choice' : 'text' })} />
              {question.kind === 'choice' ? <TextInput label="고를 것" multiline helperText="한 줄에 하나씩 적어 주세요." value={question.options.join('\n')} onChange={(value) => change({ options: value.split('\n') })} /> : null}
              <Label className="flex min-h-11 items-center gap-2.5 self-end text-label"><Checkbox checked={question.required} onCheckedChange={(required) => change({ required: required === true })} /> 꼭 답해야 해요</Label>
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="이용 안내">
        <Guides rows={stay.house} noun="안내" onChange={(house) => put({ house })} />
      </AdminSection>

      <AdminSection title="취소와 환불">
        <RowsEditor rows={stay.refund} noun="규정" blank={() => ({ when: '', rule: '' })} onChange={(refund) => put({ refund })}>
          {(row, change) => (
            <>
              <TextInput label="언제까지" value={row.when} onChange={(when) => change({ when })} />
              <TextInput label="얼마나" value={row.rule} onChange={(rule) => change({ rule })} />
            </>
          )}
        </RowsEditor>
      </AdminSection>

      <AdminSection title="오시는 길">
        <TextInput label="제목" multiline value={stay.location.title} onChange={(title) => set('location', { title })} />
        <TextInput label="주소" value={stay.location.address} onChange={(address) => set('location', { address })} />
        <TextInput label="지도 주소" value={stay.location.mapUrl} placeholder="https://" helperText="네이버나 카카오 지도의 공유 주소를 넣으면 지도 단추가 생겨요." onChange={(mapUrl) => set('location', { mapUrl })} />
        <ImageField label="들어오는 길 사진 (가로 3:2)" image={stay.location.image} onChange={(image) => image && set('location', { image })} />
        <Guides rows={stay.location.guides} noun="오는 방법" onChange={(list) => set('location', { guides: list })} />
      </AdminSection>

      <AdminSection title="입금 계좌">
        <div className="grid gap-4 sm:grid-cols-3">
          <TextInput label="은행" value={stay.bank.bank} onChange={(bank) => set('bank', { bank })} />
          <TextInput label="계좌번호" value={stay.bank.account} onChange={(account) => set('bank', { account })} />
          <TextInput label="예금주" value={stay.bank.holder} onChange={(holder) => set('bank', { holder })} />
        </div>
      </AdminSection>

      <AdminSection title="연락처와 사업자 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="전화" value={stay.contact.phone} onChange={(phone) => set('contact', { phone })} />
          <TextInput label="받는 시간" value={stay.contact.hours} onChange={(hours) => set('contact', { hours })} />
          <TextInput label="이메일" value={stay.contact.email} onChange={(email) => set('contact', { email })} />
          <TextInput label="대표" value={stay.contact.owner} onChange={(owner) => set('contact', { owner })} />
          <TextInput label="사업자등록번호" value={stay.contact.businessNumber} onChange={(businessNumber) => set('contact', { businessNumber })} />
          <TextInput label="숙박업 신고번호" value={stay.contact.lodgingNumber} onChange={(lodgingNumber) => set('contact', { lodgingNumber })} />
        </div>
      </AdminSection>

      <div className="sticky bottom-0 z-sticky -mx-5 border-t border-border bg-background px-5 py-4 sm:-mx-8 sm:px-8">
        {error ? <p role="alert" className="mb-3 text-label text-destructive">{error}</p> : null}
        <Button type="submit" disabled={busy} className="h-12 w-full sm:w-48">{busy ? '저장하는 중…' : '저장'}</Button>
      </div>
    </form>
  )
}

function Guides({ rows, noun, onChange }: { rows: Stay['house']; noun: string; onChange(rows: Stay['house']): void }) {
  return (
    <RowsEditor rows={rows} noun={noun} blank={() => ({ title: '', text: '' })} onChange={onChange}>
      {(row, change) => (
        <>
          <TextInput label="제목" value={row.title} onChange={(title) => change({ title })} />
          <TextInput label="내용" multiline value={row.text} onChange={(text) => change({ text })} />
        </>
      )}
    </RowsEditor>
  )
}
