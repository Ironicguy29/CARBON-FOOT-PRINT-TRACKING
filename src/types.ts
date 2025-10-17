export type ActivityCategory = 'transport' | 'food' | 'energy'

export interface EmissionFactor {
  id: string
  name: string
  unit: 'km' | 'meal' | 'kwh'
  description?: string
  value: number
}

export type EmissionFactorMap = Record<ActivityCategory, EmissionFactor[]>

export interface ActivityInput {
  category: ActivityCategory
  factorId: string
  amount: number
  notes?: string
  date: string
}

export interface ActivityEntry extends ActivityInput {
  id: string
  emissionKg: number
  createdAt: string
}

export interface CategoryTotal {
  category: ActivityCategory
  total: number
}

export interface FootprintSummary {
  total: number
  byCategory: CategoryTotal[]
}

export interface Recommendation {
  id: string
  title: string
  detail: string
  impact: 'high' | 'medium' | 'low'
}
