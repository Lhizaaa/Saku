import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Sidebar, BottomNav } from './components/nav'
import TopBar from './components/TopBar'
import FAB from './components/FAB'
import InstallPrompt from './components/InstallPrompt'
import { useSettings } from './context/SettingsContext'
import { useSheet } from './context/SheetContext'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Stats from './pages/Stats'
import Budget from './pages/Budget'
import Settings from './pages/Settings'

export default function App() {
  const { loaded, t } = useSettings()
  const { openAdd } = useSheet()
  const location = useLocation()

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-mint" />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 pb-24 lg:pb-8">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="/budget" element={<Budget />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>

      <FAB onClick={openAdd} label={t('transactions.addTitle')} />
      <BottomNav />
      <InstallPrompt />
    </div>
  )
}
