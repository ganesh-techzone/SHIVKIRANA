import { useEffect, useState } from 'react'
import { NavLink as RouterNavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Sprout, Sun, Moon } from 'lucide-react'
import { storeInfo } from '../data/store'
import { useTheme } from '../hooks/useTheme'
import type { NavLink } from '../types'

const links: NavLink[] = [
  { to: '/', labelKey: 'nav.home' },
  { to: '/about', labelKey: 'nav.about' },
  { to: '/products', labelKey: 'nav.products' },
  { to: '/contact', labelKey: 'nav.contact' },
]

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLang = (lng: 'en' | 'mr') => i18n.changeLanguage(lng)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-beige/90 shadow-premium backdrop-blur-md dark:bg-forest-dark/90'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <RouterNavLink to="/" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-beige shadow-premium transition-transform group-hover:rotate-12">
            <Sprout size={18} />
          </span>
          <span className="font-display text-lg font-semibold leading-tight text-forest dark:text-beige">
            {storeInfo.name}
          </span>
        </RouterNavLink>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <RouterNavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative font-body text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-saffron-dark dark:text-saffron'
                    : 'text-forest/80 hover:text-forest dark:text-beige/80 dark:hover:text-beige'
                }`
              }
            >
              {t(link.labelKey)}
            </RouterNavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex rounded-full border border-forest/20 p-0.5 text-xs font-semibold dark:border-beige/20">
            <button
              onClick={() => switchLang('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                i18n.language === 'en' ? 'bg-forest text-beige' : 'text-forest/60 dark:text-beige/60'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => switchLang('mr')}
              className={`rounded-full px-2.5 py-1 font-devanagari transition-colors ${
                i18n.language === 'mr' ? 'bg-forest text-beige' : 'text-forest/60 dark:text-beige/60'
              }`}
            >
              मर
            </button>
          </div>
          <a
            href={`tel:${storeInfo.phoneRaw}`}
            className="flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-forest-dark shadow-glow transition-transform hover:-translate-y-0.5"
          >
            <Phone size={15} />
            {t('nav.callNow')}
          </a>
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid h-9 w-9 place-items-center rounded-full text-forest transition-colors hover:bg-forest/10 dark:text-beige dark:hover:bg-beige/10"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full text-forest md:hidden dark:text-beige"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden bg-beige/95 backdrop-blur-md md:hidden dark:bg-forest-dark/95"
          >
            <div className="flex flex-col gap-1 px-5 pb-5">
              {links.map((link) => (
                <RouterNavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-forest/10 text-saffron-dark dark:bg-beige/10 dark:text-saffron'
                        : 'text-forest/80 dark:text-beige/80'
                    }`
                  }
                >
                  {t(link.labelKey)}
                </RouterNavLink>
              ))}
              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="flex rounded-full border border-forest/20 p-0.5 text-xs font-semibold dark:border-beige/20">
                  <button
                    onClick={() => switchLang('en')}
                    className={`rounded-full px-2.5 py-1 ${i18n.language === 'en' ? 'bg-forest text-beige' : 'text-forest/60 dark:text-beige/60'}`}
                  >
                    EN
                  </button>
                  <button
                    onClick={() => switchLang('mr')}
                    className={`rounded-full px-2.5 py-1 font-devanagari ${i18n.language === 'mr' ? 'bg-forest text-beige' : 'text-forest/60 dark:text-beige/60'}`}
                  >
                    मर
                  </button>
                </div>
                <a
                  href={`tel:${storeInfo.phoneRaw}`}
                  className="flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-forest-dark"
                >
                  <Phone size={15} />
                  {t('nav.callNow')}
                </a>
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle dark mode"
                  className="grid h-9 w-9 place-items-center rounded-full text-forest dark:text-beige"
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
