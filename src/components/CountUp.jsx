import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'
import { formatMoney } from '../lib/currency'

// Smoothly counts a number up/down to `value`, formatted as currency.
export default function CountUp({ value = 0, currency = 'IDR', className = '' }) {
  const [display, setDisplay] = useState(value)
  const prev = useRef(value)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setDisplay(value)
      prev.current = value
      return
    }
    const controls = animate(prev.current, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    prev.current = value
    return () => controls.stop()
  }, [value])

  return <span className={`money ${className}`}>{formatMoney(display, currency)}</span>
}
