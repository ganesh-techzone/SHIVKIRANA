import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MapPin, Phone, Mail, Sprout } from 'lucide-react'
import { storeInfo } from '../data/store'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="relative overflow-hidden bg-forest-dark text-beige">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-saffron text-forest-dark">
              <Sprout size={18} />
            </span>
            <span className="font-display text-lg font-semibold">{storeInfo.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-beige/70">{t('footer.tagline')}</p>
          <p className="mt-1 font-devanagari text-sm text-beige/50">{storeInfo.nameLocal}</p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-saffron">
            {t('footer.quickLinks')}
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-beige/70">
            <li><Link to="/" className="hover:text-beige">{t('nav.home')}</Link></li>
            <li><Link to="/about" className="hover:text-beige">{t('nav.about')}</Link></li>
            <li><Link to="/products" className="hover:text-beige">{t('nav.products')}</Link></li>
            <li><Link to="/contact" className="hover:text-beige">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-saffron">
            {t('footer.getInTouch')}
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-beige/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-saffron" />
              <span>{storeInfo.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-saffron" />
              <a href={`tel:${storeInfo.phoneRaw}`} className="hover:text-beige">{storeInfo.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-saffron" />
              <a href={`mailto:${storeInfo.email}`} className="hover:text-beige">{storeInfo.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-beige/10 px-5 py-5 text-center text-xs text-beige/50">
        © {storeInfo.establishedYear}–2026 {storeInfo.name}. {t('footer.rights')}
      </div>
    </footer>
  )
}
