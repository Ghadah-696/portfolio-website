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
  Images,
  Maximize2,
  Sparkles,
  X,
  AlertCircle,
  Wrench,
  TrendingUp,
  Monitor,
  Smartphone,
  Tablet,
  BadgeCheck 
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function Projects() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  // const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

const activeGallery = selectedProject?.gallery || []

const handleNextImage = () => {
  if (lightboxIndex === null || activeGallery.length === 0) return
  setLightboxIndex((prev) => (prev! + 1) % activeGallery.length)
}

const handlePrevImage = () => {
  if (lightboxIndex === null || activeGallery.length === 0) return
  setLightboxIndex((prev) => (prev! - 1 + activeGallery.length) % activeGallery.length)
}

useEffect(() => {
  if (lightboxIndex === null) return
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setLightboxIndex(null)
    if (e.key === 'ArrowRight') handleNextImage()
    if (e.key === 'ArrowLeft') handlePrevImage()
  }
  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [lightboxIndex, activeGallery.length])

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

  // 1. فتح دراسة الحالة تلقائياً عند الضغط عليها من البطاقات الدوارة في الهيرو
  useEffect(() => {
    const openProjectById = (projectId: string | null) => {
      if (!projectId) return
      const found = projectsData.find((p) => p.id === projectId)
      if (found) {
        setSelectedProject(found)
      }
    }

    const params = new URLSearchParams(window.location.search)
    openProjectById(params.get('project'))

    const handleCustomOpen = (event: Event) => {
      const customEvent = event as CustomEvent<string>
      openProjectById(customEvent.detail)
    }

    window.addEventListener('open-project-case-study', handleCustomOpen)
    return () => window.removeEventListener('open-project-case-study', handleCustomOpen)
  }, [])

  // 2. دالة إغلاق النافذة المنبثقة وتنظيف الرابط
  const handleCloseModal = () => {
    setSelectedProject(null)
    setLightboxIndex(null)
    const url = new URL(window.location.href)
    if (url.searchParams.has('project')) {
      url.searchParams.delete('project')
      window.history.replaceState({}, '', url.pathname + url.hash)
    }
  }
  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            {/* <Sparkles className="w-4 h-4" /> */}
            <BadgeCheck className="w-4 h-4 text-primary" />
            {/* <span>{isAr ? 'نماذج أعمال حقيقية' : 'Proven Track Record'}</span> */}
            <span>{isAr ? 'أعمال مختارة' : 'SELECTED WORK'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {/* {isAr ? 'دراسات حالة ومشاريع منفذة' : 'Featured Case Studies'} */}
            {isAr ? ' دراسات حالة ونماذج أعمال' : 'Featured Case Studies'}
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
               id={`project-${project.id}`}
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
</div>

                      {/* <div className="flex flex-wrap items-center gap-2">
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
                      </div> */}
                      {/* {project.mockupType === 'multi-device' ? (
  <>
    <Monitor className="w-3 h-3 text-primary" />
    <Tablet className="w-3 h-3 text-primary" />
    <Smartphone className="w-3 h-3 text-primary" />
  </>
) : project.mockupType === 'laptop-mobile' ? (
  <>
    <Monitor className="w-3 h-3 text-primary" />
    <Smartphone className="w-3 h-3 text-primary" />
  </>
) : (
  <>
    <Monitor className="w-3 h-3 text-primary" />
    <span>Desktop App</span>
  </>
)} */}

                   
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
                            <span>{isAr ? 'اقرأ تفاصيل المشروع' : 'View Project Details'}</span>
                            {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                          </span>
                        </Button>
                      </div>
                    </div>

                    {/* الموك أب الاحترافي */}
                    {/* صورة المشروع المباشرة داخل إطار متصفح أنيق */}
<div
  className={cn(
    'lg:col-span-7',
    isRTL ? 'lg:order-1' : 'lg:order-2'
  )}
>
  <div
    dir="ltr"
    className="w-full rounded-2xl border border-border/90 bg-slate-950 shadow-2xl overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]"
  >
    {/* شريط متصفح علوي بسيط */}
    <div className="h-8 bg-slate-900/95 border-b border-slate-800 px-4 flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
      </div>
      <span className="text-[11px] font-medium text-slate-400 truncate max-w-[200px]">
        {content.title}
      </span>
      <span className="w-8" />
    </div>

    {/* صورة المشروع كاملة وواضحة بجميع جوانبها */}
    <div className="relative w-full bg-slate-950">
      <Image
        src={project.images.desktop}
        alt={content.title}
        width={1200}
        height={750}
        className="w-full h-auto object-contain block"
      />
    </div>
  </div>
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
                          onClick={() => setLightboxIndex(0)}
                          className="relative aspect-[16/9] w-full cursor-zoom-in group/img bg-slate-950"
                        >
                          <Image
                            src={step.image}
                            alt={isAr ? step.captionAr : step.captionEn}
                            fill
                            className="object-contain object-center"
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
      {/* {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setZoomedImage(null)}
        >
          <div className="relative max-w-6xl w-full h-[85vh]">
            <Image
              src={zoomedImage}
              alt="Zoomed preview"
              fill
              className="object-contain object-center"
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
      )} */}
            {/* معرض الصور التفاعلي الاحترافي (Lightbox Gallery) */}
      {lightboxIndex !== null && activeGallery[lightboxIndex] && (
        <div
          dir="ltr"
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 select-none"
          onClick={() => setLightboxIndex(null)}
        >
          {/* الشريط العلوي: عنوان/وصف الصورة + زر الإغلاق */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base font-bold text-slate-100 truncate">
              {isAr
                ? activeGallery[lightboxIndex].titleAr
                : activeGallery[lightboxIndex].titleEn}
            </p>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* منطقة عرض الصورة في المنتصف */}
          <div
            className="relative flex-1 max-w-5xl w-full mx-auto my-4 flex items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeGallery[lightboxIndex].image}
              alt={
                isAr
                  ? activeGallery[lightboxIndex].titleAr
                  : activeGallery[lightboxIndex].titleEn
              }
              fill
              sizes="90vw"
              priority
              className="object-contain rounded-xl"
            />
          </div>

          {/* الشريط السفلي: أزرار التمرير + العداد (01 / 05) */}
          <div
            className="flex items-center justify-between max-w-6xl w-full mx-auto pt-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous image"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <span className="text-sm sm:text-base font-mono font-bold tracking-widest text-slate-300">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(activeGallery.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next image"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </section>
  )
}

