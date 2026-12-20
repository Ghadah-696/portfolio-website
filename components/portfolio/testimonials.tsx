"use client"

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Star, ExternalLink, CheckCircle2, Quote, Repeat } from 'lucide-react'

interface VerifiedReview {
  id: string
  projectAr: string
  projectEn: string
  clientAr: string
  clientEn: string
  country: string
  platform: 'Upwork' | 'Mostaql'
  verifyUrl: string
  quoteAr?: string
  quoteEn?: string
  highlightsAr?: string[]
  highlightsEn?: string[]
  endorsementsAr?: string[]
  endorsementsEn?: string[]
  repeatClientBadgeAr?: string
  repeatClientBadgeEn?: string
  date: string
}

const verifiedReviews: VerifiedReview[] = [
  {
    id: 'paddle-fix',
    projectAr: 'إصلاح بعض الأخطاء في موقع مبني بـ Laravel وبوابة الدفع',
    projectEn: 'Laravel System & Paddle Billing Fix',
    clientAr: 'Adam Y. • المغرب',
    clientEn: 'Adam Y. • Morocco',
    country: '🇲🇦',
    platform: 'Mostaql',
    // ⚠️ استبدلي الرابط برابط صفحة التقييم أو المشروع الموثق على مستقل
    verifyUrl: 'https://mostaql.com',
    quoteAr:
      '5 سنوات على مستقل لأول مرة أجد شخصاً بهذه المهارة وهذا الإتقان وهذا التعامل. تحليل وتقارير احترافية لكل خطوة تقوم بها، جد سعيد بتجربتي معك التي دامت شهراً من التواصل اليومي وإصلاح مشاكل في موقعي حتى وصلنا لنهاية رائعة.',
    quoteEn:
      '5 years on Mostaql and for the first time I found someone with this level of skill, mastery, and professionalism. Professional analysis and reports for every step, very happy with our month-long daily collaboration fixing issues on my site until we reached a great outcome. (Translated from Arabic)',
    date: 'Mostaql Verified',
  },
  {
    id: 'prodeeers',
    projectAr: 'تطوير المرحلة الأولى من منصة Prodeeers.com',
    projectEn: 'Prodeeers.com — Phase 1 Development',
    clientAr: 'عميل من تركيا',
    clientEn: 'Client from Turkey',
    country: '🇹🇷',
    platform: 'Upwork',
    // ⚠️ استبدلي الرابط برابط ملفك الشخصي المباشر على Upwork حيث يظهر سجل العقود
    verifyUrl: 'https://upwork.com',
    quoteEn:
      'Ghada meticulously creates the code. She shares the process and delivers a successful result.',
    quoteAr:
      'تكتب غادة الكود بدقة وعناية فائقة، وتشاركني خطوات العمل أولاً بأول، وتسلّم نتيجة ناجحة. (مترجمة من الإنجليزية)',
    endorsementsEn: [
      'Solution Oriented',
      'Clear Communicator',
      'Detail Oriented',
    ],
    endorsementsAr: [
      'تركيز على الحلول',
      'تواصل واضح',
      'دقة في التفاصيل',
    ],
    repeatClientBadgeAr: 'عميل متكرر (3 عقود إجمالاً)',
    repeatClientBadgeEn: 'Repeat Client (3 Total Contracts)',
    date: 'Apr 2026',
  },
  {
    id: 'eduokul',
    projectAr: 'تطوير موقع Laravel ولوحة تحكم (منصة Eduokul)',
    projectEn: 'Laravel Website & Admin Panel (Eduokul)',
    clientAr: 'عميل من تركيا',
    clientEn: 'Client from Turkey',
    country: '🇹🇷',
    platform: 'Upwork',
    // ⚠️ استبدلي الرابط برابط ملفك الشخصي المباشر على Upwork حيث يظهر سجل العقود
    verifyUrl: 'https://upwork.com',
    highlightsAr: [
      'بناء لوحة تحكم متكاملة لإدارة المحتوى والعمليات.',
      'تطوير نظام لإدارة المستخدمين والصلاحيات.',
      'تأمين وحماية التحميلات والملفات للوصول المصرح به فقط.',
    ],
    highlightsEn: [
      'Built a comprehensive admin dashboard for content and operations.',
      'Developed a role-based user management system.',
      'Implemented protected downloads for authorized access only.',
    ],
    repeatClientBadgeAr: 'عميل متكرر (3 عقود إجمالاً)',
    repeatClientBadgeEn: 'Repeat Client (3 Total Contracts)',
    date: 'Jan – Jul 2026',
  },
]

