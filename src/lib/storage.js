import localforage from 'localforage'
import { STORAGE_KEYS } from './constants'

localforage.config({
  name: 'saku',
  storeName: 'saku_store',
  description: 'Saku — local-first finance data (private, on-device).',
})

export async function getItem(key, fallback) {
  try {
    const value = await localforage.getItem(key)
    return value ?? fallback
  } catch (err) {
    console.error('storage.getItem failed', key, err)
    return fallback
  }
}

export async function setItem(key, value) {
  try {
    await localforage.setItem(key, value)
    return true
  } catch (err) {
    console.error('storage.setItem failed', key, err)
    return false
  }
}

export async function clearAll() {
  await Promise.all(Object.values(STORAGE_KEYS).map((k) => localforage.removeItem(k)))
}

export { STORAGE_KEYS }
