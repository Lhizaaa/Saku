import { useSettings } from '../context/SettingsContext'
import { LANGUAGES } from '../i18n'

// Compact segmented EN / ID switch used in the top bar.
export default function LanguageSwitcher() {
  const { settings, setLanguage } = useSettings()
  return (
    <div className="inline-flex items-center rounded-lg border border-border bg-surface p-0.5">
      {LANGUAGES.map((l) => {
        const active = settings.language === l.code
        return (
          <button
            key={l.code}
            onClick={() => setLanguage(l.code)}
            aria-pressed={active}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
              active ? 'bg-surface-2 text-mint' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {l.code}
          </button>
        )
      })}
    </div>
  )
}
