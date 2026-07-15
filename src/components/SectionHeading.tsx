import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>()

  return (
    <div ref={ref} className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-emerald-light dark:text-saffron"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.08 }}
        className="mt-2 text-balance font-display text-3xl font-semibold text-forest-dark dark:text-beige sm:text-4xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-3 text-balance font-body text-forest/70 dark:text-beige/70"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
