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
      {/* 1. حزمة ضوء علوية (Spotlight Beam) تبرز الـ Navbar الزجاجي */}
      <div 
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[520px] pointer-events-none opacity-80 dark:opacity-100"
        style={{
          background: 'conic-gradient(from 180deg at 50% 0%, transparent 135deg, oklch(0.65 0.15 182 / 0.16) 170deg, oklch(0.75 0.16 50 / 0.12) 180deg, oklch(0.65 0.15 182 / 0.16) 190deg, transparent 225deg)',
          filter: 'blur(40px)',
        }}
      />

      {/* 2. المسارات المدارية الهندسية المتمركزة حول العنوان (SVG خفيف جداً) */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[1100px] h-[750px] pointer-events-none select-none overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]">
        <svg
          className="w-full h-full animate-orbit-slow"
          viewBox="0 0 1100 750"
          fill="none"
          xmlns="http://w3.org"
        >
          {/* المدار الخارجي */}
          <circle cx="550" cy="280" r="460" className="stroke-primary/15 dark:stroke-primary/20" strokeWidth="1" strokeDasharray="6 6" />
          {/* المدار الأوسط */}
          <circle cx="550" cy="280" r="340" className="stroke-primary/20 dark:stroke-primary/25" strokeWidth="1.2" />
          {/* المدار الداخلي */}
          <circle cx="550" cy="280" r="210" className="stroke-accent/20 dark:stroke-accent/25" strokeWidth="1" strokeDasharray="3 8" />
          
          {/* خط أفقي هندسي يربط المدارات */}
          <line x1="60" y1="280" x2="1040" y2="280" className="stroke-border/50" strokeWidth="1" />
          
          {/* نقاط ضوئية على تقاطع المدارات */}
          <circle cx="210" cy="280" r="4" className="fill-primary animate-particle" />
          <circle cx="890" cy="280" r="4" className="fill-accent animate-particle" style={{ animationDelay: '1.5s' }} />
          <circle cx="550" cy="70" r="3.5" className="fill-primary/80 animate-particle" style={{ animationDelay: '2.5s' }} />
        </svg>
      </div>

      {/* 3. توهج مركزي ناعم خلف العنوان */}
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[260px] bg-primary/12 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* باقي الكود يبقى كما هو دون تغيير */}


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
