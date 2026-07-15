import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import { products } from '../data/store'
import type { ProductCategory } from '../types'

const categories: ProductCategory[] = ['masala', 'grains', 'pulses', 'oil-ghee', 'essentials', 'snacks']

export default function Products() {
  const { t } = useTranslation()
  const [active, setActive] = useState<ProductCategory | 'all'>('all')

  const filtered = useMemo(
    () => (active === 'all' ? products : products.filter((p) => p.category === active)),
    [active],
  )

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <SectionHeading eyebrow={t('products.eyebrow')} title={t('products.title')} subtitle={t('products.subtitle')} />

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActive('all')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            active === 'all'
              ? 'bg-forest text-beige'
              : 'bg-forest/10 text-forest dark:bg-beige/10 dark:text-beige'
          }`}
        >
          {t('nav.products')}
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === cat
                ? 'bg-forest text-beige'
                : 'bg-forest/10 text-forest dark:bg-beige/10 dark:text-beige'
            }`}
          >
            {t(`products.categories.${cat}`)}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </div>
  )
}