export function Testimonials() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section id="testimonials" className="py-20 lg:py-28 border-t border-border/40 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* عنوان القسم */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
            <span>{isAr ? 'آراء وتقييمات العملاء' : 'Verified Reviews'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            {isAr ? 'ماذا قال العملاء' : 'What clients said'}
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground font-medium">
            {isAr
              ? '4 عقود مكتملة على Upwork ومستقل، وكلها بتقييم 5.0'
              : '4 completed contracts on Upwork and Mostaql, all rated 5.0 ★'}
          </p>
        </div>

        {/* شبكة البطاقات الثلاث المتوازنة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {verifiedReviews.map((review) => {
            const quote = isAr ? review.quoteAr : review.quoteEn
            const highlights = (isAr ? review.highlightsAr : review.highlightsEn) ?? []
            const endorsements = (isAr ? review.endorsementsAr : review.endorsementsEn) ?? []
            const repeatBadge = isAr ? review.repeatClientBadgeAr : review.repeatClientBadgeEn
            const isLongQuote = Boolean(quote && quote.length > 150)
            const isExpanded = Boolean(expandedIds[review.id])

            return (
              <div
                key={review.id}
                className={cn(
                  'rounded-2xl bg-card border border-border/80 hover:border-primary/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-sm',
                  isRTL ? 'text-right' : 'text-left'
                )}
              >
                {/* القسم العلوي: النجوم + نص التقييم الأساسي */}
                <div className="space-y-4">
                  {/* الصف العلوي: النجوم واسم المنصة بحجم صغير */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" dir="ltr">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="text-xs font-bold text-foreground ms-1">5.0</span>
                    </div>

                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/60">
                      {review.platform}
                    </span>
                  </div>

                  {/* نص التقييم بخط أكبر كعنصر أساسي، أو نقاط الإنجاز لبطاقة Eduokul */}
                  {quote ? (
                    <div className="pt-1 space-y-2.5">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Quote className={cn('w-4 h-4', isRTL && 'scale-x-[-1]')} />
                      </div>

                      <p
                        className={cn(
                          'text-base text-foreground leading-relaxed font-medium',
                          !isExpanded && isLongQuote && 'line-clamp-4'
                        )}
                      >
                        {quote}
                      </p>

                      {isLongQuote && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(review.id)}
                          className="text-xs font-bold text-primary hover:underline cursor-pointer"
                        >
                          {isExpanded
                            ? isAr
                              ? 'عرض أقل'
                              : 'Show less'
                            : isAr
                            ? 'قراءة المزيد...'
                            : 'Read more...'}
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-muted/40 border border-border/60 p-4 space-y-2.5">
                      <p className="text-xs font-bold text-foreground/80">
                        {isAr ? 'أبرز ما تم تنفيذه في العقود المكتملة:' : 'Key deliverables across completed contracts:'}
                      </p>
                      <ul className="space-y-2">
                        {highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-foreground/90 leading-snug flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* إشادات العميل (بحد أقصى 3 شرائح مقروءة بدون +N) */}
                  {endorsements.length > 0 && (
                    <div className="pt-2 space-y-2">
                      <span className="block text-xs font-bold text-foreground/80">
                        {isAr ? 'إشادات العميل:' : 'Endorsed by client:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {endorsements.slice(0, 3).map((badge) => (
                          <span
                            key={badge}
                            className="text-xs font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* القسم السفلي: فاصل رفيع + بيانات العميل والمشروع + رابط التحقق */}
                <div className="pt-5 mt-5 border-t border-border/60 space-y-3">
                  <div className="space-y-1">
                    {/* اسم العميل وبلده بخط عريض */}
                    <p className="text-sm font-bold text-foreground">
                      {isAr ? review.clientAr : review.clientEn}
                    </p>

                    {/* اسم المشروع بخط أصغر */}
                    <p className="text-xs text-muted-foreground leading-snug">
                      {isAr ? review.projectAr : review.projectEn}
                    </p>
                  </div>

                  {/* شارة عميل متكرر إن وجدت */}
                  {repeatBadge && (
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        <Repeat className="w-3.5 h-3.5 shrink-0" />
                        <span>{repeatBadge}</span>
                      </span>
                    </div>
                  )}

                  {/* رابط التحقق */}
                  <div className="pt-1">
                    <a
                      href={review.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <span>
                        {isAr
                          ? `التحقق من التقييم على ${review.platform}`
                          : `Verify review on ${review.platform}`}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
