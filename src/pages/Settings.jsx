import { useRef, useState } from 'react'
import { Globe, Coins, Download, Upload, FileText, Trash2, Shield } from 'lucide-react'
import { Page, PageHeader, SectionCard } from '../components/ui'
import { useSettings } from '../context/SettingsContext'
import { useStore } from '../context/StoreContext'
import { LANGUAGES } from '../i18n'
import { CURRENCIES } from '../lib/constants'
import { exportCsv, exportJson, readJsonFile } from '../lib/csvExport'
import { clearAll } from '../lib/storage'

export default function Settings() {
  const { settings, setLanguage, setCurrency, replaceSettings, t } = useSettings()
  const { transactions, categories, replaceAll, resetAll } = useStore()
  const fileRef = useRef(null)
  const [toast, setToast] = useState(null)

  const flash = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const handleExportJson = () => {
    exportJson({ version: 1, exportedAt: new Date().toISOString(), settings, transactions, categories })
  }

  const handleImport = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const data = await readJsonFile(file)
      replaceAll(data)
      if (data.settings) replaceSettings(data.settings)
      flash(t('settings.importDone'))
    } catch {
      flash(t('settings.importError'))
    } finally {
      e.target.value = ''
    }
  }

  const handleReset = async () => {
    if (!window.confirm(t('settings.resetConfirm'))) return
    await clearAll()
    resetAll()
    flash(t('settings.resetDone'))
  }

  return (
    <Page>
      <PageHeader title={t('settings.title')} />

      <div className="space-y-4">
        {/* Appearance */}
        <SectionCard title={t('settings.appearance')}>
          <Row label={t('settings.language')} icon={Globe}>
            <select
              value={settings.language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-lg border border-border bg-bg/40 px-3 py-2 text-sm text-text-primary outline-none focus:border-mint [color-scheme:dark]"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </Row>

          <Row label={t('settings.currency')} icon={Coins} last>
            <select
              value={settings.currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-lg border border-border bg-bg/40 px-3 py-2 text-sm text-text-primary outline-none focus:border-mint [color-scheme:dark]"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </Row>
        </SectionCard>

        {/* Data */}
        <SectionCard title={t('settings.data')}>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <ActionButton icon={FileText} label={t('settings.exportCsv')} onClick={() => exportCsv(transactions)} />
            <ActionButton icon={Download} label={t('settings.exportJson')} onClick={handleExportJson} />
            <ActionButton icon={Upload} label={t('settings.importJson')} onClick={() => fileRef.current?.click()} />
          </div>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />

          <button
            onClick={handleReset}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-expense/30 bg-expense/10 py-2.5 text-sm font-medium text-expense transition-colors hover:bg-expense/20"
          >
            <Trash2 size={16} />
            {t('settings.resetData')}
          </button>
        </SectionCard>

        {/* About */}
        <SectionCard title={t('settings.about')}>
          <p className="flex items-center gap-2 text-sm text-text-secondary">
            <Shield size={15} className="text-mint" />
            {t('settings.madeWith')}
          </p>
          <p className="money mt-2 text-xs text-text-secondary">Saku · {t('settings.version')} 1.0.0</p>
        </SectionCard>
      </div>

      {toast && (
        <div className="fixed inset-x-0 bottom-24 z-50 mx-auto w-fit rounded-full border border-border bg-surface px-4 py-2 text-sm text-text-primary shadow-card lg:bottom-8">
          {toast}
        </div>
      )}
    </Page>
  )
}

function Row({ label, icon: Icon, children, last }) {
  return (
    <div className={`flex items-center justify-between gap-3 py-3 ${last ? '' : 'border-b border-border'}`}>
      <span className="flex items-center gap-2 text-sm text-text-primary">
        {Icon && <Icon size={16} className="text-text-secondary" />}
        {label}
      </span>
      {children}
    </div>
  )
}

function ActionButton({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl border border-border bg-bg/40 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-mint/50 hover:text-mint"
    >
      <Icon size={16} />
      {label}
    </button>
  )
}
