'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  duration?: number
  className?: string
  variant?: 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'blur'
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  className = '',
  variant = 'fade-up',
}: RevealProps) {
  const getVariants = () => {
    switch (variant) {
      case 'fade-down':
        return { initial: { opacity: 0, y: -30 }, animate: { opacity: 1, y: 0 } }
      case 'fade-left':
        return { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } }
      case 'fade-right':
        return { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } }
      case 'zoom-in':
        return { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 } }
      case 'blur':
        return {
          initial: { opacity: 0, filter: 'blur(10px)', y: 20 },
          animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
        }
      case 'fade-up':
      default:
        return { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } }
    }
  }

  const { initial, animate } = getVariants()

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
