"use client"

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Star, ExternalLink, CheckCircle2, Quote } from 'lucide-react'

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
  endorsementsAr?: string[]
  endorsementsEn?: string[]
  date: string
}

const verifiedReviews: VerifiedReview[] = [
  {
    id: 'prodeeers',
    projectAr: 'تطوير المرحلة الأولى من منصة Prodeeers.com',
    projectEn: 'Prodeeers.com — Phase 1 Development',
    clientAr: 'عميل من تركيا',
    clientEn: 'Client from Turkey',
    country: '🇹🇷',
    platform: 'Upwork',
    verifyUrl: 'https://upwork.com',
    quoteEn:
      'Ghada meticulously creates the code. She shares the process and delivers a successful result.',
    quoteAr:
      'تكتب غادة الكود بدقة وعناية فائقة، وتشاركني خطوات العمل أولاً بأول، وتسلّم نتيجة ناجحة. (مترجمة من الإنجليزية)',
    endorsementsEn: [
      'Solution Oriented',
      'Clear Communicator',
      'Detail Oriented',
      'Accountable for Outcomes',
    ],
    endorsementsAr: [
      'تركيز على الحلول',
      'تواصل واضح',
      'دقة في التفاصيل',
      'التزام بالنتائج',
    ],
    date: 'Apr 2026',
  },
  {
    id: 'paddle-fix',
    projectAr: 'إصلاح بعض الأخطاء في موقع مبني بـ Laravel وبوابة الدفع',
    projectEn: 'Laravel System & Paddle Billing Fix',
    clientAr: 'Adam Y. • عميل من المغرب',
    clientEn: 'Adam Y. • Client from Morocco',
    country: '🇲🇦',
    platform: 'Mostaql',
    verifyUrl: 'https://mostaql.com',
    quoteAr:
      '5 سنوات على مستقل لأول مرة أجد شخصاً بهذه المهارة وهذا الإتقان وهذا التعامل. تحليل وتقارير احترافية لكل خطوة تقوم بها، جد سعيد بتجربتي معك التي دامت شهراً من التواصل اليومي وإصلاح مشاكل في موقعي حتى وصلنا لنهاية رائعة.',
    quoteEn:
      '5 years on Mostaql and for the first time I found someone with this level of skill, mastery, and professionalism. Professional analysis and reports for every step, very happy with our month-long daily collaboration fixing issues on my site until we reached a great outcome. (Translated from Arabic)',
    endorsementsAr: [
      'الاحترافية بالتعامل 5.0',
      'التواصل والمتابعة 5.0',
      'جودة العمل المسلّم 5.0',
      'الخبرة بمجال المشروع 5.0',
      'التسليم في الموعد 5.0',
      'التعامل معه مرّة أخرى 5.0',
    ],
    // endorsementsEn: [
    //   'Professionalism 5.0',
    //   'Communication & Follow-up 5.0',
    //   'Quality of Work 5.0',
    //   'Domain Expertise 5.0',
    //   'On-Time Delivery 5.0',
    //   'Would Hire Again 5.0',
    // ],
    date: 'Mostaql Verified',
  },
  {
    id: 'eduokul',
    projectAr: 'تطوير موقع Laravel ولوحة تحكم (منصة Eduokul)',
    projectEn: 'Laravel Website & Admin Panel (Eduokul)',
    clientAr: 'عميل من تركيا (عقدان مكتملان)',
    clientEn: 'Client from Turkey (2 Completed Contracts)',
    country: '🇹🇷',
    platform: 'Upwork',
    verifyUrl: 'https://upwork.com',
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

          <p className="text-sm sm:text-base text-muted-foreground">
            {isAr
              ? 'تقييمات حقيقية وموثقة من عقود مكتملة على منصتي Upwork ومستقل.'
              : 'Real, verifiable 5.0 ★ ratings from completed contracts on Upwork and Mostaql.'}
          </p>
        </div>

        {/* شبكة البطاقات الثلاث المتوازنة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {verifiedReviews.map((review) => {
            const quote = isAr ? review.quoteAr : review.quoteEn
            const endorsements = (isAr ? review.endorsementsAr : review.endorsementsEn) ?? []
            const isLongQuote = Boolean(quote && quote.length > 130)
            const isExpanded = Boolean(expandedIds[review.id])

            return (
              <div
                key={review.id}
                className={cn(
                  'rounded-2xl bg-card border border-border/80 hover:border-primary/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-sm',
                  isRTL ? 'text-right' : 'text-left'
                )}
              >
                <div className="space-y-4">
                  {/* النجوم الصفراء + المنصة */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" dir="ltr">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="text-xs font-bold text-foreground ms-1.5">5.0</span>
                    </div>

                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground border border-border/60">
                      {review.platform}
                    </span>
                  </div>

                  {/* اسم المشروع المرتبط بالتقييم */}
                  <div>
                    <h3 className="text-base font-bold text-foreground leading-snug">
                      {isAr ? review.projectAr : review.projectEn}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5 flex-wrap">
                      {/* <span>{review.country}</span> */}
                      <span>{isAr ? review.clientAr : review.clientEn}</span>
                      {/* <span>•</span> */}
                      {/* <span dir="ltr">{review.date}</span> */}
                    </p>
                  </div>

                  {/* نص المراجعة مع أيقونة تنصيص بارزة وزر قراءة المزيد */}
                  {quote ? (
                    <div className="pt-1 space-y-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Quote className={cn('w-4 h-4', isRTL && 'scale-x-[-1]')} />
                      </div>

                      <p
                        className={cn(
                          'text-sm text-foreground/90 leading-relaxed',
                          !isExpanded && isLongQuote && 'line-clamp-3'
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
                    <div className="rounded-xl bg-muted/40 border border-border/60 p-3.5 text-xs sm:text-sm text-muted-foreground leading-relaxed flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>
                        {isAr
                          ? 'تقييم 5.0 نجوم موثق لعقدين مكتملين في بناء وتطوير منصة Eduokul ولوحة التحكم.'
                          : 'Verified 5.0-star rating across two completed contracts building and updating the Eduokul platform and admin panel.'}
                      </span>
                    </div>
                  )}

                  {/* معايير التقييم أو إشادات العميل */}
                  {/* معايير التقييم أو إشادات العميل (مختصرة لتوازن ارتفاع البطاقات) */}
{endorsements.length > 0 && (
  <div className="pt-2 space-y-1.5">
    <span className="block text-[11px] font-semibold text-muted-foreground">
      {review.platform === 'Upwork'
        ? isAr
          ? 'إشادات العميل (Upwork):'
          : 'Endorsed by client:'
        : isAr
        ? 'تقييم المعايير (مستقل):'
        : 'Rating breakdown:'}
    </span>
    <div className="flex flex-wrap gap-1.5">
      {(isExpanded ? endorsements : endorsements.slice(0, 3)).map((badge) => (
        <span
          key={badge}
          className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20"
        >
          {badge}
        </span>
      ))}

      {!isExpanded && endorsements.length > 3 && (
        <button
          type="button"
          onClick={() => toggleExpand(review.id)}
          className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-muted text-muted-foreground hover:text-primary border border-border/60 cursor-pointer transition-colors"
        >
          +{endorsements.length - 3}
        </button>
      )}
    </div>
  </div>
)}

                  {/* {endorsements.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <span className="block text-[11px] font-semibold text-muted-foreground">
                        {review.platform === 'Upwork'
                          ? isAr
                            ? 'إشادات العميل (Upwork):'
                            : 'Endorsed by client:'
                          : isAr
                          ? 'تقييم المعايير (مستقل):'
                          : 'Rating breakdown:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {endorsements.map((badge) => (
                          <span
                            key={badge}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20"
                          >
                            {badge}
            
                          </span>
                        ))}
                      </div>
                    </div>
                  )} */}
                </div>

                {/* رابط التحقق من التقييم على المنصة */}
                <div className="pt-5 mt-5 border-t border-border/60">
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
            )
          })}
        </div>

      </div>
    </section>
  )
}
