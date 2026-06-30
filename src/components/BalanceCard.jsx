import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import CountUp from './CountUp'
import { useSettings } from '../context/SettingsContext'
import { formatMoney } from '../lib/currency'

export default function BalanceCard({ balance, income, expense }) {
  const { settings, t } = useSettings()
  const cur = settings.currency

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface-2 to-surface p-6 shadow-card"
    >
      {/* subtle mint glow accent */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mint/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-cyan/10 blur-3xl" />

      <div className="relative">
        <p className="text-sm font-medium text-text-secondary">{t('dashboard.totalBalance')}</p>
        <div className="mt-1.5 flex items-baseline">
          <CountUp
            value={balance}
            currency={cur}
            className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Stat
            icon={<TrendingUp size={16} />}
            label={t('common.income')}
            value={formatMoney(income, cur)}
            tone="income"
          />
          <Stat
            icon={<TrendingDown size={16} />}
            label={t('common.expense')}
            value={formatMoney(expense, cur)}
            tone="expense"
          />
        </div>
      </div>
    </motion.div>
  )
}

function Stat({ icon, label, value, tone }) {
  const color = tone === 'income' ? 'text-income' : 'text-expense'
  return (
    <div className="rounded-xl border border-border/70 bg-bg/40 p-3">
      <div className={`flex items-center gap-1.5 ${color}`}>
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={`money mt-1 text-base font-bold ${color}`}>{value}</p>
    </div>
  )
}
