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
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
  X,
  AlertCircle,
  Wrench,
  TrendingUp,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function Projects() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const handleScroll = () => {
      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const stickyTop = 96 + index * 16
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
              ? 'مرّر للأسفل لاستعراض المشاريع، أو انقر على أي مشروع لفتح دراسة الحالة الكاملة.'
              : 'Scroll to explore the stacked showcase, or click any project to read the full case study.'}
          </p>
        </div>

        {/* البطاقات المكدسة ثلاثية الأبعاد */}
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
                onClick={() => setSelectedProject(project)}
                className="sticky transition-transform duration-200 ease-out cursor-pointer group"
              >
                <div className="rounded-3xl bg-card border border-border/90 hover:border-primary/60 shadow-2xl shadow-black/10 dark:shadow-black/40 overflow-hidden transition-colors">
                  <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 p-6 sm:p-8 lg:p-10 items-center">
                    {/* تفاصيل المشروع */}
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

                      <div className="p-3.5 rounded-2xl bg-primary/8 border border-primary/20 flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        <span className="text-sm font-bold text-foreground">{content.metric}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs font-semibold">
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <div className="pt-2">
                        <Button
                          type="button"
                          className="h-11 px-5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20"
                        >
                          <span className="flex items-center gap-2 text-white">
                            <Maximize2 className="w-4 h-4" />
                            <span>{isAr ? 'اقرأ دراسة الحالة الكاملة' : 'Read Full Case Study'}</span>
                            {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </span>
                        </Button>
                      </div>
                    </div>

                    {/* الموك أب الاحترافي */}
                    <div
                      className={cn(
                        'lg:col-span-7 relative rounded-2xl p-5 sm:p-7 bg-gradient-to-br border border-border/60 overflow-hidden',
                        project.accentColor,
                        isRTL ? 'lg:order-1' : 'lg:order-2'
                      )}
                    >
                      {project.mockupType === 'multi-device' ? (
                        <div className="relative h-[260px] sm:h-[320px] flex items-center justify-center" dir="ltr">
                          {/* شاشة الكمبيوتر */}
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
                            </div>
                          </div>

                          {/* جهاز الآيباد */}
                          <div className="absolute left-1 sm:left-3 bottom-2 w-[30%] sm:w-[28%] rounded-xl border-2 border-slate-700 bg-slate-900 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1">
                            <div className="relative aspect-[3/4] w-full bg-slate-950">
                              <Image
                                src={project.images.tablet || project.images.desktop}
                                alt={`${content.title} Tablet`}
                                fill
                                className="object-cover object-top"
                              />
                            </div>
                          </div>

                          {/* الهاتف الذكي */}
) : (
/* موك أب سطح المكتب فقط */








system.app

{/* قاعدة شاشة سطح المكتب */}



)}




)
})}

{/* نافذة دراسة الحالة المنبثقة (Case Study Story Modal) /}
{selectedProject && (
<div
className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
onClick={() => setSelectedProject(null)}
>
<div
className="relative w-full max-w-4xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
onClick={(e) => e.stopPropagation()}
>
{/ رأس النافذة */}


{isAr ? selectedProject.ar.category : selectedProject.en.category}

<button
onClick={() => setSelectedProject(null)}
aria-label="Close modal"
className="p-2 rounded-xl bg-secondary hover:bg-destructive hover:text-white text-foreground transition-colors cursor-pointer"
>


{/* محتوى دراسة الحالة المتسلسل */}

<div className={cn('space-y-3', isRTL ? 'text-right' : 'text-left')}>

{isAr ? selectedProject.ar.title : selectedProject.en.title}
{isAr ? selectedProject.ar.shortDesc : selectedProject.en.shortDesc}
{/* 1. التحدي والمشكلة */}
<div className={cn('p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2', isRTL ? 'text-right' : 'text-left')}>


{isAr ? '1. التحدي والمشكلة' : '1. The Challenge'}
{isAr ? selectedProject.ar.problem : selectedProject.en.problem}
{/* 2. الحل الهندسي + الصور التوضيحية */}
<div className={cn('p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-4', isRTL ? 'text-right' : 'text-left')}>


{isAr ? '2. الحل الهندسي والتنفيذ' : '2. The Engineering Solution'}
{isAr ? selectedProject.ar.solution : selectedProject.en.solution}
{/* الصور المرتبطة بدراسة الحالة */}

{selectedProject.caseStudySteps.map((step, i) =>
step.image ? (

<div
onClick={() => setZoomedImage(step.image!)}
className="relative aspect-[16/9] w-full cursor-zoom-in group/img"
>
{isAr ? 'انقر للتكبير' : 'Click to enlarge'}

{isAr ? step.captionAr : step.captionEn}
) : null
)}

{/* 3. النتائج والأثر التجاري */}
<div className={cn('p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3', isRTL ? 'text-right' : 'text-left')}>


{isAr ? '3. النتائج والأثر التجاري' : '3. Measurable Business Impact'}


{(isAr ? selectedProject.ar.result : selectedProject.en.result).map((res, idx) => (


{res}

))}

{/* التقنيات وزر الطلب */}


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
{/* نافذة تكبير الصورة */}
{zoomedImage && (
<div
className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
onClick={() => setZoomedImage(null)}
>
<button
onClick={() => setZoomedImage(null)}
className="absolute top-3 right-3 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
>




)}
)
}
