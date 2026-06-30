import { inMonth, monthKey, lastMonths } from './dateUtils'

export function sumByType(transactions, type) {
  return transactions
    .filter((t) => t.type === type)
    .reduce((acc, t) => acc + (Number(t.amount) || 0), 0)
}

export function totals(transactions) {
  const income = sumByType(transactions, 'income')
  const expense = sumByType(transactions, 'expense')
  return { income, expense, balance: income - expense }
}

export function inMonthTx(transactions, monthDate) {
  return transactions.filter((t) => inMonth(t.date, monthDate))
}

// Breakdown of expense by category for a given list, sorted desc.
export function expenseByCategory(transactions) {
  const map = new Map()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) || 0) + (Number(t.amount) || 0))
  }
  return [...map.entries()]
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value)
}

// Income vs expense per month for the last `count` months.
export function monthlyTrend(transactions, count = 6, ref = new Date()) {
  const months = lastMonths(count, ref)
  const buckets = months.map((m) => ({
    month: m,
    key: monthKey(m),
    income: 0,
    expense: 0,
  }))
  const index = new Map(buckets.map((b) => [b.key, b]))
  for (const t of transactions) {
    const b = index.get(monthKey(t.date))
    if (!b) continue
    if (t.type === 'income') b.income += Number(t.amount) || 0
    else b.expense += Number(t.amount) || 0
  }
  return buckets
}
