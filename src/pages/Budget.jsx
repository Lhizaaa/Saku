import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Check } from 'lucide-react'
import { Page, PageHeader, SectionCard } from '../components/ui'
import CategoryIcon from '../components/CategoryIcon'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { inMonthTx, expenseByCategory } from '../lib/finance'
import { getCurrency, parseAmount, formatMoney } from '../lib/currency'

export default function Budget() {
  const { settings, setBudget, t } = useSettings()
  const { transactions, categories } = useStore()
  const cur = getCurrency(settings.currency)

  const spentByCat = useMemo(() => {
    const month = inMonthTx(transactions, new Date())
    const map = new Map(expenseByCategory(month).map((d) => [d.category, d.value]))
    return map
  }, [transactions])

  const expenseCats = categories.filter((c) => c.type === 'expense')

  return (
    <Page>
      <PageHeader title={t('budget.title')} subtitle={t('budget.subtitle')} />
      <SectionCard>
        <div className="space-y-3">
          {expenseCats.map((cat) => (
            <BudgetRow
              key={cat.id}
              cat={cat}
              spent={spentByCat.get(cat.id) || 0}
              limit={settings.budgets[cat.id] || 0}
              currency={cur}
              currencyCode={settings.currency}
              onSet={(limit) => setBudget(cat.id, limit)}
              t={t}
            />
          ))}
        </div>
      </SectionCard>
    </Page>
  )
}

function BudgetRow({ cat, spent, limit, currency, currencyCode, onSet, t }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(limit ? String(limit) : '')

  const pct = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0
  const over = limit > 0 && spent > limit
  const near = limit > 0 && !over && spent / limit >= 0.8
  const barColor = over ? '#FB7185' : near ? '#FBBF24' : '#34D399'

  const save = () => {
    onSet(parseAmount(value))
    setEditing(false)
  }

  return (
    <div className="rounded-xl border border-border bg-bg/30 p-3.5">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-text-secondary">
          <CategoryIcon name={cat.icon} size={17} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text-primary">{t(`categories.${cat.name}`)}</p>
          <p className="money text-xs text-text-secondary">
            {formatMoney(spent, currencyCode)} {t('budget.spent')}
            {limit > 0 && ` · ${formatMoney(limit, currencyCode)}`}
          </p>
        </div>

        {editing ? (
          <div className="flex items-center gap-1">
            <div className="flex items-center rounded-lg border border-border bg-surface px-2">
              <span className="money text-xs text-text-secondary">{currency.symbol}</span>
              <input
                autoFocus
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && save()}
                placeholder="0"
                className="money w-24 bg-transparent px-1.5 py-1.5 text-sm text-text-primary outline-none"
              />
            </div>
            <button onClick={save} className="rounded-lg bg-mint p-1.5 text-bg" aria-label={t('common.save')}>
              <Check size={15} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              setValue(limit ? String(limit) : '')
              setEditing(true)
            }}
            className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            {limit > 0 ? t('common.edit') : t('budget.setLimit')}
          </button>
        )}
      </div>

      {limit > 0 && (
        <div className="mt-3">
          <div className="h-2 overflow-hidden rounded-full bg-surface-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ backgroundColor: barColor }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11px]">
            <span className="money text-text-secondary">{Math.round((spent / limit) * 100)}% {t('budget.ofBudget')}</span>
            {over ? (
              <span className="flex items-center gap-1 font-medium text-expense">
                <AlertTriangle size={12} /> {formatMoney(spent - limit, currencyCode)} {t('budget.over')}
              </span>
            ) : near ? (
              <span className="flex items-center gap-1 font-medium text-[#FBBF24]">
                <AlertTriangle size={12} /> {t('budget.nearLimit')}
              </span>
            ) : (
              <span className="money text-income">{formatMoney(limit - spent, currencyCode)} {t('budget.remaining')}</span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
