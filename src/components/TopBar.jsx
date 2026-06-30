import { useLocation } from 'react-router-dom'
import LanguageSwitcher from './LanguageSwitcher'
import { Logo, NAV_ITEMS } from './nav'
import { useSettings } from '../context/SettingsContext'

export default function TopBar() {
  const { t } = useSettings()
  const { pathname } = useLocation()
  const current = NAV_ITEMS.find((n) => (n.end ? pathname === n.to : pathname.startsWith(n.to) && n.to !== '/'))

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-bg/80 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-2.5 lg:hidden">
        <Logo size={32} />
        <span className="text-base font-bold text-text-primary">{t('app.name')}</span>
      </div>
      <h1 className="hidden text-sm font-semibold text-text-secondary lg:block">
        {current ? t(`nav.${current.key}`) : t('nav.dashboard')}
      </h1>
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
      </div>
    </header>
  )
}
