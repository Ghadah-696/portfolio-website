"use client"

import { useState } from 'react'
import { MessageCircle, Calendar, Sparkles, Globe, Wrench } from 'lucide-react'

export default function MaintenancePage() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar')
  const isAr = lang === 'ar'

  return (
    <main
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#0a0f14] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden"
    >
      {/* إضاءة خلفية هادئة بلون الهوية */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-teal-500/15 blur-[120px] rounded-full pointer-events-none" />

      {/* زر تبديل اللغة */}
      <button
        onClick={() => setLang(isAr ? 'en' : 'ar')}
        className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-teal-400/50 text-sm font-bold text-slate-200 transition-colors cursor-pointer"
      >
        <Globe className="w-4 h-4 text-teal-400" />
        <span>{isAr ? 'English' : 'عربي'}</span>
      </button>

      {/* البطاقة المركزية */}
      <div className="relative z-10 max-w-xl w-full rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-8 sm:p-12 text-center space-y-6 shadow-2xl">
        {/* الشعار */}
        <div dir="ltr" className="text-2xl font-bold tracking-tight flex items-center justify-center gap-1">
          <span className="text-teal-400 font-mono">{'<'}</span>
          <span>Ghada.Dev</span>
          <span className="text-teal-400 font-mono">{'/>'}</span>
        </div>

        {/* شارة الحالة */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs sm:text-sm font-bold">
          <Wrench className="w-4 h-4 animate-pulse" />
          <span>{isAr ? 'جاري التحديث والتطوير' : 'Under Maintenance & Upgrade'}</span>
        </div>

        {/* العنوان والرسالة */}
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {isAr ? 'الموقع تحت التطوير حالياً' : 'We Are Upgrading Our Experience'}
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'أعمل حالياً على إضافة مشاريع وتحديثات جديدة لتحسين تجربتكم. حيكون الموقع متاح بتحديثاته الجديدة في أقرب وقت.'
              : 'I am currently rolling out new case studies and platform upgrades. The website will be back online very soon.'}
          </p>
        </div>

        {/* أزرار التواصل المباشر حتى لا تخسري أي عميل */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="967776781947"
             href="https://wa.me/967776781947"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isAr ? 'تواصل مباشرة عبر واتساب' : 'Chat on WhatsApp'}</span>
          </a>

          <a
            href="https://calendly.com/ghadahalkam990/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-sm transition-all"
          >
            <Calendar className="w-4 h-4 text-teal-400" />
            <span>{isAr ? 'احجز موعد مكالمة' : 'Schedule a Call'}</span>
          </a>
        </div>

        {/* تذييل بسيط */}
        <div className="pt-6 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-slate-500">
          {/* <Sparkles className="w-3.5 h-3.5 text-teal-400" /> */}
          <span>© {new Date().getFullYear()} Ghada Abdullah</span>
        </div>
      </div>
    </main>
  )
}
