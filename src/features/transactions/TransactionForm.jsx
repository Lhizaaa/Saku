import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import CategoryIcon from '../../components/CategoryIcon'
import { useSettings } from '../../context/SettingsContext'
import { useStore } from '../../context/StoreContext'
import { getCurrency, parseAmount, formatNumber } from '../../lib/currency'
import { todayISO } from '../../lib/dateUtils'

const EMPTY = { type: 'expense', amount: '', category: '', note: '', date: todayISO() }

export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const { settings, t } = useSettings()
  const { categories } = useStore()
  const cur = getCurrency(settings.currency)

  const [form, setForm] = useState(EMPTY)

  useEffect(() => {
    if (initial) {
      setForm({
        type: initial.type,
        amount: String(initial.amount ?? ''),
        category: initial.category,
        note: initial.note || '',
        date: initial.date?.slice(0, 10) || todayISO(),
      })
    } else {
      setForm(EMPTY)
    }
  }, [initial])

  const availableCats = useMemo(
    () => categories.filter((c) => c.type === form.type || c.id === 'other'),
    [categories, form.type]
  )

  // Auto-select a sensible category when switching type.
  useEffect(() => {
    if (!availableCats.find((c) => c.id === form.category)) {
      setForm((f) => ({ ...f, category: availableCats[0]?.id || '' }))
    }
  }, [availableCats]) // eslint-disable-line react-hooks/exhaustive-deps

  const amountNumber = parseAmount(form.amount)
  const valid = amountNumber > 0 && form.category && form.date

  const submit = (e) => {
    e.preventDefault()
    if (!valid) return
    onSubmit({
      type: form.type,
      amount: amountNumber,
      category: form.category,
      note: form.note.trim(),
      date: new Date(form.date).toISOString(),
    })
  }

  const set = (patch) => setForm((f) => ({ ...f, ...patch }))

  return (
    <form onSubmit={submit} className="space-y-5">
      {/* type toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-bg/40 p-1">
        {['expense', 'income'].map((type) => {
          const active = form.type === type
          const tone = type === 'income' ? 'text-income' : 'text-expense'
          return (
            <button
              key={type}
              type="button"
              onClick={() => set({ type })}
              className={`relative rounded-lg py-2 text-sm font-semibold transition-colors ${
                active ? tone : 'text-text-secondary'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="type-pill"
                  className="absolute inset-0 rounded-lg bg-surface-2"
                  transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                />
              )}
              <span className="relative">{t(`common.${type}`)}</span>
            </button>
          )
        })}
      </div>

      {/* amount */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-text-secondary">{t('common.amount')}</label>
        <div className="flex items-center rounded-xl border border-border bg-bg/40 px-4 focus-within:border-mint">
          <span className="money mr-2 text-text-secondary">{cur.symbol}</span>
          <input
            inputMode="decimal"
            autoFocus
            value={form.amount}
            onChange={(e) => set({ amount: e.target.value })}
            placeholder={t('transactions.amountPlaceholder')}
            className="money w-full bg-transparent py-3 text-2xl font-bold text-text-primary outline-none placeholder:text-text-secondary/50"
          />
        </div>
        {amountNumber > 0 && (
          <p className="money mt-1 text-xs text-text-secondary">
            {cur.symbol} {formatNumber(amountNumber, settings.currency)}
          </p>
        )}
      </div>

      {/* category */}
      <div>
        <label className="mb-1.5 block text-xs font-medium text-text-secondary">{t('common.category')}</label>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {availableCats.map((cat) => {
            const active = form.category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => set({ category: cat.id })}
                className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 transition-colors ${
                  active
                    ? 'border-mint bg-mint/10 text-mint'
                    : 'border-border bg-bg/40 text-text-secondary hover:border-border/80 hover:text-text-primary'
                }`}
              >
                <CategoryIcon name={cat.icon} size={20} />
                <span className="w-full truncate text-center text-[10px] font-medium">
                  {t(`categories.${cat.name}`)}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* note + date */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-text-secondary">
            {t('common.note')} <span className="text-text-secondary/60">({t('common.optional')})</span>
          </label>
          <input
            value={form.note}
            onChange={(e) => set({ note: e.target.value })}
            placeholder={t('transactions.notePlaceholder')}
            className="w-full rounded-xl border border-border bg-bg/40 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-mint placeholder:text-text-secondary/50"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-text-secondary">{t('common.date')}</label>
          <input
            type="date"
            value={form.date}
            max={todayISO()}
            onChange={(e) => set({ date: e.target.value })}
            className="w-full rounded-xl border border-border bg-bg/40 px-3 py-2.5 text-sm text-text-primary outline-none focus:border-mint [color-scheme:dark]"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-xl border border-border py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-2"
        >
          {t('common.cancel')}
        </button>
        <button
          type="submit"
          disabled={!valid}
          className="flex-1 rounded-xl bg-gradient-to-br from-mint to-cyan py-3 text-sm font-semibold text-bg shadow-glow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t('common.save')}
        </button>
      </div>
    </form>
  )
}
