'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePlans } from '@/hooks/usePlans'
import { DESTINATIONS } from '@/lib/mockData'
import DestinationCard from '@/components/DestinationCard'

type Filter = 'all' | 'asia' | 'europe'

const ASIA_IDS = ['tokyo', 'osaka', 'bangkok', 'danang', 'bali']

export default function ProductsPage() {
  const router = useRouter()
  const { simulatedDay } = usePlans()
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = DESTINATIONS.filter((d) => {
    if (filter === 'asia') return ASIA_IDS.includes(d.id)
    if (filter === 'europe') return d.id === 'paris'
    return true
  })

  return (
    <div className="min-h-screen">
      <header className="px-5 pt-6 pb-3">
        <h1 className="text-2xl font-bold text-toss-ink">오늘가 상품</h1>
        <p className="text-sm text-toss-gray mt-1">
          지금 잠그면 시중가 인상을 피할 수 있어요
        </p>
      </header>

      {/* Filter chips */}
      <div className="px-5 mb-4 flex gap-2">
        {([
          { key: 'all', label: '전체' },
          { key: 'asia', label: '🌏 아시아' },
          { key: 'europe', label: '🌍 유럽' },
        ] as const).map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === f.key
                ? 'bg-toss-blue text-white'
                : 'bg-toss-lightgray text-toss-gray'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Market day badge */}
      <div className="mx-5 mb-4 flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-2xl px-4 py-3">
        <span className="text-sm">📈</span>
        <p className="text-xs text-orange-700 font-medium">
          D+{simulatedDay}일 기준 시세 · 시중가는 계속 오르는 중입니다
        </p>
      </div>

      {/* Destination cards */}
      <div className="px-5 space-y-3 pb-4">
        {filtered.map((dest) => (
          <DestinationCard
            key={dest.id}
            destination={dest}
            simulatedDay={simulatedDay}
            onClick={() => router.push(`/new?dest=${dest.id}`)}
          />
        ))}
      </div>

      {/* Bottom CTA hint */}
      <div className="mx-5 mb-4 bg-blue-50 rounded-2xl px-4 py-3">
        <p className="text-xs text-toss-blue font-medium text-center">
          🔒 목적지 카드를 탭하면 바로 가격 박제를 시작할 수 있어요
        </p>
      </div>
    </div>
  )
}
