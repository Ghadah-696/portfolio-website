"use client"

import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ShieldCheck, Zap, Layers, MessageSquareHeart, Sparkles } from 'lucide-react'

const valueCards = [
  {
    icon: Layers,
    titleAr: 'بنية قابلة للتوسع',
    titleEn: 'Built to Scale',
    descAr: 'أكواد نظيفة ومنظمة تسمح لمشروعك بالنمو واستقبال آلاف المستخدمين دون الحاجة لإعادة بنائه.',
    descEn: 'Clean, modular architecture designed to grow smoothly with your user base without costly rewrites.',
  },
  {
    icon: Zap,
    titleAr: 'سرعة وأداء فائق',
    titleEn: 'High-Speed Performance',
    descAr: 'تحسين شامل لسرعة الصفحات وقواعد البيانات لضمان تجربة سلسة ترفع معدل تحويل الزوار إلى عملاء.',
    descEn: 'Optimized queries and fast-loading interfaces that keep users engaged and boost conversion rates.',
  },
  {
    icon: ShieldCheck,
    titleAr: 'أمان وحماية متكاملة',
    titleEn: 'Production-Grade Security',
    descAr: 'تطبيق أعلى معايير الحماية للمدفوعات وبيانات العملاء منذ اليوم الأول للإطلاق.',
    descEn: 'Strict security best practices for authentication, payments, and user data from day one.',
  },
  {
    icon: MessageSquareHeart,
    titleAr: 'تواصل واضح وشفاف',
    titleEn: 'Transparent Communication',
    descAr: 'تحديثات دورية واضحة باللغة التي تفهمها، بعيداً عن المصطلحات التقنية المعقدة.',
    descEn: 'Clear, proactive progress updates in plain business language—no confusing tech jargon.',
  },
]

export function About() {
  const { t, language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  return (
    <section id="about" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* العمود الأول: النص التعريفي المركز */}
          <div
            className={cn(
              'lg:col-span-5 space-y-6',
              isRTL ? 'text-right' : 'text-left'
            )}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs sm:text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              <span>{isAr ? 'لماذا تعمل معي؟' : 'Why Work With Me'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-foreground tracking-tight leading-tight">
              {t('about.title')}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p className="text-foreground/95 font-medium">{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </div>
          </div>

          {/* العمود الثاني: شبكة بطاقات القيمة التجارية (2x2 Bento Grid) */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {valueCards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.titleEn}
                  className={cn(
                    'group rounded-3xl bg-card border border-border/80 hover:border-primary/40 p-6 sm:p-7 shadow-lg shadow-black/5 dark:shadow-black/20 hover:-translate-y-1 transition-all duration-300',
                    isRTL ? 'text-right' : 'text-left'
                  )}
                >
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-foreground mb-2">
                    {isAr ? card.titleAr : card.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {isAr ? card.descAr : card.descEn}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
