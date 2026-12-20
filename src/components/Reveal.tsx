import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface Props {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

/** Scroll reveal that can never leave content invisible: it falls back to visible. */
export default function Reveal({ children, delay = 0, y = 18, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    const show = () => {
      if (!done) {
        done = true
        setShown(true)
      }
    }
    if (typeof IntersectionObserver === 'undefined') {
      show()
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show()
            io.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    )
    io.observe(el)
    const fallback = window.setTimeout(show, 1800)
    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
