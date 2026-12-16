"use client"

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/i18n'
import {
   Image as ImageIcon,  
  CreditCard, 
  GraduationCap, 
  Stethoscope, 
  LayoutDashboard, 
  Layers, 
  ArrowUpRight, 
  ArrowUpLeft,
  Sparkles,
  ShieldCheck,
  Code2 ,
  CheckCircle2
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrbitProject {
  id: number
  categoryEn: string
  categoryAr: string
  titleEn: string
  titleAr: string
  summaryEn: string
  summaryAr: string
  metricEn: string
  metricAr: string
  gradient: string
  accentColor: string
  icon: React.ElementType
  image?: string // يمكنك إضافة مسار صور مشاريعك لاحقاً مثل '/projects/prodeeers.png'
}

const orbitProjects: OrbitProject[] = [
  {
  //   id: 'prodeeers',
  //   categoryEn: 'B2B SaaS Platform',
  //   categoryAr: 'منصة SaaS للشركات',
  //   titleEn: 'Prodeeers Enterprise',
  //   titleAr: 'منصة بروديرز السحابية',
  //   summaryEn: 'Multi-tenant operations & workflow automation system built with Laravel.',
  //   summaryAr: 'نظام سحابي متكامل لإدارة العمليات والأتمتة للشركات بأعلى معايير الأمان.',
  //   metricEn: '3x Faster Workflow',
  //   metricAr: 'تسريع العمل 3 أضعاف',
  //   gradient: 'from-teal-500/20 via-emerald-500/10 to-card',
  //   accentColor: 'text-teal-500 border-teal-500/30 bg-teal-500/10',
  //   icon: Layers,
  // },
  // {
  //   id: 'payment-recovery',
  //   categoryEn: 'FinTech & Billing',
  //   categoryAr: 'أنظمة الدفع والتحصيل',
  //   titleEn: 'Smart Payment Recovery',
  //   titleAr: 'نظام استرداد المدفوعات الذكي',
  //   summaryEn: 'Automated failed-payment retry engine & subscription analytics dashboard.',
  //   summaryAr: 'محرك آلي لاستعادة المدفوعات المتعثرة ولوحة تحليلات للاشتراكات.',
  //   metricEn: '+24% Revenue Saved',
  //   metricAr: 'استعادة 24% من الإيرادات',
  //   gradient: 'from-amber-500/20 via-orange-500/10 to-card',
  //   accentColor: 'text-amber-500 border-amber-500/30 bg-amber-500/10',
  //   icon: CreditCard,
  // },
  // {
  //   id: 'eduokul',
  //   categoryEn: 'EdTech Ecosystem',
  //   categoryAr: 'منصة تعليمية متكاملة',
  //   titleEn: 'Eduokul LMS',
  //   titleAr: 'منصة إديوكول التعليمية',
  //   summaryEn: 'Interactive learning management system with live exams & student tracking.',
  //   summaryAr: 'نظام إدارة تعلم تفاعلي مع اختبارات ذكية وتتبع دقيق لأداء الطلاب.',
  //   metricEn: '10k+ Active Students',
  //   metricAr: '+10 آلاف طالب نشط',
  //   gradient: 'from-blue-500/20 via-indigo-500/10 to-card',
  //   accentColor: 'text-blue-500 border-blue-500/30 bg-blue-500/10',
  //   icon: GraduationCap,
  // },
  // {
  //   id: 'dan-clinic',
  //   categoryEn: 'HealthTech System',
  //   categoryAr: 'نظام إدارة العيادات',
  //   titleEn: 'Dan Clinic Manager',
  //   titleAr: 'نظام عيادات دان الطبي',
  //   summaryEn: 'Smart appointment booking, electronic medical records & billing portal.',
  //   summaryAr: 'حجز مواعيد ذكي، ملفات طبية إلكترونية، ونظام فواتير متكامل للعيادات.',
  //   metricEn: 'Zero Booking Conflicts',
  //   metricAr: 'تنظيم الحجوزات بنسبة 100%',
  //   gradient: 'from-purple-500/20 via-pink-500/10 to-card',
  //   accentColor: 'text-purple-500 border-purple-500/30 bg-purple-500/10',
  //   icon: Stethoscope,
  // },
  id: 1,
    categoryEn: 'Privacy-First SaaS MVP',
    categoryAr: 'تطبيق ويب فائق الخصوصية',
    titleEn: 'Prodeeers Converter',
    titleAr: 'منصة بروديرز لتحويل الصور',
    summaryEn: 'Browser-based HEIC to JPG converter with zero server uploads & clean UI.',
    summaryAr: 'تحويل صور HEIC إلى JPG داخل المتصفح مباشرة دون رفعها للسيرفر.',
    metricEn: 'Lighthouse 98/100',
    metricAr: 'سرعة 98/100 •',
    gradient: 'from-teal-500/20 via-emerald-500/10 to-card',
    accentColor: 'text-teal-500 border-teal-500/30 bg-teal-500/10',
    icon: ImageIcon,
  },
  {
    id: 2,
    categoryEn: 'Custom Laravel SaaS',
    categoryAr: 'منصة SaaS تعليمية',
    titleEn: 'Eduokul Platform',
    titleAr: 'منصة إديوكول الرقمية',
    summaryEn: 'Secure Laravel SaaS with admin panel, auth & protected download flow.',
    summaryAr: 'نظام Laravel متكامل بلوحة تحكم وحماية كاملة للملفات ومنع مشاركة الروابط.',
    metricEn: 'Protected Downloads',
    metricAr: 'تنزيلات محمية',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-card',
    accentColor: 'text-blue-500 border-blue-500/30 bg-blue-500/10',
    icon: Code2,
  },
  {
    id: 3,
    categoryEn: 'Laravel & FinTech Fix',
    categoryAr: 'إصلاح الأنظمة وبوابات الدفع',
    titleEn: 'Platform & Payment Recovery',
    titleAr: 'إنقاذ منصة وإصلاح الدفع',
    summaryEn: 'Fixed Paddle payment webhooks, Cloudflare R2 storage & access limits.',
    summaryAr: 'إعادة ربط بوابة الدفع Paddle وحل مشاكل تخزين Cloudflare R2 دون توقف.',
    metricEn: 'Paddle Billing Migration & Workflow Recovery',
    metricAr: 'نقل نظام الفواتير في Paddle واستعادة سير العمل',
    gradient: 'from-amber-500/20 via-orange-500/10 to-card',
    accentColor: 'text-amber-500 border-amber-500/30 bg-amber-500/10',
    icon: CreditCard,
  },
  {
    id: 4,
    categoryEn: 'Enterprise Admin System',
    categoryAr: 'لوحة تحكم وإدارة مؤسسات',
    titleEn: 'Non-Profit Management Portal',
    titleAr: 'نظام إدارة المؤسسات الخيرية',
    summaryEn: 'Scalable Laravel dashboard with RBAC permissions & data analytics.',
    summaryAr: 'لوحة تحكم مركزية بـ Laravel مع نظام صلاحيات دقيق وتحليلات فورية.',
    metricEn: 'Management Dashboard',
    metricAr: 'لوحة تحكم إدارية',
    gradient: 'from-emerald-500/20 via-green-500/10 to-card',
    accentColor: 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10',
    icon: LayoutDashboard,
  },
  {
    id: 5,
    categoryEn: 'UI/UX Concept • Bilingual',
    categoryAr: 'نموذج تصميم • ثنائي اللغة',
    titleEn: 'Dental Clinic Website',
    titleAr: 'موقع عيادة أسنان تعريفي',
    summaryEn: 'Bilingual (AR/EN) clinic showcase with doctors, map & booking form.',
    summaryAr: 'موقع تعريفي باللغتين يعرض الخدمات والأطباء والخريطة ونموذج الحجز.',
    metricEn: 'Bilingual • RTL Support',
    metricAr: 'ثنائي اللغة • دعم الكتابة من اليمين إلى اليسار',
    gradient: 'from-purple-500/20 via-pink-500/10 to-card',
    accentColor: 'text-purple-500 border-purple-500/30 bg-purple-500/10',
    icon: Stethoscope,
  },
  {
    id: 6,
    categoryEn: 'Personal Brand & Developer Portfolio',
    categoryAr: 'العلامة الشخصية ومعرض أعمال المطور',
    titleEn: 'Ghada Abdullah — Bilingual Developer Portfolio',
    titleAr: 'غادة عبدالله — موقع شخصي ثنائي اللغة',
    summaryEn: 'A bilingual portfolio showcasing my web development services, project case studies, and direct client inquiry options.',
    summaryAr: 'موقع شخصي ثنائي اللغة لعرض خدماتي البرمجية، ودراسات حالة المشاريع، وتسهيل تواصل العملاء معي.',
    metricEn: 'Arabic & English • Dark/Light • Responsive',
    metricAr: 'عربي وإنجليزي • داكن وفاتح • متجاوب',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-card',
    accentColor: 'text-cyan-500 border-cyan-500/30 bg-cyan-500/10',
    icon: Code2,
  

  },
]

export function ProjectOrbit3D() {
  const { language, isRTL } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // دوران تلقائي سلس يتوقف بمجرد وقوف العميل بالماوس على أي بطاقة
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % orbitProjects.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [isPaused])

  const getCardStyle = (index: number) => {
    const total = orbitProjects.length
    // حساب الموقع النسبي للبطاقة حول المركز (-1 يسار، 0 وسط، 1 يمين، 2 خلف)
    let diff = (index - activeIndex + total) % total
    if (diff > total / 2) diff -= total

    if (diff === 0) {
      // البطاقة الأمامية النشطة في المنتصف
      return {
        transform: 'translate3d(0px, 0px, 90px) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 30,
      }
    } else if (diff === 1 || (diff === -3)) {
      // البطاقة اليمنى المائلة بزاوية ثلاثية الأبعاد
      return {
        transform: 'translate3d(280px, 24px, -40px) rotateY(-22deg) scale(0.88)',
        opacity: 0.85,
        zIndex: 20,
      }
    } else if (diff === -1 || (diff === 3)) {
      // البطاقة اليسرى المائلة بزاوية ثلاثية الأبعاد
      return {
        transform: 'translate3d(-280px, 24px, -40px) rotateY(22deg) scale(0.88)',
        opacity: 0.85,
        zIndex: 20,
      }
    } else {
      // البطاقة الخلفية في المدار
      return {
        transform: 'translate3d(0px, 45px, -160px) rotateY(0deg) scale(0.75)',
        opacity: 0.35,
        zIndex: 10,
      }
    }
  }

  return (
    <div 
      className="relative w-full max-w-5xl mx-auto pt-0 pb-8 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* هالة إضاءة خفيفة خلف البطاقة النشطة */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[500px] h-[220px] bg-primary/15 blur-[90px] rounded-full pointer-events-none" />
      
      {/* مسرح العرض ثلاثي الأبعاد */}
      {/* <div className="relative h-[330px] sm:h-[360px] flex items-center justify-center perspective-1200 overflow-visible"> */}
        <div className="relative h-[290px] sm:h-[310px] flex items-center justify-center perspective-1200 overflow-visible">

        {orbitProjects.map((project, index) => {
          const Icon = project.icon
          const isActive = index === activeIndex
          const style = getCardStyle(index)

          return (
            <div
              key={project.id}
              onClick={() => setActiveIndex(index)}
              style={{
                transform: style.transform,
                opacity: style.opacity,
                zIndex: style.zIndex,
              }}
              className={cn(
                "absolute w-[300px] sm:w-[390px] rounded-3xl border bg-card/95 backdrop-blur-xl p-6 transition-all duration-700 ease-out cursor-pointer",
                isActive
                  ? "border-primary/60 shadow-2xl shadow-primary/15"
                  : "border-border/80 hover:border-primary/40 shadow-lg"
              )}
            >
              {/* شريط علوي يحاكي نافذة النظام */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
                <div className="flex items-center gap-1.5" dir="ltr">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <span className={cn(
                  "text-xs font-bold px-3 py-1 rounded-full border",
                  project.accentColor
                )}>
                  {language === 'ar' ? project.categoryAr : project.categoryEn}
                </span>
              </div>

              {/* محتوى المشروع التوضيحي للعميل */}
              <div className={cn(
                "rounded-2xl p-4 mb-4 bg-gradient-to-br border border-border/50",
                project.gradient
              )}>
                <div className="flex items-start justify-between gap-3">
                  <div className={cn("space-y-1.5", isRTL ? "text-right" : "text-left")}>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {language === 'ar' ? project.titleAr : project.titleEn}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {language === 'ar' ? project.summaryAr : project.summaryEn}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-background/90 border border-border shadow-sm shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>

              {/* النتيجة التجارية + رابط التفاصيل */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{language === 'ar' ? project.metricAr : project.metricEn}</span>
                </div>

                {/* <a
                  href={`#projects`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
                >
                  <span>{language === 'ar' ? 'تفاصيل المشروع' : 'Case Study'}</span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </a> */}
                                <a
                  href={`?project=${project.id}#projects`}
                  onClick={(e) => {
                    e.stopPropagation()
                    window.dispatchEvent(
                      new CustomEvent('open-project-case-study', { detail: project.id })
                    )
                  }}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
                >
                  <span>{language === 'ar' ? 'تفاصيل المشروع' : 'Case Study'}</span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </a>

              </div>
            </div>
          )
        })}
      </div>

      {/* أزرار التنقل السفلية لاختيار أي مشروع يدوياً */}
      <div className="flex items-center justify-center gap-2.5 mt-4">
        {orbitProjects.map((project, idx) => (
          <button
            key={project.id}
            onClick={() => setActiveIndex(idx)}
            aria-label={project.titleEn}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
              idx === activeIndex
                ? "w-9 bg-primary"
                : "w-2.5 bg-border hover:bg-primary/50"
            )}
          />
        ))}
      </div>
    </div>
  )
}
