import { MessageCircle } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SureFit on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-sand px-5 py-3.5 font-bold uppercase tracking-wide text-sand-foreground shadow-xl transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm">WhatsApp</span>
    </a>
  )
}
