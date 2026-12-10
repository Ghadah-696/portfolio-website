"use client"

import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { ProjectOrbit3D } from './project-orbit-3d'
import { ArrowUpRight, ArrowUpLeft, Layers, Sparkles, ShieldCheck, Zap, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Hero() {
  const { language, isRTL } = useLanguage()

  return (
    // <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* خلفية شبكية خفيفة جداً لا تؤثر على الأداء وتعطي طابعاً هندسياً احترافياً */}
      // <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />

      // <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* النص المركزي التسويقي */}
      <section className="relative pt-32 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* الطبقة 1: الشبكة الهندسية المتلاشية */}
      <div className="absolute inset-0 hero-architectural-bg pointer-events-none" />

      {/* الطبقة 2: هالة إضاءة علوية تبرز الـ Navbar الزجاجي */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[380px] bg-primary/15 dark:bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      {/* الطبقة 3: لمسة إضاءة جانبية دافئة لخلق عمق لوني */}
      <div className="absolute top-40 -right-24 w-[350px] h-[350px] bg-accent/10 blur-[110px] rounded-full pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-6">
          {/* شارة الحالة والتخصص */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>
              {language === 'ar'
                ? 'غادة عبدالله • مطوّرة أنظمة ويب ومنصات SaaS متكاملة'
                : 'Ghada Abdullah • Full Stack Laravel & SaaS Architect'}
            </span>
          </div>

          {/* العنوان الرئيسي الموجه للبيع */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.2] text-balance">
            {language === 'ar' ? (
              <>
                أحوّل فكرتك إلى{' '}
                <span className="text-primary">منصة رقمية متكاملة</span>{' '}
                تنمّي أعمالك
              </>
            ) : (
              <>
                Turning Your Idea Into a{' '}
                <span className="text-primary">Scalable Digital Product</span>
              </>
            )}
          </h1>

          {/* الفقرة التعريفية الواضحة */}
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
            {language === 'ar'
              ? 'أصمّم وأطوّر منصات SaaS، أنظمة إدارة الأعمال، وحلول الدفع الإلكتروني باستخدام Laravel و React بأعلى معايير السرعة والأمان لتكون جاهزة للنمو وجذب العملاء.'
              : 'I architect and build high-converting SaaS platforms, custom web systems, and reliable payment integrations using Laravel & modern web technologies.'}
          </p>

          {/* أزرار اتخاذ القرار (CTA) */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button
              asChild
              size="lg"
              className="h-13 px-7 rounded-2xl text-base font-bold bg-primary text-white hover:bg-primary/90 hover:-translate-y-0.5 shadow-lg shadow-primary/25 transition-all"
            >
              <a href="#contact" className="flex items-center gap-2 text-white">
                <span>{language === 'ar' ? 'ابدأ مشروعك الآن' : 'Start Your Project'}</span>
                {isRTL ? <ArrowUpLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 px-7 rounded-2xl text-base font-bold border-border bg-card/80 hover:bg-secondary text-foreground transition-all"
            >
              <a href="#projects" className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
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
        <div className="max-w-4xl mx-auto mt-8 pt-8 border-t border-border/80">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-card/60 border border-border/60">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Zap className="w-5 h-5" />
              </div>
              <div className={cn(isRTL ? "text-right" : "text-left")}>
                <div className="text-xl font-extrabold text-foreground">95+ Score</div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {language === 'ar' ? 'سرعة وأداء فائق' : 'Lighthouse Performance'}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 p-3 rounded-2xl bg-card/60 border border-border/60">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className={cn(isRTL ? "text-right" : "text-left")}>
                <div className="text-xl font-extrabold text-foreground">100% Secure</div>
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
