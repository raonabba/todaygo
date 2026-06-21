'use client'
import { usePlans } from '@/hooks/usePlans'
import { DESTINATIONS } from '@/lib/mockData'
import { getMarketPrice, getSavings } from '@/lib/simulation'

export default function ProfilePage() {
  const { plans, simulatedDay, advanceDay, resetAll } = usePlans()

  const totalSavings = plans.reduce((acc, plan) => {
    const dest = DESTINATIONS.find((d) => d.id === plan.destinationId)
    if (!dest) return acc
    const mkt = getMarketPrice(dest, simulatedDay)
    return acc + Math.max(0, getSavings(plan.lockedPrice, mkt))
  }, 0)

  return (
    <div className="min-h-screen">
      <header className="px-5 pt-6 pb-4">
        <h1 className="text-2xl font-bold text-toss-ink">전체</h1>
      </header>

      {/* User card */}
      <div className="mx-5 mb-5 bg-gradient-to-br from-toss-blue to-blue-700 rounded-3xl p-5 text-white space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
            👤
          </div>
          <div>
            <p className="font-bold">오늘가 회원</p>
            <p className="text-sm opacity-75">외화통장 2원 보유 중 😅</p>
          </div>
        </div>
        <div className="bg-white/15 rounded-2xl px-4 py-3">
          <p className="text-xs opacity-75 mb-1">박제 덕분에 아낀 금액</p>
          <p className="text-2xl font-extrabold tabular-nums">
            {totalSavings > 0 ? `${totalSavings.toLocaleString()}원` : '—'}
          </p>
          {totalSavings === 0 && (
            <p className="text-xs opacity-60 mt-0.5">여행을 박제하면 이득이 쌓여요</p>
          )}
        </div>
      </div>

      <div className="px-5 space-y-4">
        {/* Demo controls */}
        <div className="bg-toss-lightgray rounded-2xl p-4 space-y-3">
          <h2 className="font-bold text-toss-ink">🎮 데모 컨트롤</h2>
          <p className="text-sm text-toss-gray">
            현재 시뮬레이션 D+{simulatedDay}일
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: '+30일', days: 30 },
              { label: '+90일', days: 90 },
              { label: '+180일', days: 180 },
              { label: '+365일', days: 365 },
            ].map(({ label, days }) => (
              <button
                key={label}
                onClick={() => advanceDay(days)}
                className="bg-white border border-toss-border rounded-xl py-3 text-sm font-semibold text-toss-ink hover:border-toss-blue transition-colors"
              >
                {label} ⏩
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              if (confirm('모든 데이터를 초기화할까요?')) resetAll()
            }}
            className="w-full bg-red-50 border border-red-200 rounded-xl py-3 text-sm font-semibold text-toss-red hover:bg-red-100 transition-colors"
          >
            전체 초기화
          </button>
        </div>

        {/* App info */}
        <div className="bg-white border border-toss-border rounded-2xl p-4 space-y-2">
          <h2 className="font-bold text-toss-ink">오늘가 정보</h2>
          <p className="text-sm text-toss-gray">v0.1.0 · 토스뱅크 아이디어톤 데모</p>
          <div className="border-t border-toss-border pt-3">
            <p className="text-xs text-toss-gray leading-relaxed">
              ※ 본 앱은 발표용 프로토타입입니다.<br />
              실제 결제 및 항공권 예매는 지원하지 않습니다.<br />
              시중가는 시뮬레이션 데이터를 사용합니다.
            </p>
          </div>
        </div>

        {/* Stats */}
        {plans.length > 0 && (
          <div className="bg-white border border-toss-border rounded-2xl p-4 space-y-3">
            <h2 className="font-bold text-toss-ink">내 통계</h2>
            <div className="grid grid-cols-3 gap-2">
              {[
                ['박제', `${plans.length}개`],
                ['진행 중', `${plans.filter((p) => p.status === 'active').length}개`],
                ['완료', `${plans.filter((p) => p.status === 'completed').length}개`],
              ].map(([k, v]) => (
                <div key={k} className="bg-toss-lightgray rounded-xl py-3 text-center">
                  <p className="text-lg font-extrabold text-toss-ink">{v}</p>
                  <p className="text-xs text-toss-gray mt-0.5">{k}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
