import type { Recommendation } from '../types'

const impactStyles: Record<Recommendation['impact'], string> = {
  high: 'bg-rose-100 text-rose-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-emerald-100 text-emerald-700',
}

const impactLabels: Record<Recommendation['impact'], string> = {
  high: 'High impact',
  medium: 'Medium impact',
  low: 'Quick win',
}

interface RecommendationListProps {
  recommendations: Recommendation[]
  total: number
}

export function RecommendationList({ recommendations, total }: RecommendationListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Personalized recommendations
          </h2>
          <p className="text-sm text-slate-500">
            We analyse your footprint to highlight the next best step.
          </p>
        </div>
        <span className="hidden rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase text-brand md:inline-flex">
          {total.toFixed(2)} kg tracked
        </span>
      </header>

      <ul className="mt-4 space-y-4">
        {recommendations.map((item) => (
          <li key={item.id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${impactStyles[item.impact]}`}
              >
                {impactLabels[item.impact]}
              </span>
            </div>
          </li>
        ))}
        {!recommendations.length ? (
          <li className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
            Log a few activities to unlock actionable tips.
          </li>
        ) : null}
      </ul>
    </section>
  )
}
