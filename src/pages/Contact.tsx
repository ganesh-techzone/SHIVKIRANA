import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, MessageCircle, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { storeInfo, storeHours } from '../data/store'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(storeInfo.mapQuery)}&output=embed`

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <SectionHeading eyebrow={t('contact.eyebrow')} title={t('contact.title')} />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="overflow-hidden rounded-2xl border border-forest/10 shadow-premium dark:border-beige/10">
            <iframe
              title="Store location"
              src={mapSrc}
              width="100%"
              height="280"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-forest/10 bg-white/60 p-5 dark:border-beige/10 dark:bg-white/5">
              <div className="flex items-center gap-2 font-semibold text-forest-dark dark:text-beige">
                <MapPin size={18} className="text-saffron" />
                {t('contact.addressTitle')}
              </div>
              <p className="mt-2 text-sm text-forest/70 dark:text-beige/70">{storeInfo.address}</p>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-white/60 p-5 dark:border-beige/10 dark:bg-white/5">
              <div className="flex items-center gap-2 font-semibold text-forest-dark dark:text-beige">
                <Clock size={18} className="text-saffron" />
                {t('contact.hoursTitle')}
              </div>
              <ul className="mt-2 space-y-1 text-sm text-forest/70 dark:text-beige/70">
                {storeHours.map((h) => (
                  <li key={h.days} className="flex justify-between gap-4">
                    <span>{h.days}</span>
                    <span className="text-right">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest px-6 py-5 text-beige shadow-premium">
            <div className="flex items-center gap-2 font-semibold">
              <Phone size={18} className="text-saffron" />
              {storeInfo.phoneDisplay}
            </div>
            <a
              href={`https://wa.me/${storeInfo.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-forest-dark"
            >
              <MessageCircle size={16} />
              {t('contact.whatsappCta')}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="rounded-2xl border border-forest/10 bg-white/60 p-6 dark:border-beige/10 dark:bg-white/5 sm:p-8"
        >
          <h3 className="font-display text-xl font-semibold text-forest-dark dark:text-beige">
            {t('contact.formTitle')}
          </h3>

          <form name="contact" onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don't fill this out: <input name="bot-field" />
              </label>
            </p>

            <div>
              <label htmlFor="name" className="text-sm font-medium text-forest/70 dark:text-beige/70">
                {t('contact.formName')}
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-1.5 w-full rounded-xl border border-forest/15 bg-white/70 px-4 py-2.5 text-sm outline-none ring-saffron/40 transition focus:ring-2 dark:border-beige/15 dark:bg-white/5 dark:text-beige"
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium text-forest/70 dark:text-beige/70">
                {t('contact.formPhone')}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="mt-1.5 w-full rounded-xl border border-forest/15 bg-white/70 px-4 py-2.5 text-sm outline-none ring-saffron/40 transition focus:ring-2 dark:border-beige/15 dark:bg-white/5 dark:text-beige"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-sm font-medium text-forest/70 dark:text-beige/70">
                {t('contact.formMessage')}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1.5 w-full rounded-xl border border-forest/15 bg-white/70 px-4 py-2.5 text-sm outline-none ring-saffron/40 transition focus:ring-2 dark:border-beige/15 dark:bg-white/5 dark:text-beige"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 font-semibold text-beige shadow-premium transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send size={16} />
              {status === 'sending' ? t('contact.formSending') : t('contact.formSubmit')}
            </button>

            {status === 'success' && (
              <p className="rounded-xl bg-emerald-light/15 px-4 py-3 text-sm text-emerald-light dark:text-emerald-light">
                {t('contact.formSuccess')}
              </p>
            )}
            {status === 'error' && (
              <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-500">{t('contact.formError')}</p>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  )
}
