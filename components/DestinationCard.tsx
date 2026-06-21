import type { Destination } from '@/lib/types'
import { getMarketPrice } from '@/lib/simulation'
import MoneyText from './MoneyText'

interface Props {
  destination: Destination
  simulatedDay: number
  onClick?: () => void
  compact?: boolean
}

export default function DestinationCard({ destination, simulatedDay, onClick, compact }: Props) {
  const marketPrice = getMarketPrice(destination, simulatedDay)

  if (compact) {
    return (
      <button
        onClick={onClick}
        className="w-full text-left bg-white rounded-2xl p-4 border border-toss-border hover:border-toss-blue transition-all active:scale-[0.98]"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{destination.emoji}</span>
            <div>
              <p className="font-bold text-toss-ink">{destination.city}</p>
              <p className="text-xs text-toss-gray">{destination.country} · {destination.airport}</p>
            </div>
          </div>
          <div className="text-right">
            <MoneyText amount={marketPrice} size="md" className="font-bold text-toss-ink" />
            <p className="text-xs text-toss-red mt-0.5">▲ 오르는 중</p>
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white rounded-3xl p-5 border border-toss-border hover:border-toss-blue hover:shadow-sm transition-all active:scale-[0.98] space-y-3"
    >
      <div className="flex items-start justify-between">
        <div>
          <span className="text-4xl">{destination.emoji}</span>
          <div className="mt-2">
            <p className="text-lg font-bold text-toss-ink">{destination.city}</p>
            <p className="text-sm text-toss-gray">{destination.country} · {destination.airport}</p>
          </div>
        </div>
        <div className="text-right">
          <MoneyText amount={marketPrice} size="lg" className="text-toss-ink" />
          <p className="text-xs text-toss-red mt-0.5 font-medium">▲ 오르는 중</p>
        </div>
      </div>
      <p className="text-xs text-toss-gray leading-relaxed border-t border-toss-border pt-3">
        {destination.tagline}
      </p>
    </button>
  )
}
