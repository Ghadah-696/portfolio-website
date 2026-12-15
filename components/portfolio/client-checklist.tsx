"use client"

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'

const steps = [
  {
    stageEn: 'Step One',
    stageAr: 'الخطوة الأولى',
    titleEn: 'Tell Me About Your Project',
    titleAr: 'أخبرني عن مشروعك',
    shortEn: 'Share your idea, goals, and what you want to achieve. A simple overview is enough to get started.',
    shortAr: 'شارك فكرتك وأهدافك وما تريد تحقيقه. وصف بسيط لمشروعك يكفي لنبدأ.',
  },
  {
    stageEn: 'Step Two',
    stageAr: 'الخطوة الثانية',
    titleEn: 'Share Your Preferences',
    titleAr: 'شاركني تفضيلاتك',
    shortEn: 'Let me know your preferred style, required features, or send examples of websites you like. No clear vision yet? No problem.',
    shortAr: 'أخبرني عن التصميم الذي تفضله والخصائص التي تحتاجها، أو أرسل أمثلة لمواقع تعجبك. ليس لديك تصور محدد؟ لا مشكلة.',
  },
  {
    stageEn: 'Step Three',
    stageAr: 'الخطوة الثالثة',
    titleEn: 'Review the Project Plan',
    titleAr: 'راجع خطة المشروع',
    shortEn: 'I will review your requirements, discuss the scope and estimated timeline with you, and define the next steps before development begins.',
    shortAr: 'سأراجع متطلباتك، وأناقش معك نطاق العمل والمدة المتوقعة، ونحدد الخطوات التالية قبل بدء التطوير.',
  },
]

export function ClientChecklist() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const timelineRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const updateProgress = () => {
      if (!timelineRef.current) return
      const rect = timelineRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const triggerPoint = windowHeight * 0.65
      const rawProgress = (triggerPoint - rect.top) / rect.height
      const clamped = Math.max(0, Math.min(1, rawProgress))
      setProgress(clamped)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress)
        ticking = true
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      e.preventDefault()
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState({}, '', '#contact')
    }
  }

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* الجانب الأول: العنوان والوصف (مثبت أثناء التمرير) */}
          <div
            className={cn(
              'lg:col-span-5 lg:sticky lg:top-32 space-y-5',
              isRTL ? 'text-right' : 'text-left'
            )}
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="w-3.5 h-2.5 rounded-[3px] bg-primary inline-block -skew-x-12" />
              <span className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-primary">
                {isAr ? 'كيف نبدأ' : 'HOW WE START'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-foreground leading-[1.18] tracking-tight">
              {isAr ? 'لنبدأ بتنفيذ مشروعك' : "Let's Bring Your Project to Life"}
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed max-w-md">
              {isAr
                ? 'أنت تقدم الفكرة والهدف، وأنا أتولى التصميم والتطوير والتفاصيل التقنية. البدء أسهل مما تتوقع.'
                : 'You bring the idea and goal, and I handle the design, development, and technical details. Getting started is easier than you think.'}
            </p>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary hover:underline underline-offset-4"
              >
                <span>{isAr ? 'ابدأ مشروعك الآن' : 'Start Your Project'}</span>
                {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
              </a>
            </div>
          </div>

          {/* الجانب الثاني: الخط الزمني التفاعلي */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* مسار الخط الخلفي */}
            <div
              className={cn(
                'absolute top-2 bottom-6 w-[2.5px] bg-border/80 rounded-full overflow-hidden',
                isRTL ? 'right-2' : 'left-2'
              )}
            >
              {/* الخط النشط الذي يتلوّن مع التمرير */}
              <div
                className="w-full bg-primary transition-all duration-150 ease-out rounded-full"
                style={{ height: `${progress * 100}%` }}
              />
            </div>

            {/* قائمة الخطوات الثلاث بوضوح كامل متساوٍ */}
            <div className="space-y-14 sm:space-y-16">
              {steps.map((step, idx) => {
                const threshold = idx === 0 ? 0.05 : idx === 1 ? 0.45 : 0.82
                const isActive = progress >= threshold

                return (
                  <div
                    key={step.stageEn}
                    className={cn(
                      'relative opacity-100 transition-colors duration-300',
                      isRTL ? 'pr-10 text-right' : 'pl-10 text-left'
                    )}
                  >
                    {/* علامة المعيّن على الخط الزمني */}
                    <span
                      className={cn(
                        'absolute top-1.5 w-4 h-3 rounded-[3px] -skew-x-12 transition-all duration-500',
                        isRTL ? 'right-[1px]' : 'left-[1px]',
                        isActive
                          ? 'bg-primary scale-110 shadow-sm shadow-primary/40'
                          : 'bg-border'
                      )}
                    />

                    {/* عنوان المرحلة الصغير */}
                    <span
                      className={cn(
                        'block text-xs font-extrabold tracking-wide mb-1.5 transition-colors duration-300',
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {isAr ? step.stageAr : step.stageEn}
                    </span>

                    {/* العنوان الرئيسي للمرحلة */}
                    <h3 className="text-2xl sm:text-[26px] font-black text-foreground tracking-tight mb-2.5">
                      {isAr ? step.titleAr : step.titleEn}
                    </h3>

                    {/* الوصف المختصر */}
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
                      {isAr ? step.shortAr : step.shortEn}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
