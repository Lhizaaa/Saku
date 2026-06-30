import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { CATEGORY_COLORS } from '../lib/constants'
import { formatMoney } from '../lib/currency'

export default function DonutChart({ data }) {
  const { settings, t } = useSettings()
  const { categoryById } = useStore()
  const cur = settings.currency
  const total = data.reduce((acc, d) => acc + d.value, 0)

  const chartData = data.map((d, i) => {
    const cat = categoryById(d.category)
    return {
      ...d,
      color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
      label: cat ? t(`categories.${cat.name}`) : d.category,
    }
  })

  return (
    <div className="relative">
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="label"
              innerRadius="62%"
              outerRadius="90%"
              paddingAngle={2}
              stroke="none"
              startAngle={90}
              endAngle={-270}
              animationDuration={900}
              animationEasing="ease-out"
            >
              {chartData.map((entry) => (
                <Cell key={entry.category} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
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
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* center total */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-text-secondary">{t('common.expense')}</span>
        <span className="money text-lg font-bold text-text-primary">{formatMoney(total, cur)}</span>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-y-2 gap-x-3">
        {chartData.map((d) => (
          <li key={d.category} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="truncate text-text-secondary">{d.label}</span>
            <span className="money ml-auto text-xs text-text-primary">
              {total ? Math.round((d.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
