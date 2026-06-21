'use client'
import { useState, useEffect, useCallback } from 'react'
import type { SavingsPlan } from '@/lib/types'

const PLANS_KEY = 'odalga_plans'
const DAY_KEY = 'odalga_day'

export function usePlans() {
  const [plans, setPlans] = useState<SavingsPlan[]>([])
  const [simulatedDay, setSimulatedDay] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const storedPlans = localStorage.getItem(PLANS_KEY)
    const storedDay = localStorage.getItem(DAY_KEY)
    if (storedPlans) setPlans(JSON.parse(storedPlans))
    if (storedDay) setSimulatedDay(parseInt(storedDay, 10))
    setMounted(true)
  }, [])

  const savePlans = useCallback((next: SavingsPlan[]) => {
    setPlans(next)
    localStorage.setItem(PLANS_KEY, JSON.stringify(next))
  }, [])

  const addPlan = useCallback(
    (plan: SavingsPlan) => savePlans([...plans, plan]),
    [plans, savePlans],
  )

  const updatePlan = useCallback(
    (id: string, updates: Partial<SavingsPlan>) =>
      savePlans(plans.map((p) => (p.id === id ? { ...p, ...updates } : p))),
    [plans, savePlans],
  )

  const advanceDay = useCallback(
    (days = 30) => {
      const next = simulatedDay + days
      setSimulatedDay(next)
      localStorage.setItem(DAY_KEY, String(next))
    },
    [simulatedDay],
  )

  const payInstallment = useCallback(
    (id: string) => {
      const plan = plans.find((p) => p.id === id)
      if (!plan) return
      const next = Math.min(plan.paidInstallments + 1, plan.months)
      updatePlan(id, {
        paidInstallments: next,
        status: next >= plan.months ? 'completed' : plan.status,
      })
    },
    [plans, updatePlan],
  )

  const resetAll = useCallback(() => {
    localStorage.removeItem(PLANS_KEY)
    localStorage.removeItem(DAY_KEY)
    setPlans([])
    setSimulatedDay(0)
  }, [])

  return { plans, simulatedDay, mounted, addPlan, updatePlan, advanceDay, payInstallment, resetAll }
}
