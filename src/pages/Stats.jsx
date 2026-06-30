import { useMemo } from 'react'
import { BarChart3, Crown } from 'lucide-react'
import { Page, PageHeader, SectionCard, EmptyState } from '../components/ui'
import CategoryBarChart from '../components/BarChart'
import TrendChart from '../components/TrendChart'
import CategoryIcon from '../components/CategoryIcon'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { expenseByCategory, monthlyTrend } from '../lib/finance'
import { formatMoney } from '../lib/currency'

export default function Stats() {
  const { settings, t } = useSettings()
  const { transactions, categoryById } = useStore()
  const cur = settings.currency

  const byCategory = useMemo(() => expenseByCategory(transactions), [transactions])
  const trend = useMemo(() => monthlyTrend(transactions, 6), [transactions])

  const hasData = transactions.length > 0
  const top = byCategory[0]
  const topCat = top ? categoryById(top.category) : null

  const avgExpense = useMemo(() => {
    const active = trend.filter((m) => m.income || m.expense)
    if (!active.length) return 0
    return active.reduce((acc, m) => acc + m.expense, 0) / active.length
  }, [trend])

  const savingsRate = useMemo(() => {
    const income = trend.reduce((a, m) => a + m.income, 0)
    const expense = trend.reduce((a, m) => a + m.expense, 0)
    if (!income) return 0
    return Math.round(((income - expense) / income) * 100)
  }, [trend])

  if (!hasData) {
    return (
      <Page>
        <PageHeader title={t('stats.title')} />
        <SectionCard>
          <EmptyState icon={BarChart3}>{t('stats.noData')}</EmptyState>
        </SectionCard>
      </Page>
    )
  }

  return (
    <Page>
      <PageHeader title={t('stats.title')} subtitle={t('stats.last6Months')} />

      {/* KPI row */}
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {topCat && (
          <SectionCard className="lg:col-span-1">
            <p className="mb-2 flex items-center gap-1.5 text-xs text-text-secondary">
              <Crown size={14} className="text-mint" /> {t('stats.topCategory')}
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-expense/15 text-expense">
                <CategoryIcon name={topCat.icon} size={17} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-text-primary">{t(`categories.${topCat.name}`)}</p>
                <p className="money text-xs text-text-secondary">{formatMoney(top.value, cur)}</p>
              </div>
            </div>
          </SectionCard>
        )}
        <Kpi label={t('stats.avgPerMonth')} value={formatMoney(avgExpense, cur)} />
        <Kpi label={t('stats.savingsRate')} value={`${savingsRate}%`} tone={savingsRate >= 0 ? 'income' : 'expense'} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SectionCard title={t('stats.incomeVsExpense')}>
          <TrendChart data={trend} />
        </SectionCard>

        <SectionCard title={t('stats.spendingPerCategory')}>
          {byCategory.length ? (
            <CategoryBarChart data={byCategory} />
          ) : (
            <EmptyState icon={BarChart3}>{t('stats.noData')}</EmptyState>
          )}
        </SectionCard>
      </div>
    </Page>
  )
}

function Kpi({ label, value, tone }) {
  const color = tone === 'income' ? 'text-income' : tone === 'expense' ? 'text-expense' : 'text-text-primary'
  return (
    <div className="surface flex flex-col justify-center p-4">
      <p className="text-xs text-text-secondary">{label}</p>
      <p className={`money mt-1 text-lg font-bold ${color}`}>{value}</p>
    </div>
  )
}
