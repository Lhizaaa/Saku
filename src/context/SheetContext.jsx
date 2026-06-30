import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import BottomSheet from '../components/BottomSheet'
import TransactionForm from '../features/transactions/TransactionForm'
import { useSettings } from './SettingsContext'
import { useStore } from './StoreContext'

const SheetContext = createContext(null)

// Global "add / edit transaction" bottom-sheet, openable from anywhere (FAB, buttons, edit).
export function SheetProvider({ children }) {
  const { t } = useSettings()
  const { addTransaction, updateTransaction } = useStore()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const openAdd = useCallback(() => {
    setEditing(null)
    setOpen(true)
  }, [])

  const openEdit = useCallback((tx) => {
    setEditing(tx)
    setOpen(true)
  }, [])

  const close = useCallback(() => setOpen(false), [])

  const handleSubmit = (data) => {
    if (editing) updateTransaction(editing.id, data)
    else addTransaction(data)
    setOpen(false)
  }

  const value = useMemo(() => ({ openAdd, openEdit }), [openAdd, openEdit])

  return (
    <SheetContext.Provider value={value}>
      {children}
      <BottomSheet
        open={open}
        onClose={close}
        title={editing ? t('transactions.editTitle') : t('transactions.addTitle')}
      >
        <TransactionForm initial={editing} onSubmit={handleSubmit} onCancel={close} />
      </BottomSheet>
    </SheetContext.Provider>
  )
}

export function useSheet() {
  const ctx = useContext(SheetContext)
  if (!ctx) throw new Error('useSheet must be used within SheetProvider')
  return ctx
}
