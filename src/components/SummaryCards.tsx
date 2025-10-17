import type { FootprintSummary } from '../types'

interface SummaryCardsProps {
  summary: FootprintSummary
  activeDays: number
}

const categoryLabels = {
  transport: 'Transport',
  food: 'Food',
  energy: 'Home energy',
} as const

export function SummaryCards({ summary, activeDays }: SummaryCardsProps) {
  const topCategory = summary.byCategory[0]
  const averagePerDay = activeDays > 0 ? summary.total / activeDays : 0

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <article className="rounded-2xl bg-brand text-white p-6 shadow-md">
        <h2 className="text-sm uppercase tracking-wide text-brand-light/80">
          Total emissions (kg CO₂e)
        </h2>
        <p className="mt-3 text-4xl font-semibold">{summary.total.toFixed(2)}</p>
        <p className="mt-4 text-sm text-brand-light">
          {activeDays > 1
            ? `${averagePerDay.toFixed(2)} per active day`
            : 'Log more days to see your average'}
        </p>
      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600">
          Biggest contributor
        </h3>
        {topCategory ? (
          <div className="mt-4">
            <p className="text-2xl font-semibold text-slate-900">
              {categoryLabels[topCategory.category]}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              {topCategory.total.toFixed(2)} kg CO₂e tracked so far
            </p>
          </div>
        ) : (
          <p className="mt-4 text-sm text-slate-500">
            Add entries to highlight your main source.
          </p>
        )}
      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-600">Breakdown</h3>
        <ul className="mt-4 space-y-2 text-sm text-slate-600">
          {summary.byCategory.map((item) => (
            <li key={item.category} className="flex items-center justify-between">
              <span>{categoryLabels[item.category]}</span>
              <span className="font-semibold text-slate-900">
                {item.total.toFixed(2)} kg
              </span>
            </li>
          ))}
          {!summary.byCategory.length ? (
            <li className="text-xs text-slate-500">
              Track activities to see the category breakdown.
            </li>
          ) : null}
        </ul>
      </article>
    </section>
  )
}
