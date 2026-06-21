import type { Destination, SavingsPlan } from './types'

export function getMarketPrice(destination: Destination, simulatedDay: number): number {
  const seed = destination.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const noise = Math.sin(simulatedDay * 0.7 + seed * 0.3) * 18000
  const drift = destination.basePriceToday * destination.driftRate * (simulatedDay / 30)
  return Math.round(destination.basePriceToday + drift + noise)
}

export function getSavings(lockedPrice: number, currentMarketPrice: number): number {
  return currentMarketPrice - lockedPrice
}

export function getExpectedInterest(lockedPrice: number, months: number): number {
  return Math.round(lockedPrice * 0.03 * (months / 12) / 2)
}

export function getDaysRemaining(plan: SavingsPlan, simulatedDay: number): number {
  const totalDays = plan.months * 30
  const elapsed = simulatedDay - plan.simulatedDayAtCreation
  return Math.max(0, totalDays - elapsed)
}

export function getProgress(plan: SavingsPlan, simulatedDay: number): number {
  const totalDays = plan.months * 30
  const elapsed = simulatedDay - plan.simulatedDayAtCreation
  return Math.min(100, Math.round((elapsed / totalDays) * 100))
}

export function isPlanCompleted(plan: SavingsPlan, simulatedDay: number): boolean {
  return getDaysRemaining(plan, simulatedDay) === 0
}
