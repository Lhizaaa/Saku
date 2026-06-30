import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'

export default function ThemeToggle() {
  const { settings, toggleTheme } = useSettings()
  const isDark = settings.theme === 'dark'
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors hover:text-text-primary"
    >
      <motion.span key={isDark ? 'moon' : 'sun'} initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.2 }}>
        {isDark ? <Moon size={16} /> : <Sun size={16} />}
      </motion.span>
    </button>
  )
}
