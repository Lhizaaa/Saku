import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from 'recharts'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { CATEGORY_COLORS } from '../lib/constants'
import { formatMoney, formatCompact } from '../lib/currency'

export default function CategoryBarChart({ data }) {
  const { settings, t } = useSettings()
  const { categoryById } = useStore()
  const cur = settings.currency

  const chartData = data.map((d, i) => {
    const cat = categoryById(d.category)
    return {
      label: cat ? t(`categories.${cat.name}`) : d.category,
      value: d.value,
      color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
    }
  })

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <ReBarChart data={chartData} layout="vertical" margin={{ left: 4, right: 12, top: 4, bottom: 4 }}>
          <XAxis
            type="number"
            tickFormatter={(v) => formatCompact(v, cur)}
            tick={{ fill: '#8B93A7', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="label"
            width={84}
            tick={{ fill: '#8B93A7', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null
              const p = payload[0].payload
              return (
                <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm shadow-card">
                  <p className="font-medium text-text-primary">{p.label}</p>
                  <p className="money text-text-secondary">{formatMoney(p.value, cur)}</p>
                </div>
              )
            }}
          />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} animationDuration={900} animationEasing="ease-out">
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  )
}
