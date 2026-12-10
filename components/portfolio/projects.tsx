"use client"

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/lib/i18n'
import { projectsData, type ProjectItem } from '@/data/projects'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  ArrowUpRight,
  ArrowUpLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function Projects() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // تأثير العمق ثلاثي الأبعاد الخفيف أثناء التمرير (GPU Accelerated)
  useEffect(() => {
    const handleScroll = () => {
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const stickyTop = 96 + index * 16
        // حساب مقدار انضغاط البطاقة للخلف عندما تصعد البطاقة التالية فوقها
        if (rect.top <= stickyTop + 5 && index < projectsData.length - 1) {
          const nextCard = cardRefs.current[index + 1]
          if (nextCard) {
            const nextRect = nextCard.getBoundingClientRect()
            const distance = Math.max(0, Math.min(1, (nextRect.top - stickyTop) / 450))
            const scale = 0.93 + distance * 0.07
            const opacity = 0.65 + distance * 0.35
            card.style.transform = `scale(${scale})`
            card.style.opacity = `${opacity}`
          }
        } else {
          card.style.transform = 'scale(1)'
          card.style.opacity = '1'
        }
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const openCaseStudy = (project: ProjectItem) => {
    setSelectedProject(project)
    setActiveGalleryIdx(0)
  }

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            <Sparkles className="w-4 h-4" />
            <span>{isAr ? 'نماذج أعمال حقيقية' : 'Proven Track Record'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {isAr ? 'دراسات حالة ومشاريع منفذة' : 'Featured Case Studies'}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isAr
              ? 'مرّر للأسفل لاستعراض المشاريع، أو انقر على أي مشروع لفتح دراسة الحالة الكاملة ومعرض الصور.'
              : 'Scroll to explore the stacked showcase, or click any project to inspect the full case study & gallery.'}
          </p>
        </div>

        {/* حاوية البطاقات المكدسة ثلاثية الأبعاد عند التمرير */}
        <div className="space-y-10 pb-8">
          {projectsData.map((project, index) => {
            const content = isAr ? project.ar : project.en

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                style={{
                  top: `${96 + index * 16}px`,
                  zIndex: index + 10,
                }}
                onClick={() => openCaseStudy(project)}
                className="sticky transition-transform duration-200 ease-out cursor-pointer group"
              >
                <div className="rounded-3xl bg-card border border-border/90 hover:border-primary/60 shadow-2xl shadow-black/10 dark:shadow-black/40 overflow-hidden transition-colors">
                  <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 lg:p-10 items-center">
                    {/* العمود الأول: تفاصيل المشروع */}
                    <div
                      className={cn(
                        'lg:col-span-5 space-y-5',
                        isRTL ? 'text-right lg:order-2' : 'text-left lg:order-1'
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                          0{index + 1} • {content.category}
                        </span>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-secondary text-foreground/80 flex items-center gap-1">
                          {project.mockupType === 'multi-device' ? (
                            <>
                              <Monitor className="w-3 h-3 text-primary" />
                              <Tablet className="w-3 h-3 text-primary" />
                              <Smartphone className="w-3 h-3 text-primary" />
                            </>
                          ) : (
                            <>
                              <Monitor className="w-3 h-3 text-primary" />
                              <span>Desktop App</span>
                            </>
                          )}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-snug group-hover:text-primary transition-colors">
                        {content.title}
                      </h3>

                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {content.shortDesc}
                      </p>

                      {/* النتيجة الرئيسية */}
                      <div className="p-3.5 rounded-2xl bg-primary/8 border border-primary/20 flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm font-bold text-foreground">{content.metric}</span>
                      </div>

                      {/* التقنيات */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs font-semibold">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      {/* زر فتح دراسة الحالة */}
                      <div className="pt-2">
                        <Button
                          type="button"
                          className="h-11 px-5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20"
                        >
                          <span className="flex items-center gap-2 text-white">
                            <Maximize2 className="w-4 h-4" />
                            <span>{isAr ? 'اقرأ دراسة الحالة والصور' : 'View Case Study & Gallery'}</span>
                            {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </span>
                        </Button>
                      </div>
                    </div>

                    {/* العمود الثاني: الموك أب الاحترافي للأجهزة */}
                    <div
                      className={cn(
                        'lg:col-span-7 relative rounded-2xl p-5 sm:p-7 bg-gradient-to-br border border-border/60 overflow-hidden',
                        project.accentColor,
                        isRTL ? 'lg:order-1' : 'lg:order-2'
                      )}
                    >
                      {project.mockupType === 'multi-device' ? (
                        /* موك أب 1: كمبيوتر + آيباد + هاتف متداخل */
                        <div className="relative h-[260px] sm:h-[320px] flex items-center justify-center" dir="ltr">
                          {/* شاشة الكمبيوتر الرئيسية */}
                          <div className="w-[82%] sm:w-[78%] rounded-xl border-2 border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                            <div className="h-5 bg-slate-800 px-3 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                            </div>
                            <div className="relative aspect-[16/10] w-full bg-slate-950">
                              <Image
                                src={project.images.desktop}
                                alt={content.title}
                                fill
className="object-cover object-top"
/>

{/* جهاز الآيباد على اليسار */}

{/* الهاتف الذكي على اليمين */}




) : (
/* موك أب 2: شاشة سطح مكتب عريضة فقط (Desktop Monitor) */








system.io


{/* قاعدة شاشة سطح المكتب */}



)}




)
})}

{/* نافذة دراسة الحالة المنبثقة (Case Study Pop-up Modal) /}
{selectedProject && (
<div
className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
onClick={() => setSelectedProject(null)}
>
<div
className="relative w-full max-w-4xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
onClick={(e) => e.stopPropagation()}
>
{/ شريط عنوان النافذة */}




{isAr ? selectedProject.ar.category : selectedProject.en.category}


<button
onClick={() => setSelectedProject(null)}
aria-label="Close modal"
className="p-2 rounded-xl bg-secondary hover:bg-destructive hover:text-white text-foreground transition-colors cursor-pointer"
>


{/* محتوى دراسة الحالة القابل للتمرير /}

{/ معرض الصور التفاعلي داخل دراسة الحالة */}

{/* أزرار التنقل بين الصور إذا كان هناك أكثر من صورة */}
{selectedProject.gallery.length > 1 && (
<>
<button
onClick={() =>
setActiveGalleryIdx((prev) =>
prev === 0 ? selectedProject.gallery.length - 1 : prev - 1
)
}
className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-primary transition-colors cursor-pointer"
>


<button
onClick={() =>
setActiveGalleryIdx((prev) =>
prev === selectedProject.gallery.length - 1 ? 0 : prev + 1
)
}
className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 text-white hover:bg-primary transition-colors cursor-pointer"
>


</>
)}
{/* وصف الصورة الحالية + مصغرات الصور */}
{isAr
? selectedProject.gallery[activeGalleryIdx]?.captionAr
: selectedProject.gallery[activeGalleryIdx]?.captionEn}
{selectedProject.gallery.length > 1 && (

{selectedProject.gallery.map((img, i) => (
<button
key={i}
onClick={() => setActiveGalleryIdx(i)}
className={cn(
'relative w-14 h-10 rounded-lg overflow-hidden border-2 transition-all cursor-pointer',
i === activeGalleryIdx ? 'border-primary scale-105' : 'border-border opacity-60'
)}
>
))}

)}

{/* تفاصيل التحدي والحل والنتيجة */}
<div className={cn('space-y-6', isRTL ? 'text-right' : 'text-left')}>

{isAr ? selectedProject.ar.title : selectedProject.en.title}
{isAr ? 'التحدي والمشكلة' : 'The Challenge'}
{isAr ? selectedProject.ar.problem : selectedProject.en.problem}
{isAr ? 'الحل الهندسي' : 'The Engineering Solution'}
{isAr ? selectedProject.ar.solution : selectedProject.en.solution}
{/* النتائج والأثر */}


{isAr ? 'النتائج والأثر التجاري' : 'Measurable Business Impact'}


{(isAr ? selectedProject.ar.result : selectedProject.en.result).map((res, idx) => (


{res}

))}

{/* التقنيات + زر طلب مشروع مشابه */}


{selectedProject.tech.map((tItem) => (

{tItem}

))}
<a
href="#contact"
onClick={() => setSelectedProject(null)}
className="flex items-center gap-2 text-white"
>
{isAr ? 'اطلب نظاماً مشابهاً لمشروعك' : 'Build Something Similar'}
{isRTL ?  : }







)}
)
}
