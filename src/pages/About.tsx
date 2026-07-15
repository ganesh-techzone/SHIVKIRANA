import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Scale, Repeat, HandCoins, Sprout } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { storeInfo } from '../data/store'

const values = [
  { icon: Scale, titleKey: 'about.value1Title', bodyKey: 'about.value1Body' },
  { icon: Repeat, titleKey: 'about.value2Title', bodyKey: 'about.value2Body' },
  { icon: HandCoins, titleKey: 'about.value3Title', bodyKey: 'about.value3Body' },
]

export default function About() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} align="center" />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-xs lg:mx-0"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-saffron/20" />
          <div className="relative flex aspect-[3/4] flex-col items-center justify-center gap-4 rounded-[1.75rem] bg-forest text-beige shadow-premium">
            <div className="grid h-24 w-24 place-items-center rounded-full bg-beige/10">
              <Sprout size={44} className="text-saffron" />
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-semibold">{t('about.ownerName')}</p>
              <p className="text-sm text-beige/60">{t('about.ownerRole')}</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-5">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-balance font-body text-lg text-forest/80 dark:text-beige/80"
          >
            {t('about.p1')}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-balance font-body text-lg text-forest/80 dark:text-beige/80"
          >
            {t('about.p2')}
          </motion.p>
        </div>
      </div>

      <div className="mt-20">
        <h3 className="text-center font-display text-2xl font-semibold text-forest-dark dark:text-beige">
          {t('about.valuesTitle')}
        </h3>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {values.map((value, i) => (
            <motion.div
              key={value.titleKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`rounded-2xl border border-forest/10 bg-white/60 p-6 dark:border-beige/10 dark:bg-white/5 ${i === 1 ? 'sm:-translate-y-4' : ''}`}
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-light/15 text-emerald-light dark:text-saffron">
                <value.icon size={20} />
              </div>
              <h4 className="mt-4 font-display text-lg font-semibold text-forest-dark dark:text-beige">
                {t(value.titleKey)}
              </h4>
              <p className="mt-2 text-sm text-forest/70 dark:text-beige/70">{t(value.bodyKey)}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="mt-16 text-center text-sm text-forest/50 dark:text-beige/50">
        {storeInfo.name} · {t('about.eyebrow')} · Est. {storeInfo.establishedYear}
      </p>
    </div>
  )
}
