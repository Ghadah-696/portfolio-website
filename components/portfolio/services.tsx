"use client"

import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import {
  ArrowUpRight,
  ArrowUpLeft,
  CheckCircle2,
  CreditCard,
  Gauge,
  Globe,
  LayoutDashboard,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Wrench,
  Layers
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceCardItem {
  id: string
  serviceKey: string
  audienceEn: string
  audienceAr: string
  titleEn: string
  titleAr: string
  descEn: string
  descAr: string
  itemsEn: [string, string, string]
  itemsAr: [string, string, string]
  visual: React.ReactNode
}

export function Services() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  const servicesList: ServiceCardItem[] = [
    {
      id: '1',
      serviceKey: 'business-website',
      audienceEn: 'Businesses · Startups · Entrepreneurs',
      audienceAr: 'الشركات · المشاريع الناشئة · رواد الأعمال',
      titleEn: 'Business Websites & Landing Pages',
      titleAr: 'مواقع الشركات والصفحات التعريفية',
      descEn:
        'Professional, responsive websites that present your business and services clearly across all devices.',
      descAr:
        'مواقع إلكترونية احترافية ومتوافقة مع مختلف الأجهزة، تعرض نشاطك التجاري وخدماتك بوضوح.',
      itemsEn: [
        'Responsive desktop and mobile design.',
        'Clear content structure and SEO setup.',
        'Contact forms and WhatsApp integration.',
      ],
      itemsAr: [
       
        'تصميم متجاوب يعمل بكفاءة على أجهزة الكمبيوتر والهواتف المحمولة.',
        'هيكلية واضحة للمحتوى مع تهيئة الموقع لمحركات البحث (SEO).',
        'نماذج تواصل وربط مباشر مع تطبيق واتساب.',
      ],
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/15 via-background to-secondary/50 border border-border/80 p-4 flex items-center justify-center select-none">
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-primary/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative w-full max-w-[295px] bg-card/95 border border-border/90 rounded-xl p-3.5 shadow-md transition-transform duration-500 group-hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-3">
              <div className="space-y-1.5 w-1/2">
                <div className="h-2.5 w-24 bg-foreground/80 rounded-full" />
                <div className="h-2 w-32 bg-muted-foreground/40 rounded-full" />
                <div className="pt-1">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-primary text-white text-[10px] font-bold">
                    Get Started
                  </span>
                </div>
              </div>
              <div className="w-20 h-16 rounded-xl bg-gradient-to-tr from-primary/80 to-emerald-500/70 shadow-md flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
                <Globe className="w-7 h-7" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border/60" dir="ltr">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>Responsive UI</span>
              </div>
              <span className="bg-primary/10 border border-primary/25 text-primary px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                SEO Ready
              </span>
            </div>
            <MousePointerClick className="w-5 h-5 text-foreground fill-background absolute bottom-7 right-16 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 drop-shadow" />
          </div>
        </div>
      ),
    },
    {
      id: '2',
      serviceKey: 'personal-portfolio',
      audienceEn: 'Freelancers · Developers · Consultants',
      audienceAr: 'المستقلون · المطورون · الاستشاريون',
      titleEn: 'Personal Portfolio Websites',
      titleAr: 'المواقع الشخصية الاحترافية',
      descEn:
        'Professional personal websites that showcase your work, skills, and services to potential clients.',
      descAr:
        'مواقع إلكترونية شخصية احترافية تعرض أعمالك ومهاراتك وخدماتك أمام العملاء المحتملين.',
      itemsEn: [
        'Custom design matching your identity.',
        'Projects, services, and testimonials.',
        'Contact forms and booking integration.',
      ],
      itemsAr: [
        'تصميم مخصص يتناسب مع هويتك.',
        'عرض المشاريع والخدمات وآراء العملاء.',
        'نماذج تواصل وخاصية الحجز المدمجة.',
      ],
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-500/15 via-background to-primary/10 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="absolute -top-8 -right-8 w-36 h-36 bg-cyan-500/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative z-10 flex items-center justify-between bg-card/95 border border-border/80 rounded-xl px-3 py-2 shadow-sm" dir="ltr">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-xs font-extrabold text-foreground">Personal Brand</div>
                <div className="text-[10px] text-muted-foreground">Portfolio & Case Studies</div>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25">
              AR / EN
            </span>
          </div>
          <div className="relative z-10 grid grid-cols-3 gap-2 pt-2 transition-transform duration-500 group-hover:-translate-y-1" dir="ltr">
            <div className="bg-card/95 border border-border/80 rounded-xl p-2.5 text-center">
              <div className="text-[11px] font-extrabold text-foreground">Work</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Case Studies</div>
            </div>
            <div className="bg-card/95 border border-primary/40 rounded-xl p-2.5 text-center shadow-sm">
              <div className="text-[11px] font-extrabold text-primary">Services</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Clear Scope</div>
            </div>
            <div className="bg-card/95 border border-border/80 rounded-xl p-2.5 text-center">
              <div className="text-[11px] font-extrabold text-foreground">Contact</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">Direct Lead</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '3',
      serviceKey: 'custom-web-saas',
      audienceEn: 'Founders · Startups · Growing Businesses',
      audienceAr: 'المؤسسون · الشركات الناشئة · الأعمال النامية',
      titleEn: 'Custom Web Applications & SaaS MVPs',
      titleAr: 'تطبيقات الويب المخصصة ومنصات SaaS',
      descEn:
        'Custom Laravel applications and dashboards built around your business processes and requirements.',
      descAr:
        'تطبيقات ولوحات تحكم مخصصة باستخدام إطار العمل Laravel، مصممة لتلائم عمليات ومتطلبات عملك.',
      itemsEn: [
        'Custom admin dashboards.',
        'User and content management.',
        'Core MVP features built cleanly for future scaling',
      ],
      itemsAr: [
        'تطوير متكامل بـ Laravel مع هيكلة قواعد بيانات نظيفة',
        'لوحات تحكم إدارية مخصصة مع نظام صلاحيات للمستخدمين',
        'بناء الوظائف الأساسية للمشروع بقابلية للتوسع مستقبلاً',
      ],
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/15 via-background to-primary/10 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-indigo-500/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative z-10 flex items-center justify-between bg-card/95 border border-border/80 rounded-xl px-3 py-2 shadow-sm" dir="ltr">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-foreground">Laravel System & Dashboard</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-500 border border-indigo-500/30">
              RBAC
            </span>
          </div>
          <div className="relative z-10 space-y-2 pt-1" dir="ltr">
            <div className="bg-card/95 border border-border/80 rounded-xl p-2.5 shadow-sm flex items-center justify-between transition-transform duration-500 group-hover:-translate-y-0.5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary/15 text-primary">
                  <Users className="w-3.5 h-3.5" />
                </div>
                                <div className="text-left">
                  <div className="text-[11px] font-bold text-foreground">Roles & Access Control</div>
                  <div className="text-[10px] text-muted-foreground">Admin • Manager • Staff</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-500">Secure</span>
            </div>
            <div className="grid grid-cols-2 gap-2 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="bg-card/95 border border-border/80 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Backend</span>
                <span className="text-xs font-extrabold text-primary">Laravel</span>
              </div>
              <div className="bg-card/95 border border-border/80 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Reports</span>
                <span className="text-xs font-extrabold text-foreground">PDF / CSV</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '4',
      serviceKey: 'payment-api',
      audienceEn: 'Businesses · SaaS Products',
      audienceAr: 'الشركات · منتجات SaaS',
      titleEn: 'Payment & API Integrations',
      titleAr: 'ربط بوابات الدفع وواجهات API',
      descEn:
        'Connect your website to payment gateways, external APIs, and third-party services.',
      descAr:
        'ربط موقعك الإلكتروني ببوابات الدفع والواجهات البرمجية الخارجية وخدمات الطرف الثالث.',
      itemsEn: [
       
        'Payment gateway integration.',
        'REST APIs and webhooks.',
        'Third-party service connections.',
      ],
      itemsAr: [
        'ربط بوابات الدفع.',
        'واجهات REST APIs والـ Webhooks.',
        'الربط مع خدمات أطراف خارجية.',
      ],
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/15 via-background to-primary/10 border border-border/80 p-4 flex flex-col justify-center gap-3 select-none">
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-emerald-500/15 blur-2xl rounded-full" />
          <div
            className="relative z-10 bg-card/95 border border-border/90 rounded-xl p-3 shadow-sm flex items-center justify-between transition-transform duration-500 group-hover:-translate-y-1"
            dir="ltr"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-primary/15 text-primary">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-foreground">Stripe / Paddle Checkout</div>
                <div className="text-[10px] text-muted-foreground">One-time & Subscriptions</div>
              </div>
            </div>
            <span className="text-xs font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
              API
            </span>
          </div>
          <div
            className="relative z-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between transition-transform duration-500 group-hover:translate-y-0.5"
            dir="ltr"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <div className="text-left">
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Payment Verified & Synced
                </div>
                <div className="text-[10px] text-muted-foreground font-mono">
                  webhook: invoice.paid • 200 OK
                </div>
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      ),
    },
    {
      id: '5',
      serviceKey: 'maintenance-optimization',
      audienceEn: 'Existing Websites · Web Applications',
      audienceAr: 'المواقع القائمة · تطبيقات الويب',
      titleEn: 'Website Maintenance & Optimization',
      titleAr: 'صيانة المواقع وتحسين الأداء',
      descEn:
        'Keep your existing website updated, functional, and running smoothly.',
      descAr:
        'الحفاظ على موقعك الحالي محدّثاً، فعالاً، ويعمل بسلاسة.',
      itemsEn: [
       
        'Bug fixing and troubleshooting.',
        'Performance and code optimization.',
        'Updates and feature improvements.',
      ],
      itemsAr: [
        'إصلاح الأخطاء البرمجية واستكشاف المشاكل وحلها.',
        'تحسين الأداء والكود البرمجي.',
        'التحديثات وتطوير الميزات.',
      ],
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500/15 via-background to-emerald-500/15 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between" dir="ltr">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground bg-card/90 border border-border px-2.5 py-1 rounded-lg">
              <Gauge className="w-3.5 h-3.5 text-primary" />
              <span>Code & Speed Audit</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-emerald-500">
              Clean Fix
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto pt-2" dir="ltr">
            <div className="bg-card/80 border border-rose-500/30 rounded-xl p-3 text-center opacity-75 transition-opacity group-hover:opacity-50">
              <div className="text-[10px] font-bold uppercase text-rose-500 mb-1">Issue</div>
              <div className="text-sm font-black text-rose-500">Bugs & Lag</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">Slow Queries</div>
            </div>
            <div className="bg-card border-2 border-emerald-500/60 rounded-xl p-3 text-center shadow-lg shadow-emerald-500/10 transition-transform duration-500 group-hover:scale-105">
              <div className="text-[10px] font-bold uppercase text-emerald-500 mb-1 flex items-center justify-center gap-1">
                <Wrench className="w-3 h-3" /> Resolved
              </div>
              <div className="text-sm font-black text-emerald-500">Fast & Stable</div>
              <div className="text-[10px] text-foreground font-semibold mt-0.5">Optimized Code</div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const handleSelectService = (serviceKey: string) => {
    window.dispatchEvent(new CustomEvent('select-contact-service', { detail: serviceKey }))
  }

  return (
    // <section id="services" className="py-20 lg:py-28">
    <section id="services" className="py-20 lg:py-28 relative">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            {/* <Sparkles className="w-4 h-4" /> */}
           <Layers className="w-4 h-4 text-primary" />

            <span>{isAr ? 'الخدمات البرمجية' : 'Services'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {isAr ? 'كيف يمكنني مساعدتك في مشروعك؟' : 'How I Can Help You Build'}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isAr
              ? 'حلول ويب احترافية للشركات ورواد الأعمال والمستقلين، من المواقع التعريفية ومعارض الأعمال إلى التطبيقات المخصصة والتكاملات البرمجية.'
              : 'Professional web solutions for businesses, startups, and freelancers — from websites and portfolios to custom applications and integrations.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {servicesList.map((service, index) => (
            <div
              key={service.id}
              className={cn(
                'group relative rounded-3xl bg-card border border-border/90 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between gap-6',
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              )}
            >
              <div>
                {service.visual}

                <div className={cn('mt-5 mb-3', isRTL ? 'text-right' : 'text-left')}>
                  <span className="inline-block text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                    {isAr ? service.audienceAr : service.audienceEn}
                  </span>
                </div>

                <div className={cn('space-y-2', isRTL ? 'text-right' : 'text-left')}>
                  <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                    {isAr ? service.titleAr : service.titleEn}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {isAr ? service.descAr : service.descEn}
                  </p>
                </div>

                                <ul className="space-y-2 mt-5 pt-4 border-t border-border/60">
                  {(isAr ? service.itemsAr : service.itemsEn).map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="flex items-start gap-2 text-sm font-medium text-foreground/90"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className="w-full h-11 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-sm transition-all"
              >
                <a
                  href={`?service=${service.serviceKey}#contact`}
                  onClick={() => handleSelectService(service.serviceKey)}
                  className="flex items-center justify-center gap-2 text-white"
                >
                  <span>{isAr ? 'اطلب هذه الخدمة' : 'Request This Service'}</span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

