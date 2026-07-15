import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Flame, Wheat, CircleDot, Droplet, Package, Cookie } from 'lucide-react'
import type { Product, ProductCategory } from '../types'

const categoryIcon: Record<ProductCategory, typeof Wheat> = {
  masala: Flame,
  grains: Wheat,
  pulses: CircleDot,
  'oil-ghee': Droplet,
  essentials: Package,
  snacks: Cookie,
}

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { t } = useTranslation()
  const Icon = categoryIcon[product.category]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
      className={`group relative overflow-hidden rounded-2xl border border-forest/10 bg-white/60 p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-premium dark:border-beige/10 dark:bg-white/5 ${
        product.signature ? 'sm:row-span-1 ring-1 ring-saffron/40' : ''
      }`}
    >
      {product.signature && (
        <span className="absolute right-3 top-3 rounded-full bg-saffron px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-forest-dark">
          {t('products.signature')}
        </span>
      )}
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-beige dark:bg-beige/10 dark:text-beige">
        <Icon size={20} />
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-forest-dark dark:text-beige">
        {t(product.nameKey)}
      </h3>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="font-display text-xl font-bold text-emerald-light dark:text-saffron">₹{product.price}</span>
        <span className="text-xs text-forest/60 dark:text-beige/60">/ {product.unit}</span>
      </div>
    </motion.div>
  )
}
