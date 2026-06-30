import { AnimatePresence, motion } from 'framer-motion'
import TransactionItem from '../../components/TransactionItem'
import { useStore } from '../../context/StoreContext'
import { useSheet } from '../../context/SheetContext'

export default function TransactionList({ transactions }) {
  const { deleteTransaction } = useStore()
  const { openEdit } = useSheet()

  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {transactions.map((tx) => (
          <motion.div
            key={tx.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <TransactionItem tx={tx} onEdit={openEdit} onDelete={deleteTransaction} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
