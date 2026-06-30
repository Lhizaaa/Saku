import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, X } from 'lucide-react'
import { useSettings } from '../context/SettingsContext'
import { Logo } from './nav'

// Polite "Add to Home Screen" prompt using the beforeinstallprompt event.
export default function InstallPrompt() {
  const { t } = useSettings()
  const [deferred, setDeferred] = useState(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const dismissed = sessionStorage.getItem('saku.installDismissed')
    const onPrompt = (e) => {
      e.preventDefault()
      setDeferred(e)
      if (!dismissed) setShow(true)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const install = async () => {
    if (!deferred) return
    deferred.prompt()
    await deferred.userChoice
    setDeferred(null)
    setShow(false)
  }

  const dismiss = () => {
    sessionStorage.setItem('saku.installDismissed', '1')
    setShow(false)
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-x-4 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-40 mx-auto max-w-sm rounded-2xl border border-border bg-surface p-4 shadow-card lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0"
        >
          <button onClick={dismiss} aria-label={t('install.dismiss')} className="absolute right-2 top-2 rounded-md p-1 text-text-secondary hover:text-text-primary">
            <X size={16} />
          </button>
          <div className="flex items-start gap-3">
            <Logo size={40} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-text-primary">{t('install.title')}</p>
              <p className="mt-0.5 text-xs text-text-secondary">{t('install.body')}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={install} className="flex items-center gap-1.5 rounded-lg bg-mint px-3 py-1.5 text-xs font-semibold text-bg">
                  <Download size={14} />
                  {t('install.action')}
                </button>
                <button onClick={dismiss} className="rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary hover:bg-surface-2">
                  {t('install.dismiss')}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
