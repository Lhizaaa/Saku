import {
  format,
  parseISO,
  startOfMonth,
  endOfMonth,
  isWithinInterval,
  subMonths,
  isSameMonth,
} from 'date-fns'
import { enUS, id as idLocale } from 'date-fns/locale'

const LOCALES = { en: enUS, id: idLocale }

export function localeOf(lang) {
  return LOCALES[lang] || enUS
}

export function toDate(value) {
  if (value instanceof Date) return value
  try {
    return parseISO(value)
  } catch {
    return new Date(value)
  }
}

export function formatDate(value, fmt = 'd MMM yyyy', lang = 'en') {
  return format(toDate(value), fmt, { locale: localeOf(lang) })
}

export function monthKey(value) {
  return format(toDate(value), 'yyyy-MM')
}

export function monthLabel(value, lang = 'en') {
  return format(toDate(value), 'MMMM yyyy', { locale: localeOf(lang) })
}

export function monthShortLabel(value, lang = 'en') {
  return format(toDate(value), 'MMM', { locale: localeOf(lang) })
}

export function inMonth(value, monthDate) {
  return isWithinInterval(toDate(value), {
    start: startOfMonth(monthDate),
    end: endOfMonth(monthDate),
  })
}

export function isCurrentMonth(value, ref = new Date()) {
  return isSameMonth(toDate(value), ref)
}

// Returns the last `count` month anchors (oldest -> newest), including `ref`.
export function lastMonths(count, ref = new Date()) {
  const months = []
  for (let i = count - 1; i >= 0; i--) {
    months.push(startOfMonth(subMonths(ref, i)))
  }
  return months
}

export function todayISO() {
  return format(new Date(), 'yyyy-MM-dd')
}
