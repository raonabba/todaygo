export interface Destination {
  id: string
  city: string
  country: string
  emoji: string
  airport: string
  basePriceToday: number
  driftRate: number
  tagline: string
  heroColor: string
}

export interface SavingsPlan {
  id: string
  destinationId: string
  months: 3 | 6 | 12
  lockedPrice: number
  monthlyAmount: number
  cardBackstop: boolean
  createdAt: string
  paidInstallments: number
  status: 'active' | 'completed' | 'cancelled'
  simulatedDayAtCreation: number
}
