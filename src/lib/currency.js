import { CURRENCIES } from './constants'

export function getCurrency(code) {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0]
}

// Format a number as currency, e.g. "Rp 1.250.000" or "$1,250.00".
export function formatMoney(amount, code = 'IDR', { withSymbol = true } = {}) {
  const cur = getCurrency(code)
  const value = Number.isFinite(amount) ? amount : 0
  const formatted = new Intl.NumberFormat(cur.locale, {
    minimumFractionDigits: cur.decimals,
    maximumFractionDigits: cur.decimals,
  }).format(Math.abs(value))
  const sign = value < 0 ? '-' : ''
  if (!withSymbol) return `${sign}${formatted}`
  return `${sign}${cur.symbol} ${formatted}`
}

// Plain number formatting (for chart axes / compact values).
export function formatNumber(amount, code = 'IDR') {
  const cur = getCurrency(code)
  return new Intl.NumberFormat(cur.locale).format(amount || 0)
}

// Compact axis labels, e.g. 1.2jt / 1.2M.
export function formatCompact(amount, code = 'IDR') {
  const cur = getCurrency(code)
  return new Intl.NumberFormat(cur.locale, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount || 0)
}

// Parse user input "1.250.000" or "1,250.00" into a number.
export function parseAmount(input) {
  if (typeof input === 'number') return input
  if (!input) return 0
  const cleaned = String(input).replace(/[^\d.,-]/g, '')
  // Treat both separators; keep the last one as the decimal if it has 1-2 trailing digits.
  const lastComma = cleaned.lastIndexOf(',')
  const lastDot = cleaned.lastIndexOf('.')
  const sepIndex = Math.max(lastComma, lastDot)
  if (sepIndex === -1) return Number(cleaned) || 0
  const decimals = cleaned.length - sepIndex - 1
  if (decimals > 0 && decimals <= 2) {
    const intPart = cleaned.slice(0, sepIndex).replace(/[.,]/g, '')
    const fracPart = cleaned.slice(sepIndex + 1)
    return Number(`${intPart}.${fracPart}`) || 0
  }
  return Number(cleaned.replace(/[.,]/g, '')) || 0
}
