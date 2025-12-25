'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface CardProps {
  children: ReactNode
  className?: string
  delay?: number
  hover?: boolean
}

export default function Card({ children, className = '', delay = 0, hover = true }: CardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3, type: "spring", stiffness: 300 } 
      } : {}}
      className={`bg-[#0f1419] rounded-xl p-6 shadow-xl border border-dark-700/50 hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden group ${className}`}
    >
      {/* Subtle glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-purple-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:via-purple-500/3 group-hover:to-cyan-500/5 transition-all duration-300 rounded-xl" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

