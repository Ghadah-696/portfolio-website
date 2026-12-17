"use client"

import { useLanguage } from '@/lib/i18n'
import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

// ضعي رقم الواتساب الخاص بك بصيغة دولية بدون علامة + أو أصفار في البداية
const WHATSAPP_NUMBER = '967776781947'

export function WhatsAppFloat() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  const defaultMessage = isAr
    ? 'مرحباً غادة، أود الاستفسار عن تطوير مشروع.'
    : 'Hello Ghada, I would like to inquire about building a project.'

// const whatsappUrl = `https://wa.me{WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`



  return (
          <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Direct Chat"
      className={cn(
        "fixed bottom-4 sm:bottom-6 z-40 group flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#25D366] text-white p-3 sm:px-4 sm:py-3 shadow-xl shadow-[#25D366]/30 hover:bg-[#20bd5a] hover:-translate-y-1 transition-all duration-300",
        isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
      )}
    >
      <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-[#25D366] shrink-0" />

      {/* <span className="hidden sm:inline-block text-sm font-bold whitespace-nowrap">
        {isAr ? 'تواصل واتساب' : 'WhatsApp'}
      </span> */}
    </a>
  )
}
