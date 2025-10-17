import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { emissionFactors } from '../lib/footprint'
import type { ActivityCategory, ActivityInput, EmissionFactor } from '../types'

interface ActivityFormProps {
  onSubmit: (input: ActivityInput) => void
}

function getDefaultFactor(category: ActivityCategory): EmissionFactor {
  return emissionFactors[category][0]
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

export function ActivityForm({ onSubmit }: ActivityFormProps) {
  const [category, setCategory] = useState<ActivityCategory>('transport')
  const [factorId, setFactorId] = useState(getDefaultFactor('transport').id)
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')
  const [date, setDate] = useState(todayISO())

  const factorsForCategory = useMemo(
    () => emissionFactors[category],
    [category],
  )

  useEffect(() => {
    if (!factorsForCategory.some((factor) => factor.id === factorId)) {
      setFactorId(factorsForCategory[0].id)
    }
  }, [category, factorId, factorsForCategory])

  const selectedFactor = factorsForCategory.find((factor) => factor.id === factorId)

  function resetForm() {
    setAmount('')
    setNotes('')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!selectedFactor) return

    const numericAmount = Number.parseFloat(amount)
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return
    }

    onSubmit({
      category,
      factorId,
      amount: Number(numericAmount.toFixed(2)),
      notes: notes.trim() || undefined,
      date,
    })
    resetForm()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Log today’s activity
        </h2>
        <p className="text-sm text-slate-500">
          Enter what you did and we’ll calculate the emissions instantly.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as ActivityCategory)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="transport">Transport</option>
            <option value="food">Food</option>
            <option value="energy">Home energy</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Activity type
          <select
            value={factorId}
            onChange={(event) => setFactorId(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            {factorsForCategory.map((factor) => (
              <option key={factor.id} value={factor.id}>
                {factor.name}
              </option>
            ))}
          </select>
          {selectedFactor?.description ? (
            <p className="text-xs text-slate-500">{selectedFactor.description}</p>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Amount
          <div className="flex items-center gap-2">
            <input
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              type="number"
              step="0.1"
              min="0"
              placeholder={`e.g. 12 ${selectedFactor?.unit ?? ''}`.trim()}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              required
            />
            <span className="min-w-[4rem] rounded-md bg-slate-100 px-2 py-1 text-center text-xs font-semibold uppercase text-slate-600">
              {selectedFactor?.unit}
            </span>
          </div>
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            max={todayISO()}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-slate-700">
        Notes (optional)
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={2}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          placeholder="Add context such as who you travelled with"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Save activity
        </button>
        <button
          type="button"
          onClick={resetForm}
          className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:border-brand hover:text-brand"
        >
          Clear
        </button>
        <p className="text-xs text-slate-500">
          Emission factors are estimates—use your own data if available.
        </p>
      </div>
    </form>
  )
}
