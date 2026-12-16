"use client"

import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { ProjectOrbit3D } from './project-orbit-3d'
import { ArrowUpRight, ArrowUpLeft, Layers, Sparkles, ShieldCheck, Zap, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Hero() {
  const { language, isRTL } = useLanguage()

  return (
   

     <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* الطبقة 1: الشبكة الهندسية المتلاشية */}
      <div className="absolute inset-0 hero-architectural-bg pointer-events-none" />

      {/* الطبقة 2: هالة إضاءة علوية تبرز الـ Navbar الزجاجي */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[380px] bg-primary/15 dark:bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      {/* الطبقة 3: لمسة إضاءة جانبية دافئة لخلق عمق لوني */}
      <div className="absolute top-40 -right-24 w-[350px] h-[350px] bg-accent/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* النص المركزي التسويقي */}

       <div className="max-w-5xl mx-auto text-center space-y-5">
  {/* شارة الحالة والتخصص */}
  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/40 text-ring text-sm font-semibold">
    {/* <Sparkles className="w-4 h-4 text-ring" /> */}
    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />

    <span>
      {language === 'ar'
        ? 'غادة عبدالله • مطورة مواقع وتطبيقات ويب متكاملة (Full-Stack)'
        : 'Ghada Abdullah • Full-Stack Laravel Developer'}
    </span>
  </div>

  {/* العنوان الرئيسي الموجه للبيع */}
  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.2] text-balance">
    {language === 'ar' ? (
      <>
        مواقع عصرية وتطبيقات Laravel مخصصة {' '}
        <span className="text-primary block sm:inline">مصممة لتنمية أعمالك</span>
      </>
    ) : (
      <>
        Modern Websites & Custom Laravel Web Apps {' '}
        <span className="text-primary">Built to Grow Your Business</span>
      </>
    )}
  </h1>

  {/* الفقرة التعريفية الواضحة */}
  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
    {language === 'ar'
      ? 'أساعد الشركات ورواد الأعمال والمشاريع الناشئة على تحويل الزوار إلى عملاء فعليين من خلال منتجات رقمية عالية الأداء. بدءاً من صفحات الهبوط الاحترافية ومواقع الشركات، وصولاً إلى تطبيقات Laravel القابلة للتوسع، والنماذج الأولية (SaaS MVPs)، والربط البرمجي (APIs)—احصل على حلول سريعة، متجاوبة، ومهيأة لمحركات البحث ومصممة خصيصاً لتحقيق أهدافك.'
      : 'Helping businesses, startups, and entrepreneurs turn visitors into clients through high-performing digital products. From custom landing pages and business websites to scalable Laravel applications, SaaS MVPs, and API integrations—get fast, responsive, and SEO-ready solutions tailored to your goals.'}
  </p>

  {/* أزرار اتخاذ القرار (CTA) */}
  <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
    <Button
      asChild
      size="lg"
      className="h-12 px-7 rounded-2xl text-base font-bold bg-primary text-white hover:bg-white hover:text-primary hover:-translate-y-0.5 shadow-lg shadow-primary/25 transition-all"
    >
      <a href="#contact" className="flex items-center gap-2">
        <span>{language === 'ar' ? 'ابدأ مشروعك الآن' : 'Start Your Project'}</span>
        {isRTL ? <ArrowUpLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
      </a>
    </Button>

    <Button
      asChild
      variant="outline"
      size="lg"
      className="h-12 px-7 rounded-2xl text-base font-bold border-border bg-card/80 text-foreground hover:bg-primary hover:text-white hover:border-primary hover:-translate-y-0.5 transition-all group"
    >
      <a href="#projects" className="flex items-center gap-2">
        <Layers className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
        <span>{language === 'ar' ? 'استعرض الأعمال' : 'Explore Projects'}</span>
      </a>
    </Button>
  </div>
</div>


        {/* المدار الدائري ثلاثي الأبعاد للمشاريع */}
        <div className="mt-8 sm:mt-10">
          <ProjectOrbit3D />
        </div>

        {/* شريط الثقة والإحصائيات المختصرة */}
        <div className="max-w-4xl mx-auto mt-4 pt-8 border-t border-border/80">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-card/60 border border-border/60">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Zap className="w-5 h-5" />
              </div>
              <div className={cn(isRTL ? "text-right" : "text-left")}>
                <div className="text-xl font-extrabold text-foreground">98/100 </div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {language === 'ar' ? 'سرعة وأداء فائق' : 'Lighthouse'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-card/60 border border-border/60">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className={cn(isRTL ? "text-right" : "text-left")}>
                <div className="text-xl font-extrabold text-foreground">Laravel & PHP</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {language === 'ar' ? 'بنية برمجية آمنة وقابلة للتوسع' : 'Scalable Clean Architecture'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-card/60 border border-border/60">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className={cn(isRTL ? "text-right" : "text-left")}>
                <div className="text-xl font-extrabold text-foreground">5.0 ★</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {language === 'ar' ? 'رضا العملاء والتسليم في الوقت' : 'Client Satisfaction'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
