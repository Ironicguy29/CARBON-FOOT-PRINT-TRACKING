import { useMemo } from 'react'
import { ActivityForm } from './components/ActivityForm'
import { ActivityList } from './components/ActivityList'
import { RecommendationList } from './components/RecommendationList'
import { SummaryCards } from './components/SummaryCards'
import { usePersistentState } from './hooks/usePersistentState'
import {
  STORAGE_KEY,
  buildRecommendations,
  createEntry,
  summariseEntries,
} from './lib/footprint'
import type { ActivityEntry, ActivityInput } from './types'

function countUniqueDays(entries: ActivityEntry[]): number {
  return new Set(entries.map((entry) => entry.date)).size
}

export default function App() {
  const [entries, setEntries] = usePersistentState<ActivityEntry[]>(
    STORAGE_KEY,
    () => [],
  )

  const summary = useMemo(() => summariseEntries(entries), [entries])
  const recommendations = useMemo(
    () => buildRecommendations(entries, summary),
    [entries, summary],
  )
  const activeDays = useMemo(() => countUniqueDays(entries), [entries])

  function handleAdd(input: ActivityInput) {
    setEntries((current) => [createEntry(input), ...current])
  }

  function handleRemove(id: string) {
    setEntries((current) => current.filter((entry) => entry.id !== id))
  }

  function handleReset() {
    if (window.confirm('Reset all logged activities?')) {
      setEntries(() => [])
    }
  }

  return (
    <div className="bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-6 rounded-3xl bg-gradient-to-r from-brand-dark to-brand p-8 text-white shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-wide text-brand-light/80">
                Carbon footprint tracker
              </p>
              <h1 className="mt-2 text-3xl font-semibold leading-snug sm:text-4xl">
                Understand your impact. Discover your next best action.
              </h1>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="hidden rounded-full border border-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white/90 transition hover:bg-white/10 sm:inline-flex"
            >
              Reset data
            </button>
          </div>
          <p className="max-w-2xl text-sm text-brand-light">
            Log transport, food, and home energy choices. We turn each entry into a
            footprint estimate and tailor recommendations so you can shrink your daily
            impact with confidence.
          </p>
        </header>

        <SummaryCards summary={summary} activeDays={activeDays} />

        <ActivityForm onSubmit={handleAdd} />

        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <ActivityList entries={entries} onRemove={handleRemove} />
          <RecommendationList recommendations={recommendations} total={summary.total} />
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="rounded-full border border-brand/40 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand shadow-sm transition hover:bg-brand hover:text-white sm:hidden"
        >
          Reset data
        </button>
      </div>
    </div>
  )
}
