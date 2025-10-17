import { emissionFactors } from '../lib/footprint'
import type { ActivityEntry, EmissionFactor } from '../types'

interface ActivityListProps {
  entries: ActivityEntry[]
  onRemove: (id: string) => void
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(value))
}

function getFactor(entry: ActivityEntry): EmissionFactor | undefined {
  return emissionFactors[entry.category].find(
    (factor) => factor.id === entry.factorId,
  )
}

export function ActivityList({ entries, onRemove }: ActivityListProps) {
  if (!entries.length) {
    return (
      <div className="grid gap-2 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
        <p>No entries yet.</p>
        <p>Add your first activity to see your footprint build up.</p>
      </div>
    )
  }

  const sorted = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full border-separate border-spacing-y-2">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Activity</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Emissions (kg CO₂e)</th>
            <th className="px-4 py-3" aria-label="actions" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry) => {
            const factor = getFactor(entry)
            return (
              <tr key={entry.id} className="bg-white text-sm text-slate-700">
                <td className="px-4 py-3 font-medium text-slate-600">
                  {formatDate(entry.date)}
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold capitalize">
                    {factor?.name ?? entry.factorId}
                  </div>
                  <div className="text-xs text-slate-500">
                    {entry.category} {entry.notes ? `· ${entry.notes}` : ''}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {entry.amount} {factor?.unit}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  {entry.emissionKg.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onRemove(entry.id)}
                    className="rounded-md border border-slate-200 px-3 py-1 text-xs font-semibold uppercase text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
