"use client"

import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function About() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  const facts = [
    {
      labelAr: 'التخصص الأساسي',
      labelEn: 'CORE STACK',
      valueAr: 'PHP, Laravel & React',
      valueEn: 'PHP, Laravel & React',
    },
    {
      labelAr: 'لغات العمل',
      labelEn: 'LANGUAGES',
      valueAr: 'العربية والإنجليزية (RTL / LTR)',
      valueEn: 'Arabic & English (RTL / LTR)',
    },
    {
      labelAr: 'المنطقة الزمنية',
      labelEn: 'TIMEZONE',
      valueAr: 'UTC+3 • متابعة كتابية منتظمة',
      valueEn: 'UTC+3 • Regular Written Updates',
    },
    {
      labelAr: 'أسلوب العمل',
      labelEn: 'COLLABORATION',
      valueAr: 'تواصل مباشر من الاتفاق حتى التسليم',
      valueEn: 'Direct 1-on-1 from Scope to Handover',
    },
  ]

  return (
    <section id="about" className="py-20 lg:py-28 border-t border-border/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* الجانب الأول: النص التعريفي المفتوح على الخلفية */}
          <div
            className={cn(
              'lg:col-span-7 space-y-5',
              isRTL ? 'text-right' : 'text-left'
            )}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
              <span>{isAr ? 'عني' : 'About Me'}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-foreground tracking-tight leading-snug">
              {isAr
                ? 'أنا غادة عبدالله، مطورة مواقع وتطبيقات ويب مستقلة.'
                : 'I’m Ghada Abdullah, a freelance Full Stack Web Developer.'}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                {isAr
                  ? 'أبني مواقع الأعمال، لوحات التحكم المخصصة، وأنظمة الويب باستخدام PHP و Laravel وتقنيات الواجهات الحديثة، مع خبرة تمتد لأكثر من 3 سنوات في تطوير المشاريع والعمل المباشر مع العملاء.'
                  : 'I build business websites, custom admin dashboards, and web applications using PHP, Laravel, and modern frontend tools—backed by 3+ years of building web projects and working directly with clients.'}
              </p>

              <p>
                {isAr
                  ? 'أحرص على الوضوح في كل خطوة: نتفق على المطلوب والمدة قبل البدء، وتستلم في النهاية الكود المصدري، الملفات، وبيانات الوصول المتفق عليها بالكامل.'
                  : 'I keep things clear from the start: we agree on the exact scope and timeline before writing code, and at the end you receive all agreed source files and access credentials.'}
              </p>
            </div>
          </div>

          {/* الجانب الثاني: قائمة حقائق بخطوط أفقية رفيعة (مستوحاة من التصميم النظيف) */}
          <div className="lg:col-span-5 lg:pt-10">
            <div className="divide-y divide-border/70 border-y border-border/70">
              {facts.map((item) => (
                <div
                  key={item.labelEn}
                  className={cn(
                    'py-4 flex items-center justify-between gap-4',
                    isRTL ? 'text-right' : 'text-left'
                  )}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground shrink-0">
                    {isAr ? item.labelAr : item.labelEn}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-bold text-foreground"
                    dir={item.labelEn === 'CORE STACK' ? 'ltr' : undefined}
                  >
                    {isAr ? item.valueAr : item.valueEn}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
