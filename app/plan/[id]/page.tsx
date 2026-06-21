'use client'
export const runtime = 'edge'
import { useParams, useRouter } from 'next/navigation'
import { usePlans } from '@/hooks/usePlans'
import { DESTINATIONS } from '@/lib/mockData'
import {
  getMarketPrice,
  getDaysRemaining,
  getProgress,
  getSavings,
  getExpectedInterest,
  isPlanCompleted,
} from '@/lib/simulation'
import PriceCompareWidget from '@/components/PriceCompareWidget'
import ProgressGauge from '@/components/ProgressGauge'
import DDayBadge from '@/components/DDayBadge'
import MoneyText from '@/components/MoneyText'

export default function PlanDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { plans, simulatedDay, advanceDay, payInstallment, mounted } = usePlans()

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-toss-gray text-sm">불러오는 중...</div>
      </div>
    )
  }

  const plan = plans.find((p) => p.id === params.id)

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4 px-5">
        <div className="text-4xl">🔍</div>
        <p className="text-toss-gray font-medium">찾을 수 없는 여행 계획이에요</p>
        <button onClick={() => router.push('/')} className="text-toss-blue text-sm font-medium">
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  const dest = DESTINATIONS.find((d) => d.id === plan.destinationId)
  if (!dest) return null

  const daysLeft = getDaysRemaining(plan, simulatedDay)
  const progress = getProgress(plan, simulatedDay)
  const mktPrice = getMarketPrice(dest, simulatedDay)
  const savings = getSavings(plan.lockedPrice, mktPrice)
  const expectedInterest = getExpectedInterest(plan.lockedPrice, plan.months)
  const completed = isPlanCompleted(plan, simulatedDay) || plan.status === 'completed'
  const canPay = !completed && plan.paidInstallments < plan.months

  /* ── 만기 완료 화면 ── */
  if (completed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center space-y-6">
        <div className="text-6xl">🎉</div>
        <div>
          <h1 className="text-2xl font-extrabold text-toss-ink">만기 달성!</h1>
          <p className="text-toss-gray mt-2 leading-relaxed">
            {dest.city} 왕복 항공권을<br />박제가로 발권할 수 있어요 ✈️
          </p>
        </div>
        <div className="w-full bg-gradient-to-br from-toss-blue to-blue-700 rounded-3xl p-5 text-white space-y-3">
          {[
            ['내 잠금가', `${plan.lockedPrice.toLocaleString()}원`, ''],
            ['시중가와 차액', `+${Math.max(0, savings).toLocaleString()}원 아꼈어요`, 'text-green-300'],
            ['적금 이자 수령', `+${expectedInterest.toLocaleString()}원`, 'text-yellow-300'],
          ].map(([k, v, c]) => (
            <div key={k} className="flex justify-between">
              <span className="opacity-75 text-sm">{k}</span>
              <span className={`font-bold ${c}`}>{v}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-toss-gray">
          이자 {expectedInterest.toLocaleString()}원으로 공항 커피 한 잔 어때요? ☕
        </p>
        <button
          onClick={() => router.push('/')}
          className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base"
        >
          홈으로 돌아가기
        </button>
      </div>
    )
  }

  /* ── 진행 현황 화면 ── */
  return (
    <div className="min-h-screen">
      {/* Back + header */}
      <div className="px-5 pt-5 pb-3">
        <button
          onClick={() => router.back()}
          className="mb-4 flex items-center gap-1 text-toss-gray text-sm hover:text-toss-ink transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          뒤로
        </button>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{dest.emoji}</span>
            <div>
              <h1 className="text-xl font-bold text-toss-ink">{dest.city} 여행 적금</h1>
              <p className="text-sm text-toss-gray">
                {plan.months}개월 · 잠금가 {plan.lockedPrice.toLocaleString()}원
              </p>
            </div>
          </div>
          <DDayBadge days={daysLeft} />
        </div>
      </div>

      <div className="px-5 space-y-4 pb-6">
        {/* ★ 시그니처 위젯 */}
        <PriceCompareWidget
          lockedPrice={plan.lockedPrice}
          marketPrice={mktPrice}
          city={dest.city}
        />

        {/* 납입 현황 */}
        <div className="bg-white border border-toss-border rounded-2xl p-4 space-y-3">
          <h2 className="font-bold text-toss-ink">납입 현황</h2>
          <ProgressGauge percent={progress} paid={plan.paidInstallments} total={plan.months} />
          <div className="grid grid-cols-2 gap-y-2 pt-1">
            {[
              ['월 납입액', `${plan.monthlyAmount.toLocaleString()}원`],
              ['남은 기간', `${daysLeft}일`],
              ['총 납입 예정', `${(plan.monthlyAmount * plan.months).toLocaleString()}원`],
              ['만기 이자', `+${expectedInterest.toLocaleString()}원`],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-xs text-toss-gray">{k}</p>
                <p className="text-sm font-semibold text-toss-ink">{v}</p>
              </div>
            ))}
          </div>
          {plan.cardBackstop && (
            <div className="bg-blue-50 rounded-xl px-3 py-2">
              <p className="text-xs text-toss-blue font-medium">💳 카드 백스톱 활성화됨</p>
            </div>
          )}
        </div>

        {/* 납입 버튼 */}
        {canPay && (
          <button
            onClick={() => payInstallment(plan.id)}
            className="w-full bg-toss-blue text-white font-bold py-4 rounded-2xl text-base active:scale-[0.98] transition-transform"
          >
            이번 달 납입하기 ({plan.paidInstallments + 1}/{plan.months}회) 💸
          </button>
        )}

        {/* 데모 빨리감기 */}
        <div className="border border-dashed border-toss-border rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-sm">🎮</span>
            <p className="text-sm font-semibold text-toss-ink">데모 — 시간 빨리감기</p>
          </div>
          <p className="text-xs text-toss-gray leading-relaxed">
            시간을 빨리 감으면 시중가가 오르고,<br />내 이득이 커지는 게 눈에 보여요
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => advanceDay(30)}
              className="flex-1 bg-toss-lightgray text-toss-ink text-sm font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              +30일 ⏩
            </button>
            <button
              onClick={() => advanceDay(90)}
              className="flex-1 bg-toss-lightgray text-toss-ink text-sm font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              +90일 ⏩⏩
            </button>
          </div>
          <p className="text-xs text-center text-toss-gray">
            현재 시뮬레이션 D+{simulatedDay}일
          </p>
        </div>
      </div>
    </div>
  )
}
