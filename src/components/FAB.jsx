import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function FAB({ onClick, label }) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', damping: 18, stiffness: 280, delay: 0.2 }}
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+4.75rem)] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-mint to-cyan text-bg shadow-glow lg:bottom-8 lg:right-8 lg:h-16 lg:w-16"
    >
      <Plus size={26} strokeWidth={2.6} />
    </motion.button>
  )
}
