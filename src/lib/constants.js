// Default categories. `name` is a translation key resolved via i18n (categories.*).
export const DEFAULT_CATEGORIES = [
  { id: 'food', name: 'food', icon: 'UtensilsCrossed', type: 'expense' },
  { id: 'transport', name: 'transport', icon: 'Bus', type: 'expense' },
  { id: 'shopping', name: 'shopping', icon: 'ShoppingBag', type: 'expense' },
  { id: 'bills', name: 'bills', icon: 'ReceiptText', type: 'expense' },
  { id: 'entertainment', name: 'entertainment', icon: 'Clapperboard', type: 'expense' },
  { id: 'health', name: 'health', icon: 'HeartPulse', type: 'expense' },
  { id: 'salary', name: 'salary', icon: 'Wallet', type: 'income' },
  { id: 'bonus', name: 'bonus', icon: 'Gift', type: 'income' },
  { id: 'other', name: 'other', icon: 'CircleDashed', type: 'expense' },
]

// Distinct colors for category charts (mint/cyan-led, fintech palette).
export const CATEGORY_COLORS = [
  '#34D399',
  '#22D3EE',
  '#818CF8',
  '#FB7185',
  '#FBBF24',
  '#A78BFA',
  '#2DD4BF',
  '#F472B6',
  '#60A5FA',
  '#FACC15',
]

export const CURRENCIES = [
  { code: 'IDR', symbol: 'Rp', locale: 'id-ID', decimals: 0 },
  { code: 'USD', symbol: '$', locale: 'en-US', decimals: 2 },
  { code: 'EUR', symbol: '€', locale: 'de-DE', decimals: 2 },
  { code: 'SGD', symbol: 'S$', locale: 'en-SG', decimals: 2 },
  { code: 'MYR', symbol: 'RM', locale: 'ms-MY', decimals: 2 },
]

export const STORAGE_KEYS = {
  transactions: 'saku.transactions',
  categories: 'saku.categories',
  settings: 'saku.settings',
}
