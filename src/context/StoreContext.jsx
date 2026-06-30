import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { getItem, setItem, STORAGE_KEYS } from '../lib/storage'
import { DEFAULT_CATEGORIES } from '../lib/constants'

const StoreContext = createContext(null)

function uid() {
  return (
    Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
  )
}

export function StoreProvider({ children }) {
  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    Promise.all([
      getItem(STORAGE_KEYS.transactions, []),
      getItem(STORAGE_KEYS.categories, null),
    ]).then(([tx, cats]) => {
      if (!active) return
      setTransactions(Array.isArray(tx) ? tx : [])
      if (Array.isArray(cats) && cats.length) setCategories(cats)
      setLoaded(true)
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (loaded) setItem(STORAGE_KEYS.transactions, transactions)
  }, [transactions, loaded])

  useEffect(() => {
    if (loaded) setItem(STORAGE_KEYS.categories, categories)
  }, [categories, loaded])

  const addTransaction = useCallback((data) => {
    const tx = { id: uid(), ...data }
    setTransactions((prev) => [tx, ...prev])
    return tx
  }, [])

  const updateTransaction = useCallback((id, patch) => {
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }, [])

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addCategory = useCallback((data) => {
    const cat = { id: uid(), ...data }
    setCategories((prev) => [...prev, cat])
    return cat
  }, [])

  const replaceAll = useCallback((data) => {
    if (Array.isArray(data?.transactions)) setTransactions(data.transactions)
    if (Array.isArray(data?.categories) && data.categories.length) setCategories(data.categories)
  }, [])

  const resetAll = useCallback(() => {
    setTransactions([])
    setCategories(DEFAULT_CATEGORIES)
  }, [])

  const categoryById = useCallback(
    (id) => categories.find((c) => c.id === id),
    [categories]
  )

  const value = useMemo(
    () => ({
      transactions,
      categories,
      loaded,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      replaceAll,
      resetAll,
      categoryById,
    }),
    [transactions, categories, loaded, addTransaction, updateTransaction, deleteTransaction, addCategory, replaceAll, resetAll, categoryById]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
