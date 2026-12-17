"use client"

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { ArrowUpRight, ArrowUpLeft, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OrbitProject {
  id: number
  categoryEn: string
  categoryAr: string
  titleEn: string
  titleAr: string
  metricEn: string
  metricAr: string
  image: string
}

const orbitProjects: OrbitProject[] = [
  {
    id: 3,
    categoryEn: 'Laravel & FinTech Fix',
    categoryAr: 'إصلاح الأنظمة وبوابات الدفع',
    titleEn: 'Platform & Payment Recovery',
    titleAr: 'إنقاذ منصة وإصلاح الدفع',
    metricEn: 'Paddle Billing Migration & Workflow Recovery',
    metricAr: 'نقل فواتير Paddle واستعادة سير العمل بدون توقف',
    image: '/projects/rika2.webp',
  },
  {
    id: 2,
    categoryEn: 'Custom Laravel SaaS',
    categoryAr: 'منصة SaaS تعليمية',
    titleEn: 'Eduokul Platform',
    titleAr: 'منصة Eduokul الرقمية',
    metricEn: 'Secure Auth & Protected Download Flow',
    metricAr: 'لوحة تحكم وحماية كاملة للملفات ومنع مشاركة الروابط',
    image: '/projects/EdHome.webp',
  },
  {
    id: 1,
    categoryEn: 'Privacy-First Web App',
    categoryAr: 'تطبيق ويب فائق الخصوصية',
    titleEn: 'Prodeeers Converter',
    titleAr: 'تطبيق الويب  Prodeeers لتحويل الصور',
    metricEn: 'Zero Server Uploads • Lighthouse 98/100',
    metricAr: 'معالجة داخل المتصفح بدون رفع • سرعة 98/100',
    image: '/projects/ProHomepage.webp',
  },
]

export function ProjectOrbit3D() {
  const { language, isRTL } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)

    const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const distance = touchStartX - touchEndX
    const minSwipeDistance = 40 // أقل مسافة لمس لاعتبارها سحباً

    if (Math.abs(distance) > minSwipeDistance) {
      const total = orbitProjects.length
      // مراعاة اتجاه اللغة (عربي RTL أو إنجليزي LTR)
      const moveNext = isRTL ? distance < 0 : distance > 0
      setActiveIndex((prev) => (prev + (moveNext ? 1 : -1) + total) % total)
    }
    setTouchStartX(null)
  }

  //   const openCaseStudy = (projectId: number) => {
  //   window.history.replaceState(null, '', `?project=${projectId}#project-${projectId}`)
    
  //   // التمرير المباشر إلى بطاقة المشروع المحددة إن وُجدت، وإلا إلى قسم المشاريع
  //   const targetElement =
  //     document.getElementById(`project-${projectId}`) ||
  //     document.getElementById('projects')
  //   targetElement?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  //   // إطلاق حدث لفتح نافذة دراسة الحالة الخاصة بهذا المشروع فوراً
  //   window.dispatchEvent(
  //     new CustomEvent('open-project-case-study', { detail: projectId })
  //   )
  // }
  //   const scrollToProject = (projectId: number) => {
  //   window.history.replaceState(null, '', `#project-${projectId}`)
  //   const targetElement =
  //     document.getElementById(`project-${projectId}`) ||
  //     document.getElementById('projects')
  //   targetElement?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  // }
  const scrollToProject = (projectId: number) => {
    window.history.replaceState(null, '', `#project-${projectId}`)
    const targetElement =
      document.getElementById(`project-${projectId}`) ||
      document.getElementById('projects')
    targetElement?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }



  const getCardStyle = (index: number) => {
    const total = orbitProjects.length
    let diff = (index - activeIndex + total) % total
    if (diff > total / 2) diff -= total

    if (diff === 0) {
      return {
        transform: 'translate3d(0px, 0px, 80px) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 30,
      }
    } else if (diff === 1) {
      return {
        transform: 'translate3d(240px, 16px, -40px) rotateY(-18deg) scale(0.88)',
        opacity: 0.75,
        zIndex: 20,
      }
    } else {
      return {
        transform: 'translate3d(-240px, 16px, -40px) rotateY(18deg) scale(0.88)',
        opacity: 0.75,
        zIndex: 20,
      }
    }
  }

  return (
    <div className="relative w-full max-w-5xl mx-auto pt-2 pb-6 select-none overflow-hidden sm:overflow-visible">
      {/* هالة إضاءة خفيفة متناسقة مع هوية الموقع */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[480px] h-[220px] bg-primary/10 blur-[90px] rounded-full pointer-events-none" />

      {/* مسرح العرض ثلاثي الأبعاد بدون دوران تلقائي */}
      {/* <div className="relative h-[335px] sm:h-[375px] flex items-center justify-center perspective-1200"> */}
            <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative h-[335px] sm:h-[375px] flex items-center justify-center perspective-1200 touch-pan-y"
      >

        {orbitProjects.map((project, index) => {
          const isActive = index === activeIndex
          const style = getCardStyle(index)

          return (
            <div
              key={project.id}
              onClick={() => {
                if (isActive) {
                  // openCaseStudy(project.id)
                  scrollToProject(project.id)
                } else {
                  setActiveIndex(index)
                }
              }}
              style={{
                transform: style.transform,
                opacity: style.opacity,
                zIndex: style.zIndex,
              }}
              className={cn(
                "absolute w-[290px] sm:w-[390px] rounded-2xl border bg-card/95 backdrop-blur-xl p-3.5 sm:p-4 transition-all duration-500 ease-out cursor-pointer group",
                isActive
                  ? "border-primary/60 shadow-2xl shadow-primary/10"
                  : "border-border/80 hover:border-primary/40 shadow-md"
              )}
            >
              {/* إطار المتصفح المصغّر */}
              <div className="rounded-xl border border-border/70 bg-background overflow-hidden mb-3.5">
                {/* شريط علوي موحّد بدون ألوان مشتتة */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-border/60 bg-muted/40">
                  <div className="flex items-center gap-1.5" dir="ltr">
                    <span className="w-2 h-2 rounded-full bg-border" />
                    <span className="w-2 h-2 rounded-full bg-border" />
                    <span className="w-2 h-2 rounded-full bg-border" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-primary/25 bg-primary/10 text-primary">
                    {language === 'ar' ? project.categoryAr : project.categoryEn}
                  </span>
                </div>

                {/* لقطة حقيقية للمشروع */}
                <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={language === 'ar' ? project.titleAr : project.titleEn}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* العنوان + سطر النتيجة فقط */}
              <div className={cn("space-y-1.5 px-1", isRTL ? "text-right" : "text-left")}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-foreground truncate">
                    {language === 'ar' ? project.titleAr : project.titleEn}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-primary shrink-0 group-hover:underline">
                    <span>{language === 'ar' ? 'التفاصيل' : 'View'}</span>
                    {isRTL ? <ArrowUpLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate">
                    {language === 'ar' ? project.metricAr : project.metricEn}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* أزرار التنقل اليدوية */}
      <div className="flex items-center justify-center gap-2 mt-3">
        {orbitProjects.map((project, idx) => (
          <button
            key={project.id}
            onClick={() => setActiveIndex(idx)}
            aria-label={project.titleEn}
            className={cn(
              "h-2 rounded-full transition-all duration-300 cursor-pointer",
              idx === activeIndex
                ? "w-8 bg-primary"
                : "w-2 bg-border hover:bg-primary/50"
            )}
          />
        ))}
      </div>
    </div>
  )
}
