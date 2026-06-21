import MoneyText from './MoneyText'

interface Props {
  lockedPrice: number
  marketPrice: number
  city: string
}

export default function PriceCompareWidget({ lockedPrice, marketPrice, city }: Props) {
  const savings = marketPrice - lockedPrice
  const positive = savings > 0

  return (
    <div className="bg-gradient-to-br from-toss-blue to-blue-700 rounded-3xl p-5 text-white space-y-4">
      <p className="text-sm opacity-75">{city} 왕복 · 이코노미 기준</p>

      <div className="space-y-3">
        <div className="flex items-center justify-between bg-white/10 rounded-2xl px-4 py-3">
          <span className="text-sm opacity-80">오늘 시중가</span>
          <div className="flex items-center gap-2">
            <MoneyText amount={marketPrice} size="md" className="text-white opacity-60 line-through" />
            <span className="text-xs bg-red-400/80 px-2 py-0.5 rounded-full font-medium">▲ 오르는 중</span>
          </div>
        </div>

        <div className="flex items-center justify-between bg-white/15 rounded-2xl px-4 py-3">
          <span className="text-sm font-medium">내 잠금가 🔒</span>
          <MoneyText amount={lockedPrice} size="lg" className="text-white" />
        </div>
      </div>

      <div className="border-t border-white/20 pt-4">
        {positive ? (
          <div className="text-center space-y-1">
            <p className="text-xs opacity-70">지금 사는 것보다</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">💰</span>
              <MoneyText amount={savings} size="xl" className="text-white" />
              <span className="text-lg font-bold" style={{ color: '#86efac' }}>이득!</span>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p className="text-sm opacity-70">가격 박제 완료 — 시중가 오를 때까지 기다려요</p>
          </div>
        )}
      </div>
    </div>
  )
}
