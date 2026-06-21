'use client'
import Link from 'next/link'
import { usePlans } from '@/hooks/usePlans'
import { DESTINATIONS } from '@/lib/mockData'
import {
  getMarketPrice,
  getDaysRemaining,
  getProgress,
  getSavings,
  isPlanCompleted,
} from '@/lib/simulation'
import DDayBadge from '@/components/DDayBadge'
import ProgressGauge from '@/components/ProgressGauge'
import MoneyText from '@/components/MoneyText'
import type { SavingsPlan } from '@/lib/types'

export default function PlansPage() {
  const { plans, simulatedDay, mounted } = usePlans()

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-toss-gray text-sm">불러오는 중...</div>
      </div>
    )
  }

  const active = plans.filter((p) => p.status === 'active' && !isPlanCompleted(p, simulatedDay))
  const done = plans.filter((p) => p.status === 'completed' || isPlanCompleted(p, simulatedDay))

  return (
    <div className="min-h-screen">
      <header className="px-5 pt-6 pb-3">
        <h1 className="text-2xl font-bold text-toss-ink">내 여행</h1>
        <p className="text-sm text-toss-gray mt-1">박제된 여행 {plans.length}개</p>
      </header>

      {plans.length === 0 ? (
        <div className="px-5">
          <div className="bg-toss-lightgray rounded-2xl p-8 text-center space-y-4">
            <div className="text-5xl">✈️</div>
            <p className="font-bold text-toss-ink">아직 박제된 여행이 없어요</p>
            <p className="text-sm text-toss-gray leading-relaxed">
              47,356원 통장 이자 3원씩 쌓이는 동안<br />비행기 표는 올라요
            </p>
            <Link
              href="/products"
              className="inline-block bg-toss-blue text-white text-sm font-semibold px-6 py-3 rounded-xl"
            >
              상품 보러 가기
            </Link>
          </div>
        </div>
      ) : (
        <div className="px-5 space-y-6">
          {active.length > 0 && (
            <section>
              <h2 className="font-bold text-toss-ink mb-3">진행 중 ({active.length})</h2>
              <div className="space-y-3">
                {active.map((p) => (
                  <PlanCard key={p.id} plan={p} simulatedDay={simulatedDay} />
                ))}
              </div>
            </section>
          )}
          {done.length > 0 && (
            <section>
              <h2 className="font-bold text-toss-ink mb-3">발권 가능 ({done.length})</h2>
              <div className="space-y-3">
                {done.map((p) => (
                  <PlanCard key={p.id} plan={p} simulatedDay={simulatedDay} completed />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}

function PlanCard({
  plan,
  simulatedDay,
  completed = false,
}: {
  plan: SavingsPlan
  simulatedDay: number
  completed?: boolean
}) {
  const dest = DESTINATIONS.find((d) => d.id === plan.destinationId)
  if (!dest) return null
  const daysLeft = getDaysRemaining(plan, simulatedDay)
  const progress = getProgress(plan, simulatedDay)
  const mktPrice = getMarketPrice(dest, simulatedDay)
  const savings = getSavings(plan.lockedPrice, mktPrice)

  return (
    <Link href={`/plan/${plan.id}`} className="block">
      <div
        className={`bg-white border rounded-2xl p-4 space-y-3 hover:shadow-sm transition-all active:scale-[0.98] ${
          completed ? 'border-toss-mint' : 'border-toss-border'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{dest.emoji}</span>
            <div>
              <p className="font-bold text-toss-ink">{dest.city}</p>
              <p className="text-xs text-toss-gray">{plan.months}개월 적금</p>
            </div>
          </div>
          {completed ? (
            <span className="bg-toss-mint text-white text-xs px-2.5 py-1 rounded-full font-semibold">
              발권 가능 ✈️
            </span>
          ) : (
            <DDayBadge days={daysLeft} />
          )}
        </div>

        {!completed && (
          <ProgressGauge
            percent={progress}
            paid={plan.paidInstallments}
            total={plan.months}
          />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-xs text-toss-gray">잠금가</span>
            <MoneyText amount={plan.lockedPrice} size="sm" className="text-toss-ink font-semibold" />
          </div>
          {savings > 0 && (
            <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
              💰 {savings.toLocaleString()}원 이득
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
