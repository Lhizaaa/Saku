import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Receipt, PieChart as PieIcon, ArrowRight } from 'lucide-react'
import { Page, PageHeader, SectionCard, EmptyState } from '../components/ui'
import BalanceCard from '../components/BalanceCard'
import DonutChart from '../components/DonutChart'
import TransactionList from '../features/transactions/TransactionList'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { totals, inMonthTx, expenseByCategory } from '../lib/finance'

export default function Dashboard() {
  const { t } = useSettings()
  const { transactions } = useStore()

  const all = useMemo(() => totals(transactions), [transactions])
  const monthTx = useMemo(() => inMonthTx(transactions, new Date()), [transactions])
  const monthTotals = useMemo(() => totals(monthTx), [monthTx])
  const byCategory = useMemo(() => expenseByCategory(monthTx), [monthTx])
  const recent = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6),
    [transactions]
  )

  return (
    <Page>
      <PageHeader title={t('dashboard.title')} subtitle={t('dashboard.greeting')} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BalanceCard balance={all.balance} income={monthTotals.income} expense={monthTotals.expense} />

        <SectionCard title={t('dashboard.spendingByCategory')}>
          {byCategory.length ? (
            <DonutChart data={byCategory} />
          ) : (
            <EmptyState icon={PieIcon}>{t('dashboard.noData')}</EmptyState>
          )}
        </SectionCard>
      </div>

      <div className="mt-4">
        <SectionCard
          title={t('dashboard.recentTransactions')}
          action={
            recent.length > 0 && (
              <Link
                to="/transactions"
                className="flex items-center gap-1 text-xs font-medium text-mint hover:underline"
              >
                {t('dashboard.viewAll')}
                <ArrowRight size={14} />
              </Link>
            )
          }
        >
          {recent.length ? (
            <TransactionList transactions={recent} />
          ) : (
            <EmptyState icon={Receipt}>{t('dashboard.noTransactions')}</EmptyState>
          )}
        </SectionCard>
      </div>
    </Page>
  )
}
