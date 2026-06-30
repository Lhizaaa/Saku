import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ArrowLeftRight, PieChart, Wallet, Settings } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

export const NAV_ITEMS = [
  { to: '/', key: 'dashboard', icon: LayoutDashboard, end: true },
  { to: '/transactions', key: 'transactions', icon: ArrowLeftRight },
  { to: '/stats', key: 'stats', icon: PieChart },
  { to: '/budget', key: 'budget', icon: Wallet },
  { to: '/settings', key: 'settings', icon: Settings },
]

export function Sidebar() {
  const { t } = useSettings()
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface/40 px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-2.5 px-2">
        <Logo />
        <div>
          <p className="text-lg font-bold leading-none text-text-primary">{t('app.name')}</p>
          <p className="mt-1 text-[11px] text-text-secondary">{t('app.tagline')}</p>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ to, key, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : 'hover:bg-surface-2/60 hover:text-text-primary'}`}
          >
            <Icon size={18} />
            {t(`nav.${key}`)}
          </NavLink>
        ))}
      </nav>
      <p className="px-2 text-[11px] leading-relaxed text-text-secondary">{t('app.private')}</p>
      <p className="mt-1 px-2 text-[11px] leading-relaxed text-text-secondary/70">{t('app.credit')}</p>
    </aside>
  )
}

export function BottomNav() {
  const { t } = useSettings()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/90 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-around">
        {NAV_ITEMS.map(({ to, key, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-mint' : 'text-text-secondary'
              }`
            }
          >
            <Icon size={20} />
            {t(`nav.${key}`)}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function Logo({ size = 36 }) {
  return (
    <span
      className="flex items-center justify-center rounded-xl bg-gradient-to-br from-mint to-cyan text-bg shadow-glow-sm"
      style={{ width: size, height: size }}
    >
      <Wallet size={size * 0.55} strokeWidth={2.4} />
    </span>
  )
}
