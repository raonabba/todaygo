'use client'
import Link from 'next/link'
import { usePlans } from '@/hooks/usePlans'
import { DESTINATIONS, MOCK_ACCOUNTS } from '@/lib/mockData'
import { getMarketPrice, getDaysRemaining, getProgress, getSavings, isPlanCompleted } from '@/lib/simulation'
import MoneyText from '@/components/MoneyText'
import DDayBadge from '@/components/DDayBadge'
import ProgressGauge from '@/components/ProgressGauge'

export default function HomePage() {
  const { plans, simulatedDay, mounted } = usePlans()

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-pulse text-toss-gray text-sm">불러오는 중...</div>
      </div>
    )
  }

  const activePlans = plans.filter(
    (p) => p.status === 'active' && !isPlanCompleted(p, simulatedDay),
  )

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-5 pt-6 pb-3 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-toss-ink tracking-tight">오늘가</span>
            <span className="text-xl">✈️</span>
          </div>
          <p className="text-xs text-toss-gray mt-0.5">그 항공권, 오늘 값으로 박제했다.</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-toss-lightgray flex items-center justify-center">
          <span className="text-base">👤</span>
        </div>
      </header>

      {/* Witty banner — Toss 스크린샷 오마주 */}
      <div className="mx-5 mb-5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4">
        <p className="text-sm font-semibold text-toss-ink">
          💳 외화통장 잔액 <span className="text-toss-blue font-bold">2원</span>이어도 괜찮아요.
        </p>
        <p className="text-xs text-toss-gray mt-1 leading-relaxed">
          오늘가로 도쿄 389,000원 잠가두면, 나중에 얼마가 되든 내 가격이에요.
        </p>
      </div>

      {/* Mock accounts — 토스뱅크 화면 패러디 */}
      <section className="mx-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-toss-ink text-sm">내 계좌 현황</h2>
          <button className="text-xs text-toss-blue font-medium">모두보기</button>
        </div>
        <div className="bg-toss-lightgray rounded-2xl px-4 py-3 space-y-3">
          {MOCK_ACCOUNTS.map((acc) => (
            <div key={acc.name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">{acc.tag}</span>
                <div>
                  <p className="text-sm font-medium text-toss-ink">{acc.name}</p>
                  <p className="text-[11px] text-toss-gray">{acc.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <MoneyText amount={acc.balance} size="sm" className="font-semibold text-toss-ink" />
                <button className="ml-2 text-[11px] text-toss-gray border border-toss-border rounded-lg px-2 py-0.5 hover:border-toss-blue transition-colors">
                  송금
                </button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-1 border-t border-toss-border">
            <div className="flex items-center gap-3">
              <span className="text-xl">🏠</span>
              <div>
                <p className="text-sm font-medium text-toss-ink">NH 전세대출</p>
                <p className="text-[11px] text-toss-gray">2억 9천 있어도 발리는 가야지</p>
              </div>
            </div>
            <MoneyText amount={290000000} size="sm" className="text-toss-gray" />
          </div>
        </div>

        {/* 6월 지출 요약 */}
        <div className="mt-3 bg-toss-lightgray rounded-2xl px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-toss-ink">6월에 쓴 돈</p>
            <p className="text-[11px] text-toss-gray">8일 뒤 카드값 920,500원 남음</p>
          </div>
          <div className="text-right">
            <MoneyText amount={1602077} size="sm" className="font-bold text-toss-ink" />
            <button className="block mt-0.5 text-[11px] text-toss-blue font-medium ml-auto">
              새 내역 10건 +
            </button>
          </div>
        </div>
      </section>

      {/* Active plans */}
      <section className="mx-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-toss-ink">박제된 여행</h2>
          {activePlans.length > 0 && (
            <Link href="/plans" className="text-xs text-toss-blue font-medium">
              전체보기
            </Link>
          )}
        </div>

        {activePlans.length === 0 ? (
          <div className="bg-toss-lightgray rounded-2xl p-6 text-center space-y-3">
            <div className="text-4xl">✈️</div>
            <p className="font-bold text-toss-ink">아직 박제한 여행이 없어요</p>
            <p className="text-xs text-toss-gray leading-relaxed">
              통장 이자 3원씩 기다리다간<br />비행기 표 두 배 오를지도요
            </p>
            <Link
              href="/products"
              className="inline-block mt-2 bg-toss-blue text-white text-sm font-semibold px-6 py-2.5 rounded-xl"
            >
              첫 여행 박제하기 🔒
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {activePlans.slice(0, 3).map((plan) => {
              const dest = DESTINATIONS.find((d) => d.id === plan.destinationId)
              if (!dest) return null
              const daysLeft = getDaysRemaining(plan, simulatedDay)
              const progress = getProgress(plan, simulatedDay)
              const mktPrice = getMarketPrice(dest, simulatedDay)
              const savings = getSavings(plan.lockedPrice, mktPrice)

              return (
                <Link key={plan.id} href={`/plan/${plan.id}`} className="block">
                  <div className="bg-white border border-toss-border rounded-2xl p-4 hover:border-toss-blue transition-colors space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{dest.emoji}</span>
                        <div>
                          <p className="font-bold text-toss-ink">{dest.city}</p>
                          <p className="text-xs text-toss-gray">{plan.months}개월 적금</p>
                        </div>
                      </div>
                      <DDayBadge days={daysLeft} />
                    </div>
                    <ProgressGauge
                      percent={progress}
                      paid={plan.paidInstallments}
                      total={plan.months}
                    />
                    {savings > 0 && (
                      <div className="bg-green-50 rounded-xl px-3 py-2 flex items-center gap-2">
                        <span className="text-sm">💰</span>
                        <span className="text-sm font-semibold text-green-700">
                          지금보다 {savings.toLocaleString()}원 이득 중
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      {/* Live ticker */}
      <section className="mx-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-toss-ink">지금 항공권 시세</h2>
          <span className="text-xs text-toss-gray bg-toss-lightgray px-2 py-0.5 rounded-full">
            D+{simulatedDay}일
          </span>
        </div>
        <div className="rounded-2xl border border-toss-border divide-y divide-toss-border overflow-hidden">
          {DESTINATIONS.map((dest) => {
            const price = getMarketPrice(dest, simulatedDay)
            const base = dest.basePriceToday
            const diff = price - base
            return (
              <div key={dest.id} className="flex items-center justify-between px-4 py-3 bg-white">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{dest.emoji}</span>
                  <span className="text-sm font-medium text-toss-ink">{dest.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MoneyText amount={price} size="sm" className="font-semibold" />
                  <span
                    className={`text-xs font-medium tabular-nums ${diff >= 0 ? 'text-toss-red' : 'text-toss-mint'}`}
                  >
                    {diff >= 0 ? '▲' : '▼'}
                    {Math.abs(diff).toLocaleString()}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Main CTA */}
      <div className="mx-5 mb-4">
        <Link
          href="/products"
          className="block w-full bg-toss-blue text-white text-center font-bold py-4 rounded-2xl text-base hover:bg-blue-600 active:scale-[0.98] transition-all"
        >
          새 여행 박제하기 🔒
        </Link>
      </div>
    </div>
  )
}
