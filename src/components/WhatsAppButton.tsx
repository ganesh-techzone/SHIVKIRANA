import { useTranslation } from 'react-i18next'
import { MessageCircle } from 'lucide-react'
import { storeInfo } from '../data/store'

export default function WhatsAppButton() {
  const { t } = useTranslation()
  const message = encodeURIComponent("Namaskar, I'd like to ask about your products.")

  return (
    <a
      href={`https://wa.me/${storeInfo.whatsappRaw}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('contact.whatsappCta')}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-emerald px-4 py-3 text-sm font-semibold text-beige shadow-premium transition-transform hover:-translate-y-1 hover:shadow-glow"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">{t('contact.whatsappCta')}</span>
    </a>
  )
}
