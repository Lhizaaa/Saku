import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Pencil } from 'lucide-react'
import CategoryIcon from './CategoryIcon'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { formatMoney } from '../lib/currency'
import { formatDate } from '../lib/dateUtils'

export default function TransactionItem({ tx, onEdit, onDelete }) {
  const { settings, t } = useSettings()
  const { categoryById } = useStore()
  const [confirming, setConfirming] = useState(false)
  const cat = categoryById(tx.category)
  const isIncome = tx.type === 'income'
  const lang = settings.language

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -80) setConfirming(true)
  }

  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* delete action revealed on swipe */}
      <div className="absolute inset-y-0 right-0 flex items-center bg-expense/15 px-5">
        <Trash2 size={18} className="text-expense" />
      </div>

      <motion.div
        layout
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.6, right: 0 }}
        onDragEnd={handleDragEnd}
        whileTap={{ cursor: 'grabbing' }}
        className="group relative flex items-center gap-3 rounded-xl border border-transparent bg-surface px-3 py-3 transition-colors hover:border-border hover:bg-surface-2 sm:px-4"
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            isIncome ? 'bg-income/15 text-income' : 'bg-expense/15 text-expense'
          }`}
        >
          <CategoryIcon name={cat?.icon} size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-text-primary">
            {cat ? t(`categories.${cat.name}`) : t('categories.other')}
          </p>
          <p className="truncate text-xs text-text-secondary">
            {tx.note ? `${tx.note} · ` : ''}
            {formatDate(tx.date, 'd MMM yyyy', lang)}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <span
            className={`money text-sm font-semibold ${isIncome ? 'text-income' : 'text-text-primary'}`}
          >
            {isIncome ? '+' : '−'}
            {formatMoney(tx.amount, settings.currency, { withSymbol: true })}
          </span>

          {/* desktop hover actions */}
          <div className="ml-1 hidden items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 sm:flex">
            <button
              onClick={() => onEdit(tx)}
              aria-label={t('common.edit')}
              className="rounded-md p-1.5 text-text-secondary hover:bg-bg hover:text-cyan"
            >
              <Pencil size={15} />
            </button>
            <button
              onClick={() => setConfirming(true)}
              aria-label={t('common.delete')}
              className="rounded-md p-1.5 text-text-secondary hover:bg-bg hover:text-expense"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </motion.div>

      {confirming && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-between gap-3 rounded-xl border border-border bg-surface px-4"
        >
          <span className="text-sm text-text-primary">{t('transactions.deleteConfirm')}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setConfirming(false)}
              className="rounded-lg px-3 py-1.5 text-sm text-text-secondary hover:bg-surface-2"
            >
              {t('common.cancel')}
            </button>
            <button
              onClick={() => onDelete(tx.id)}
              className="rounded-lg bg-expense/90 px-3 py-1.5 text-sm font-medium text-white hover:bg-expense"
            >
              {t('common.delete')}
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
