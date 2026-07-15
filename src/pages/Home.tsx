import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Quote } from 'lucide-react'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import { products, storeInfo } from '../data/store'

const testimonials = [
  { name: 'Sunita Kadam', role: 'Brahmangaon resident', quoteEn: 'The chicken masala tastes like my aaji used to make it — nothing from the city compares.', quoteMr: 'चिकन मसाल्याची चव अगदी आजीच्या हातासारखी लागते.' },
  { name: 'Prakash Bhosale', role: 'Wedding caterer', quoteEn: 'I order my masala in bulk for every wedding season. Kishor never runs short and never overcharges.', quoteMr: 'प्रत्येक लग्नसराईत मी मोठ्या प्रमाणात मसाला घेतो. किशोर कधीच कमी पडत नाहीत.' },
]

export default function Home() {
  const { t, i18n } = useTranslation()
  const signatureProducts = products.filter((p) => p.signature)

  return (
    <div>
      <Hero />
      <Marquee />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading eyebrow={t('about.eyebrow')} title={t('about.title')} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-balance font-body text-forest/75 dark:text-beige/75">{t('about.p1')}</p>
            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-emerald-light dark:text-saffron"
            >
              {t('nav.about')}
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-forest/5 px-5 py-20 dark:bg-beige/5">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('products.eyebrow')} title={t('products.title')} subtitle={t('products.subtitle')} />
            <Link
              to="/products"
              className="hidden items-center gap-1.5 rounded-full border border-forest/20 px-5 py-2.5 text-sm font-semibold text-forest sm:flex dark:border-beige/20 dark:text-beige"
            >
              {t('nav.products')}
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {signatureProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading eyebrow="Neighbours Say" title={i18n.language === 'mr' ? 'ग्राहकांचा अनुभव' : 'Word around Brahmangaon'} align="center" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {testimonials.map((tst, i) => (
            <motion.blockquote
              key={tst.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl border border-forest/10 bg-white/60 p-6 dark:border-beige/10 dark:bg-white/5"
            >
              <Quote size={28} className="text-saffron/70" />
              <p className="mt-3 font-display text-lg leading-snug text-forest-dark dark:text-beige">
                {i18n.language === 'mr' ? tst.quoteMr : tst.quoteEn}
              </p>
              <footer className="mt-4 text-sm text-forest/60 dark:text-beige/60">
                <span className="font-semibold text-forest dark:text-beige">{tst.name}</span> · {tst.role}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl bg-forest px-8 py-14 text-center shadow-premium sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-semibold text-beige sm:text-3xl">
              {i18n.language === 'mr' ? 'आजच भेट द्या किंवा कॉल करा' : 'Stop by today, or just call ahead'}
            </h3>
            <p className="mt-2 text-beige/70">{storeInfo.address}</p>
          </div>
          <Link
            to="/contact"
            className="flex shrink-0 items-center gap-2 rounded-full bg-saffron px-6 py-3.5 font-semibold text-forest-dark shadow-glow transition-transform hover:-translate-y-0.5"
          >
            {t('nav.contact')}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  )
}
