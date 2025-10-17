import emissionFactorData from '../data/emissionFactors.json'
import type {
  ActivityCategory,
  ActivityEntry,
  ActivityInput,
  EmissionFactor,
  EmissionFactorMap,
  FootprintSummary,
  Recommendation,
} from '../types'

export const emissionFactors = emissionFactorData as EmissionFactorMap

export const STORAGE_KEY = 'carbon-footprint-tracker:entries'

export function getEmissionFactor(
  category: ActivityCategory,
  factorId: string,
): EmissionFactor | undefined {
  return emissionFactors[category].find((factor) => factor.id === factorId)
}

export function computeEmissionKg(amount: number, factor: EmissionFactor): number {
  return Number((amount * factor.value).toFixed(2))
}

export function createEntry(input: ActivityInput): ActivityEntry {
  const factor = getEmissionFactor(input.category, input.factorId)

  if (!factor) {
    throw new Error('Unknown emission factor requested')
  }

  return {
    ...input,
    emissionKg: computeEmissionKg(input.amount, factor),
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
}

export function summariseEntries(entries: ActivityEntry[]): FootprintSummary {
  const byCategoryMap = new Map<ActivityCategory, number>([
    ['transport', 0],
    ['food', 0],
    ['energy', 0],
  ])

  for (const entry of entries) {
    byCategoryMap.set(
      entry.category,
      Number((byCategoryMap.get(entry.category)! + entry.emissionKg).toFixed(2)),
    )
  }

  const byCategory = Array.from(byCategoryMap.entries())
    .map(([category, total]) => ({ category, total }))
    .filter((item) => item.total > 0)
    .sort((a, b) => b.total - a.total)

  const total = Number(
    entries.reduce((sum, entry) => sum + entry.emissionKg, 0).toFixed(2),
  )

  return { total, byCategory }
}

function deriveImpactLevel(share: number): Recommendation['impact'] {
  if (share >= 0.6) return 'high'
  if (share >= 0.3) return 'medium'
  return 'low'
}

export function buildRecommendations(
  entries: ActivityEntry[],
  summary: FootprintSummary,
): Recommendation[] {
  if (!entries.length) {
    return [
      {
        id: 'start-tracking',
        title: 'Start logging activities',
        detail:
          'Record today’s transport, food, and energy actions to reveal your baseline footprint.',
        impact: 'medium',
      },
    ]
  }

  const topCategory = summary.byCategory[0]
  const topShare = topCategory ? topCategory.total / Math.max(summary.total, 1) : 0
  const recommendations: Recommendation[] = []

  if (topCategory) {
    const impact = deriveImpactLevel(topShare)

    if (topCategory.category === 'transport') {
      recommendations.push(
        {
          id: 'transport-shift',
          title: 'Swap one solo car trip for a lower-carbon option',
          detail:
            'Try public transit, cycling, or carpooling for your most frequent trip this week.',
          impact,
        },
        {
          id: 'transport-plan',
          title: 'Batch errands to cut distance',
          detail:
            'Plan routes to combine errands and reduce total kilometres driven each day.',
          impact: impact === 'high' ? 'high' : 'medium',
        },
      )
    }

    if (topCategory.category === 'food') {
      recommendations.push(
        {
          id: 'food-swap',
          title: 'Add more plant-forward meals',
          detail:
            'Replace the highest-impact meal (like beef) with a vegetarian alternative twice this week.',
          impact,
        },
        {
          id: 'food-plan',
          title: 'Plan climate-friendly menus',
          detail:
            'Batch-cook legumes and seasonal vegetables so lower-carbon meals are just as convenient.',
          impact: impact === 'high' ? 'high' : 'medium',
        },
      )
    }

    if (topCategory.category === 'energy') {
      recommendations.push(
        {
          id: 'energy-efficiency',
          title: 'Tackle the biggest home energy load',
          detail:
            'Schedule a home energy check: seal drafts, upgrade insulation, or install smart thermostats.',
          impact,
        },
        {
          id: 'energy-tariff',
          title: 'Shift usage to cleaner energy',
          detail:
            'Opt into green electricity or run energy-intensive appliances during off-peak hours.',
          impact: impact === 'high' ? 'high' : 'medium',
        },
      )
    }
  }

  const hasFlight = entries.some((entry) => entry.factorId.startsWith('flight'))
  if (hasFlight) {
    recommendations.push({
      id: 'flight-offset',
      title: 'Reduce or offset frequent flights',
      detail:
        'Bundle trips, choose rail for routes under 1000 km, or offset emissions through vetted programs.',
      impact: 'high',
    })
  }

  const largeEntry = entries.find((entry) => entry.emissionKg >= 10)
  if (largeEntry) {
    recommendations.push({
      id: 'highlight-large-entry',
      title: 'Break down your largest emission source',
      detail:
        'Identify why this activity is high and experiment with alternatives or efficiency tweaks.',
      impact: 'high',
    })
  }

  if (!recommendations.length) {
    recommendations.push({
      id: 'keep-tracking',
      title: 'Keep building the habit',
      detail:
        'Log activities daily for a full picture, then set a weekly target to stay under your footprint goal.',
      impact: 'low',
    })
  }

  return recommendations.slice(0, 4)
}
