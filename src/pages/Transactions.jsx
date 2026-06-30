import { useMemo, useState } from 'react'
import { Receipt, Filter } from 'lucide-react'
import { Page, PageHeader, SectionCard, EmptyState } from '../components/ui'
import TransactionList from '../features/transactions/TransactionList'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { monthKey, monthLabel, toDate } from '../lib/dateUtils'
import { formatMoney } from '../lib/currency'
import { totals } from '../lib/finance'

export default function Transactions() {
  const { settings, t } = useSettings()
  const { transactions, categories } = useStore()
  const [month, setMonth] = useState('all')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')

  // Distinct months present in the data (newest first).
  const months = useMemo(() => {
    const map = new Map()
    for (const tx of transactions) {
      const key = monthKey(tx.date)
      if (!map.has(key)) map.set(key, toDate(tx.date))
    }
    return [...map.entries()].sort((a, b) => b[0].localeCompare(a[0]))
  }, [transactions])

  const filtered = useMemo(() => {
    return transactions
      .filter((tx) => (month === 'all' ? true : monthKey(tx.date) === month))
      .filter((tx) => (category === 'all' ? true : tx.category === category))
      .filter((tx) => (type === 'all' ? true : tx.type === type))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [transactions, month, category, type])

  const sums = useMemo(() => totals(filtered), [filtered])
  const selectCls =
    'rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-text-primary outline-none focus:border-mint [color-scheme:dark]'

  return (
    <Page>
      <PageHeader title={t('transactions.title')} />

      {/* filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Filter size={14} />
        </span>
        <select value={month} onChange={(e) => setMonth(e.target.value)} className={selectCls}>
          <option value="all">{t('common.all')} · {t('transactions.filterMonth')}</option>
          {months.map(([key, date]) => (
            <option key={key} value={key}>
              {monthLabel(date, settings.language)}
            </option>
          ))}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
          <option value="all">{t('common.all')} · {t('transactions.filterType')}</option>
          <option value="income">{t('common.income')}</option>
          <option value="expense">{t('common.expense')}</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
          <option value="all">{t('common.all')} · {t('transactions.filterCategory')}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {t(`categories.${c.name}`)}
            </option>
          ))}
        </select>
      </div>

      {/* summary of current filter */}
      {filtered.length > 0 && (
        <div className="mb-4 grid grid-cols-3 gap-2">
          <SummaryPill label={t('common.income')} value={formatMoney(sums.income, settings.currency)} tone="income" />
          <SummaryPill label={t('common.expense')} value={formatMoney(sums.expense, settings.currency)} tone="expense" />
          <SummaryPill label={t('common.balance')} value={formatMoney(sums.balance, settings.currency)} tone="balance" />
        </div>
      )}

      <SectionCard>
        {filtered.length ? (
          <TransactionList transactions={filtered} />
        ) : (
          <EmptyState icon={Receipt}>
            {transactions.length ? t('transactions.empty') : t('transactions.emptyAll')}
          </EmptyState>
        )}
      </SectionCard>
    </Page>
  )
}

function SummaryPill({ label, value, tone }) {
  const color =
    tone === 'income' ? 'text-income' : tone === 'expense' ? 'text-expense' : 'text-text-primary'
  return (
    <div className="surface px-3 py-2">
      <p className="text-[11px] text-text-secondary">{label}</p>
      <p className={`money truncate text-sm font-semibold ${color}`}>{value}</p>
    </div>
  )
}
