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
                          <div className="absolute right-2 sm:right-5 bottom-1 w-[19%] sm:w-[17%] rounded-2xl border-[3px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1.5">
                            <div className="h-2.5 bg-slate-900 flex justify-center items-center">
                              <span className="w-6 h-1 rounded-full bg-slate-700" />
                            </div>
                            <div className="relative aspect-[9/18] w-full bg-slate-950">
                              <Image
                                src={project.images.mobile || project.images.desktop}
                                alt={`${content.title} Mobile`}
                                fill
                                className="object-cover object-top"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* موك أب سطح المكتب فقط */
                        <div className="relative py-2 flex flex-col items-center justify-center" dir="ltr">
                          <div className="w-full max-w-[520px] rounded-2xl border-[4px] border-slate-800 bg-slate-900 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                            <div className="h-6 bg-slate-800 px-3.5 flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                              </div>
                              <span className="text-[10px] font-mono text-slate-400">https://system.app</span>
                              <span className="w-8" />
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
                          <div className="w-20 h-4 bg-gradient-to-b from-slate-700 to-slate-800 rounded-b-sm" />
                          <div className="w-36 h-1.5 bg-slate-700 rounded-full shadow-md" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* نافذة دراسة الحالة المنبثقة */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* رأس النافذة */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/95 backdrop-blur">
              <span className="text-sm font-bold text-primary">
                {isAr ? selectedProject.ar.category : selectedProject.en.category}
              </span>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-secondary hover:bg-destructive hover:text-white text-foreground transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* محتوى دراسة الحالة المتسلسل */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className={cn('space-y-2', isRTL ? 'text-right' : 'text-left')}>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {isAr ? selectedProject.ar.title : selectedProject.en.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {isAr ? selectedProject.ar.shortDesc : selectedProject.en.shortDesc}
                </p>
              </div>

              {/* 1. التحدي والمشكلة */}
              <div className={cn('p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2', isRTL ? 'text-right' : 'text-left')}>
                <div className="flex items-center gap-2 text-rose-500 font-extrabold text-sm uppercase">
                  <AlertCircle className="w-4 h-4" />
                  <span>{isAr ? '1. التحدي والمشكلة' : '1. The Challenge'}</span>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {isAr ? selectedProject.ar.problem : selectedProject.en.problem}
                </p>
              </div>

              {/* 2. الحل الهندسي + الصور التوضيحية */}
              <div className={cn('p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-4', isRTL ? 'text-right' : 'text-left')}>
                <div className="flex items-center gap-2 text-primary font-extrabold text-sm uppercase">
                  <Wrench className="w-4 h-4" />
                  <span>{isAr ? '2. الحل الهندسي والتنفيذ' : '2. The Engineering Solution'}</span>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {isAr ? selectedProject.ar.solution : selectedProject.en.solution}
                </p>

                <div className="space-y-4 pt-2">
                  {selectedProject.caseStudySteps.map((step, i) =>
                    step.image ? (
                      <div key={i} className="rounded-2xl overflow-hidden border border-border bg-background">
                        <div
                          onClick={() => setZoomedImage(step.image!)}
                          className="relative aspect-[16/9] w-full cursor-zoom-in group/img bg-slate-950"
                        >
                          <Image
                            src={step.image}
                            alt={isAr ? step.captionAr : step.captionEn}
                            fill
                            className="object-contain"
                          />
                          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-black/70 text-white text-xs opacity-0 group-hover/img:opacity-100 transition-opacity">
                            {isAr ? 'انقر للتكبير' : 'Click to enlarge'}
                          </div>
                        </div>
                        <div className="px-4 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground border-t border-border/60">
                          {isAr ? step.captionAr : step.captionEn}
                        </div>
                      </div>
                    ) : null
                  )}
                </div>
              </div>

              {/* 3. النتائج والأثر التجاري */}
              <div className={cn('p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3', isRTL ? 'text-right' : 'text-left')}>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-extrabold text-sm uppercase">
                  <TrendingUp className="w-4 h-4" />
                  <span>{isAr ? '3. النتائج والأثر التجاري' : '3. Measurable Business Impact'}</span>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {(isAr ? selectedProject.ar.result : selectedProject.en.result).map((res, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-card p-3 rounded-xl border border-border/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span className="text-xs sm:text-sm font-bold text-foreground">{res}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* التقنيات وزر الطلب */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tItem) => (
                    <Badge key={tItem} variant="secondary" className="text-xs font-bold px-3 py-1">
                      {tItem}
                    </Badge>
                  ))}
                </div>

                <Button
                  asChild
                  className="h-11 px-6 rounded-xl font-bold bg-primary text-white hover:bg-primary/90"
                >
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="flex items-center gap-2 text-white"
                  >
                    <span>{isAr ? 'اطلب نظاماً مشابهاً لمشروعك' : 'Build Something Similar'}</span>
                    {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

        {/* نافذة تكبير الصورة */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <div className="relative max-w-6xl w-full h-[85vh]">
            <Image
              src={zoomedImage}
              alt="Zoomed preview"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setZoomedImage(null)}
              aria-label="Close zoom"
              className="absolute top-3 right-3 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

