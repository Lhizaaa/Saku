import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getItem, setItem, STORAGE_KEYS } from '../lib/storage'
import { translate, DEFAULT_LANG } from '../i18n'

const DEFAULT_SETTINGS = {
  currency: 'IDR',
  theme: 'dark',
  language: DEFAULT_LANG, // English by default
  budgets: {},
}

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    getItem(STORAGE_KEYS.settings, null).then((saved) => {
      if (!active) return
      if (saved) setSettings({ ...DEFAULT_SETTINGS, ...saved })
      setLoaded(true)
    })
    return () => {
      active = false
    }
  }, [])

  // Persist whenever settings change (after initial load).
  useEffect(() => {
    if (loaded) setItem(STORAGE_KEYS.settings, settings)
  }, [settings, loaded])

  // Dark mode only. Apply language to the document.
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
    root.classList.remove('light')
    root.setAttribute('lang', settings.language)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', '#0B0F1A')
  }, [settings.language])

  const value = useMemo(() => {
    const update = (patch) => setSettings((prev) => ({ ...prev, ...patch }))
    return {
      settings,
      loaded,
      updateSettings: update,
      setTheme: (theme) => update({ theme }),
      toggleTheme: () => update({ theme: settings.theme === 'dark' ? 'light' : 'dark' }),
      setLanguage: (language) => update({ language }),
      setCurrency: (currency) => update({ currency }),
      setBudget: (categoryId, limit) =>
        setSettings((prev) => {
          const budgets = { ...prev.budgets }
          if (!limit || limit <= 0) delete budgets[categoryId]
          else budgets[categoryId] = limit
          return { ...prev, budgets }
        }),
      replaceSettings: (next) => setSettings({ ...DEFAULT_SETTINGS, ...next }),
      t: (key, vars) => translate(settings.language, key, vars),
    }
  }, [settings, loaded])

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}

// Convenience hook for components that only need translation + language.
export function useT() {
  const { t, settings } = useSettings()
  return { t, lang: settings.language }
}
