import { useTranslation } from 'react-i18next'
import { Sparkle } from 'lucide-react'

const keys = ['marquee.item1', 'marquee.item2', 'marquee.item3', 'marquee.item4', 'marquee.item5']

export default function Marquee() {
  const { t } = useTranslation()
  const items = keys.map((k) => t(k))
  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden border-y border-forest/10 bg-forest py-3 dark:border-beige/10">
      <div className="flex w-max animate-marquee gap-10">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-2 whitespace-nowrap font-body text-sm font-medium text-beige/90">
            <Sparkle size={14} className="text-saffron" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
