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
      {/* خلفية Aurora Mesh فاخرة وناعمة */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        {/* بقعة ضوئية أساسية بلون الهوية (Teal) */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full bg-gradient-to-r from-primary/20 via-emerald-500/15 to-cyan-500/20 blur-[120px] opacity-90 dark:opacity-100" />
        
        {/* لمسة إضاءة دافئة (Amber/Gold) على اليمين لإبراز الزجاج */}
        <div className="absolute top-10 right-[10%] w-[380px] h-[380px] rounded-full bg-accent/15 blur-[110px]" />
        
        {/* لمسة إضاءة باردة (Indigo/Blue) على اليسار لخلق توازن فني */}
        <div className="absolute top-20 left-[10%] w-[380px] h-[380px] rounded-full bg-sky-500/12 blur-[110px]" />

        {/* تدرج سفلي يدمج الخلفية بنعومة مع باقي الصفحة */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* النص المركزي التسويقي */}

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
