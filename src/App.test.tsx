import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('Carbon Footprint Tracker', () => {
  it('tracks an activity and updates totals with recommendations', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /understand your impact/i }),
    ).toBeInTheDocument()

    const amountInput = screen.getByLabelText(/amount/i)
    await user.clear(amountInput)
    await user.type(amountInput, '10')

    await user.click(screen.getByRole('button', { name: /save activity/i }))

  const breakdownCard = screen.getByText(/breakdown/i).closest('article')
    expect(breakdownCard).toBeTruthy()

  const totalCard = screen.getByText(/Total emissions/i).closest('article')
  expect(totalCard).toBeTruthy()
  expect(within(totalCard as HTMLElement).getByText(/1\.92/)).toBeInTheDocument()

    const table = await screen.findByRole('table')
    const firstRow = within(table).getAllByRole('row')[1]
    expect(within(firstRow).getByText(/car - petrol/i)).toBeInTheDocument()
    expect(within(firstRow).getByText(/1.92/)).toBeInTheDocument()

    const recommendationList = await screen.findByText(/personalized recommendations/i)
    expect(recommendationList).toBeInTheDocument()
  })
})
