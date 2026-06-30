import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'
import { useSettings } from '../context/SettingsContext'
import { formatMoney, formatCompact } from '../lib/currency'
import { monthShortLabel } from '../lib/dateUtils'

export default function TrendChart({ data }) {
  const { settings, t } = useSettings()
  const cur = settings.currency
  const lang = settings.language

  const chartData = data.map((d) => ({
    name: monthShortLabel(d.month, lang),
    income: d.income,
    expense: d.expense,
  }))

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={chartData} margin={{ left: 4, right: 8, top: 8, bottom: 4 }} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#232B45" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: '#8B93A7', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tickFormatter={(v) => formatCompact(v, cur)}
            tick={{ fill: '#8B93A7', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={44}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null
              return (
                <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
                  <p className="mb-1 font-medium text-text-primary">{label}</p>
                  {payload.map((p) => (
                    <p key={p.dataKey} className="money flex justify-between gap-4" style={{ color: p.color }}>
                      <span>{p.dataKey === 'income' ? t('common.income') : t('common.expense')}</span>
                      <span>{formatMoney(p.value, cur)}</span>
                    </p>
                  ))}
                </div>
              )
            }}
          />
          <Legend
            formatter={(value) => (
              <span className="text-xs text-text-secondary">
                {value === 'income' ? t('common.income') : t('common.expense')}
              </span>
            )}
          />
          <Bar dataKey="income" fill="#34D399" radius={[4, 4, 0, 0]} animationDuration={800} />
          <Bar dataKey="expense" fill="#FB7185" radius={[4, 4, 0, 0]} animationDuration={800} />
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  )
}
