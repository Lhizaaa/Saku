import { translations, LANGUAGES } from './translations'

export { LANGUAGES }

export const DEFAULT_LANG = 'en'

// Resolve a dotted key like "dashboard.totalBalance" against a language dict,
// falling back to English, then the raw key.
export function translate(lang, key, vars) {
  const dict = translations[lang] || translations[DEFAULT_LANG]
  const fromLang = lookup(dict, key)
  const value = fromLang ?? lookup(translations[DEFAULT_LANG], key) ?? key
  if (vars && typeof value === 'string') {
    return value.replace(/\{(\w+)\}/g, (_, name) => (name in vars ? vars[name] : `{${name}}`))
  }
  return value
}

function lookup(dict, key) {
  return key.split('.').reduce((acc, part) => (acc && acc[part] != null ? acc[part] : undefined), dict)
}
