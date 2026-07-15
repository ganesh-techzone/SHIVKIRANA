import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPinned, Leaf, Wheat, Flame } from 'lucide-react'
import { storeInfo } from '../data/store'

export default function Hero() {
  const { t } = useTranslation()
  const currentYear = 2026
  const yearsOpen = currentYear - storeInfo.establishedYear

  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-14 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-10%] h-96 w-96 animate-blob rounded-full bg-aurora-1" />
        <div className="absolute right-[-5%] top-[10%] h-[28rem] w-[28rem] animate-blob rounded-full bg-aurora-2 [animation-delay:2s]" />
        <div className="absolute bottom-[-15%] left-[20%] h-96 w-96 animate-blob rounded-full bg-aurora-3 [animation-delay:4s]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-white/50 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-forest dark:border-beige/15 dark:bg-white/5 dark:text-beige"
          >
            <Leaf size={13} className="text-emerald-light" />
            {t('hero.eyebrow')}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.08] text-forest-dark dark:text-beige sm:text-5xl lg:text-6xl"
          >
            {t('hero.title1')}
            <br />
            <span className="text-emerald-light dark:text-saffron">{t('hero.title2')}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 max-w-lg text-balance font-body text-base text-forest/75 dark:text-beige/75 sm:text-lg"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/products"
              className="group flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 font-semibold text-beige shadow-premium transition-transform hover:-translate-y-0.5"
            >
              {t('hero.ctaPrimary')}
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-full border border-forest/20 px-6 py-3.5 font-semibold text-forest transition-colors hover:bg-forest/5 dark:border-beige/20 dark:text-beige dark:hover:bg-beige/5"
            >
              <MapPinned size={17} />
              {t('hero.ctaSecondary')}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-forest/10 pt-6 dark:border-beige/10"
          >
            <div>
              <div className="font-display text-2xl font-bold text-forest-dark dark:text-beige">{yearsOpen}+</div>
              <div className="text-xs text-forest/60 dark:text-beige/60">{t('hero.statYears')}</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-forest-dark dark:text-beige">300+</div>
              <div className="text-xs text-forest/60 dark:text-beige/60">{t('hero.statProducts')}</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-forest-dark dark:text-beige">640+</div>
              <div className="text-xs text-forest/60 dark:text-beige/60">{t('hero.statFamilies')}</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
        >
          <div className="absolute inset-6 rounded-[2.5rem] bg-forest shadow-premium" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-64 w-64 place-items-center rounded-full bg-saffron/95 shadow-glow">
              <Flame size={72} className="text-forest-dark" strokeWidth={1.5} />
            </div>
          </div>
          <div className="absolute right-2 top-6 animate-float rounded-2xl bg-beige px-4 py-3 shadow-premium dark:bg-forest">
            <Wheat size={22} className="text-emerald-light" />
          </div>
          <div className="absolute bottom-10 left-0 animate-float-slow rounded-2xl bg-beige px-4 py-3 shadow-premium dark:bg-forest">
            <Leaf size={22} className="text-saffron" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
