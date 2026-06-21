'use client'
import { Suspense, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { DESTINATIONS } from '@/lib/mockData'
import { getMarketPrice, getExpectedInterest } from '@/lib/simulation'
import { usePlans } from '@/hooks/usePlans'
import type { SavingsPlan } from '@/lib/types'
import StepHeader from '@/components/StepHeader'
import DestinationCard from '@/components/DestinationCard'
import MoneyText from '@/components/MoneyText'

type Step = 1 | 2 | 3 | 4

function NewPlanFlow() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { addPlan, simulatedDay, mounted } = usePlans()

  const preselect = searchParams.get('dest') ?? null

  const [step, setStep] = useState<Step>(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [months, setMonths] = useState<3 | 6 | 12>(6)
  const [cardBackstop, setCardBackstop] = useState(false)
  const [createdPlan, setCreatedPlan] = useState<SavingsPlan | null>(null)

  useEffect(() => {
    if (preselect && DESTINATIONS.find((d) => d.id === preselect)) {
      setSelectedId(preselect)
      setStep(2)
    }
  }, [preselect])

  const dest = DESTINATIONS.find((d) => d.id === selectedId)
  const lockedPrice = dest ? getMarketPrice(dest, simulatedDay) : 0
  const monthlyAmount = lockedPrice > 0 ? Math.ceil(lockedPrice / months / 1000) * 1000 : 0
  const expectedInterest = dest ? getExpectedInterest(lockedPrice, months) : 0

  const handleCreate = () => {
    if (!dest) return
    const plan: SavingsPlan = {
      id: `plan_${Date.now()}`,
      destinationId: dest.id,
      months,
      lockedPrice,
      monthlyAmount,
      cardBackstop,
      createdAt: new Date().toISOString(),
      paidInstallments: 0,
      status: 'active',
      simulatedDayAtCreation: simulatedDay,
    }
    addPlan(plan)
    setCreatedPlan(plan)
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-toss-gray text-sm">불러오는 중...</div>
      </div>
    )
  }

  /* ── 완료 화면 ── */
  if (createdPlan && dest) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center space-y-6">
        <div className="text-6xl animate-bounce">{dest.emoji}</div>
        <div>
          <h1 className="text-2xl font-extrabold text-toss-ink">박제 완료! 🎉</h1>
          <p className="text-toss-gray mt-2 leading-relaxed">
            {dest.city} 왕복 {lockedPrice.toLocaleString()}원,<br />
            이제 이 가격은 영원히 내 거예요.
          </p>
        </div>
        <div className="w-full bg-toss-lightgray rounded-2xl p-4 space-y-2 text-left">
          {[
            ['월 납입액', `${monthlyAmount.toLocaleString()}원`],
            ['적금 기간', `${months}개월`],
            ['만기 예상 이자', `+${expectedInterest.toLocaleString()}원 ☕`],
            ['카드 백스톱', cardBackstop ? '✅ 활성화' : '미사용'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between text-sm">
              <span className="text-toss-gray">{k}</span>
              <span className="font-bold text-toss-ink">{v}</span>
            </div>
          ))}
        </div>
        <button
          onClick={() => router.push(`/plan/${createdPlan.id}`)}
          className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base"
        >
          진행 현황 보기 →
        </button>
        <button onClick={() => router.push('/')} className="text-sm text-toss-gray">
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  /* ── Step 1: 목적지 선택 ── */
  if (step === 1) {
    return (
      <div className="min-h-screen">
        <StepHeader
          step={1}
          total={4}
          title="어디로 가고 싶어요?"
          subtitle="오늘 가격으로 박제할 목적지를 골라요"
          onBack={() => router.push('/')}
        />
        <div className="px-5 pt-4 space-y-3 pb-4">
          {DESTINATIONS.map((d) => (
            <DestinationCard
              key={d.id}
              destination={d}
              simulatedDay={simulatedDay}
              onClick={() => {
                setSelectedId(d.id)
                setStep(2)
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  /* ── Step 2: 가격 박제 확인 ── */
  if (step === 2 && dest) {
    return (
      <div className="min-h-screen">
        <StepHeader
          step={2}
          total={4}
          title={`${dest.city} 왕복\n${lockedPrice.toLocaleString()}원`}
          subtitle="이 가격을 오늘 박제할까요?"
          onBack={() => { setStep(1); setSelectedId(null) }}
        />
        <div className="px-5 pt-4 space-y-4">
          <div className="bg-toss-lightgray rounded-3xl p-6 text-center space-y-4">
            <div className="text-5xl">{dest.emoji}</div>
            <div>
              <p className="text-sm text-toss-gray">{dest.city} 왕복 · 이코노미 기준</p>
              <p className="text-3xl font-extrabold text-toss-ink mt-2 tabular-nums">
                {lockedPrice.toLocaleString()}원
              </p>
            </div>
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-3">
              <p className="text-xs text-orange-600 font-medium">
                ⚠️ 지금 잠그지 않으면 시중가는 계속 오를 수 있어요
              </p>
              <p className="text-xs text-orange-500 mt-0.5">{dest.tagline}</p>
            </div>
          </div>
          <button
            onClick={() => setStep(3)}
            className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base"
          >
            이 값, 박제하기 🔒
          </button>
          <button
            onClick={() => { setStep(1); setSelectedId(null) }}
            className="w-full text-toss-gray text-sm py-2"
          >
            다른 목적지 고르기
          </button>
        </div>
      </div>
    )
  }

  /* ── Step 3: 적금 설계 ── */
  if (step === 3 && dest) {
    return (
      <div className="min-h-screen">
        <StepHeader
          step={3}
          total={4}
          title="적금 기간을 고르세요"
          subtitle="매월 얼마씩 나눠 모을지 선택해요"
          onBack={() => setStep(2)}
        />
        <div className="px-5 pt-4 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            {([3, 6, 12] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMonths(m)}
                className={`py-5 rounded-2xl font-bold text-xl border-2 transition-all ${
                  months === m
                    ? 'border-toss-blue bg-blue-50 text-toss-blue'
                    : 'border-toss-border text-toss-gray'
                }`}
              >
                {m}
                <span className="text-sm font-medium ml-0.5">개월</span>
              </button>
            ))}
          </div>

          <div className="bg-toss-lightgray rounded-2xl p-4 space-y-3">
            {[
              { label: '잠금가', value: lockedPrice, color: '' },
              { label: '월 납입액', value: monthlyAmount, color: 'text-toss-blue font-bold' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex justify-between">
                <span className="text-sm text-toss-gray">{label}</span>
                <MoneyText amount={value} size="sm" className={color || 'font-semibold'} />
              </div>
            ))}
            <div className="flex justify-between border-t border-toss-border pt-3">
              <span className="text-sm text-toss-gray">만기 예상 이자</span>
              <MoneyText amount={expectedInterest} size="sm" className="font-semibold text-toss-mint" />
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl px-4 py-3">
            <p className="text-xs text-toss-blue">
              ☕ 만기 이자 {expectedInterest.toLocaleString()}원으로 공항 커피는 거뜬해요
            </p>
          </div>

          <button
            onClick={() => setStep(4)}
            className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base"
          >
            다음
          </button>
        </div>
      </div>
    )
  }

  /* ── Step 4: 최종 확인 ── */
  if (step === 4 && dest) {
    return (
      <div className="min-h-screen">
        <StepHeader
          step={4}
          total={4}
          title="마지막 확인이에요"
          subtitle="카드 백스톱을 설정하면 더 안전해요"
          onBack={() => setStep(3)}
        />
        <div className="px-5 pt-4 space-y-4">
          {/* Summary */}
          <div className="border border-toss-border rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{dest.emoji}</span>
              <div>
                <p className="font-bold text-toss-ink">{dest.city} 여행 적금</p>
                <p className="text-xs text-toss-gray">
                  {months}개월 · 월 {monthlyAmount.toLocaleString()}원
                </p>
              </div>
            </div>
            <div className="border-t border-toss-border pt-3 space-y-2">
              {[
                ['잠금가', `${lockedPrice.toLocaleString()}원`, ''],
                ['만기 예상 이자', `+${expectedInterest.toLocaleString()}원`, 'text-toss-mint'],
              ].map(([k, v, c]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span className="text-toss-gray">{k}</span>
                  <span className={`font-semibold ${c}`}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card backstop toggle */}
          <div className="border border-toss-border rounded-2xl p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="font-semibold text-toss-ink">💳 카드 백스톱</p>
                <p className="text-xs text-toss-gray mt-1 leading-relaxed">
                  한 달 납입 못 해도 토스카드가 받쳐줘요.<br />
                  카드값 920,500원 내는 달에도 끄떡없어요!
                </p>
              </div>
              <button
                onClick={() => setCardBackstop((v) => !v)}
                aria-pressed={cardBackstop}
                className={`relative w-12 h-6 rounded-full transition-colors shrink-0 mt-0.5 ${
                  cardBackstop ? 'bg-toss-blue' : 'bg-toss-border'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    cardBackstop ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          <button
            onClick={handleCreate}
            className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base active:scale-[0.98] transition-transform"
          >
            박제 완료! 🔒
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default function NewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-screen">
          <div className="animate-pulse text-toss-gray text-sm">불러오는 중...</div>
        </div>
      }
    >
      <NewPlanFlow />
    </Suspense>
  )
}
