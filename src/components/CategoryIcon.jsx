import {
  UtensilsCrossed,
  Bus,
  ShoppingBag,
  ReceiptText,
  Clapperboard,
  HeartPulse,
  Wallet,
  Gift,
  CircleDashed,
} from 'lucide-react'

const ICONS = {
  UtensilsCrossed,
  Bus,
  ShoppingBag,
  ReceiptText,
  Clapperboard,
  HeartPulse,
  Wallet,
  Gift,
  CircleDashed,
}

export default function CategoryIcon({ name, ...props }) {
  const Icon = ICONS[name] || CircleDashed
  return <Icon {...props} />
}
