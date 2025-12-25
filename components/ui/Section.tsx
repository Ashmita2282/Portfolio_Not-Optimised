'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface SectionProps {
  id: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, title, subtitle, children, className = '' }: SectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id={id} className={`py-20 md:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            {subtitle && (
              <motion.p 
                className="text-cyan-400 font-mono text-sm mb-2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
              >
                {subtitle}
              </motion.p>
            )}
            {title && (
              <motion.h2 
                className="text-4xl md:text-5xl font-bold text-[#e2e8f0] mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                {title}
              </motion.h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}

