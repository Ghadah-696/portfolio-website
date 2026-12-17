"use client"

import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Compass, Layers, Code2, Rocket, CheckCircle2, FileCheck2 } from 'lucide-react'

// const processSteps = [
//    {
//     step: '01',
//     tagAr: 'فهم المتطلبات',
//     tagEn: 'UNDERSTANDING YOUR REQUIREMENTS',
//     icon: Compass,
//     titleAr: 'أفهم متطلبات مشروعك',
//     titleEn: 'Understanding Your Requirements',
//     descAr: 'أتعرف على فكرتك وأهدافك، وأناقش معك الوظائف المطلوبة والتفاصيل الأساسية لتحديد نطاق العمل بوضوح.',
//     descEn: 'I learn about your idea and goals, and discuss the required features and core details with you to clearly define the project scope.',
//     deliverableAr: 'المخرج: متطلبات واضحة ونطاق عمل متفق عليه.',
//     deliverableEn: 'Deliverable: Clear requirements and an agreed scope of work.',
//   },
//   {
//     step: '02',
//     tagAr: 'التخطيط والاتفاق',
//     tagEn: 'PLANNING & AGREEMENT',
//     icon: FileCheck2,
//     titleAr: 'الاتفاق على خطة التنفيذ',
//     titleEn: 'Planning & Agreement',
//     descAr: 'أحدد الحل التقني المناسب، والتكلفة، والمدة المتوقعة، وأولويات التنفيذ قبل البدء بالعمل.',
//     descEn: 'I define the right technical solution, cost, estimated timeline, and implementation priorities before starting development.',
//     deliverableAr: 'المخرج: خطة تنفيذ وتفاصيل المشروع المتفق عليها.',
//     deliverableEn: 'Deliverable: Implementation plan and agreed project details.',
//   },
//   {
//     step: '03',
//     tagAr: 'التطوير والتكامل',
//     tagEn: 'DEVELOPMENT & INTEGRATION',
//     icon: Code2,
//     titleAr: 'التطوير والتنفيذ',
//     titleEn: 'Development & Integration',
//     descAr: 'أبدأ بتطوير الوظائف المطلوبة، وإنشاء قواعد البيانات ولوحات التحكم وتنفيذ التكاملات البرمجية حسب نطاق المشروع.',
//     descEn: 'I start developing the required features, building databases and admin dashboards, and implementing integrations according to the project scope.',
//     deliverableAr: 'المخرج: نسخة عملية من المشروع للمراجعة.',
//     deliverableEn: 'Deliverable: A working version of the project for review.',
//   },
//   {
//     step: '04',
//     tagAr: 'الاختبار والتسليم',
//     tagEn: 'TESTING & DELIVERY',
//     icon: CheckCircle2,
//     titleAr: 'الاختبار والتسليم',
//     titleEn: 'Testing & Delivery',
//     descAr: 'أختبر الوظائف والتوافق مع الأجهزة والمتصفحات، وأعالج المشكلات المكتشفة، ثم أنشر المشروع وأسلمك الملفات وبيانات الوصول المتفق عليها.',
//     descEn: 'I test functionality and compatibility across devices and browsers, resolve any discovered issues, then deploy the project and hand over the agreed files and access credentials.',
//     deliverableAr: 'المخرج: مشروع مكتمل وجاهز للتسليم.',
//     deliverableEn: 'Deliverable: A complete project ready for handover.',
//   },

// ]
const processSteps = [
  {
    step: '01',
    tagAr: 'البداية وفهم الفكرة',
    tagEn: 'DISCOVERY & REQUIREMENTS',
    icon: Compass,
    titleAr: 'شاركني فكرتك وأهداف مشروعك',
    titleEn: 'Share Your Idea & Requirements',
    descAr: 'وصف بسيط لما تريد تحقيقه أو أمثلة لمواقع تعجبك يكفي لنبدأ. أناقش معك الوظائف الأساسية وأساعدك في توضيح الصورة الكاملة حتى لو لم يكن لديك تصور تقني محدد.',
    descEn: 'A simple overview of your goals or examples you like is enough to start. I discuss core features with you and help clarify the vision—even without a technical spec.',
    deliverableAr: 'المخرج: متطلبات واضحة ونطاق عمل متفق عليه.',
    deliverableEn: 'Deliverable: Clear requirements and an agreed scope.',
  },
  {
    step: '02',
    tagAr: 'التخطيط والاتفاق',
    tagEn: 'PLANNING & AGREEMENT',
    icon: FileCheck2,
    titleAr: 'الاتفاق على خطة التنفيذ والتكلفة',
    titleEn: 'Agree on Plan, Timeline & Cost',
    descAr: 'أراجع متطلباتك وأحدد الحل التقني المناسب، التكلفة النهائية، والمدة المتوقعة، مع ترتيب أولويات التنفيذ بوضوح قبل بدء البرمجة.',
    descEn: 'I review your requirements and define the right technical solution, final cost, estimated timeline, and implementation priorities before writing code.',
    deliverableAr: 'المخرج: خطة تنفيذ وجدول زمني متفق عليه.',
    deliverableEn: 'Deliverable: Agreed implementation plan and timeline.',
  },
  {
    step: '03',
    tagAr: 'التطوير والتكامل',
    tagEn: 'DEVELOPMENT & INTEGRATION',
    icon: Code2,
    titleAr: 'بناء المشروع ولوحات التحكم',
    titleEn: 'Development & Integrations',
    descAr: 'أبدأ بتطوير الواجهات والوظائف المطلوبة، وبناء قواعد البيانات ولوحات التحكم وربط بوابات الدفع مع إطلاعك على التقدم خطوة بخطوة.',
    descEn: 'I build the interfaces and required features, set up databases and admin panels, and integrate payment gateways while keeping you updated.',
    deliverableAr: 'المخرج: نسخة تجريبية حية للمراجعة.',
    deliverableEn: 'Deliverable: A working staging version for review.',
  },
  {
    step: '04',
    tagAr: 'الاختبار والتسليم',
    tagEn: 'TESTING & DELIVERY',
    icon: CheckCircle2,
    titleAr: 'الاختبار الشامل والإطلاق النهائي',
    titleEn: 'Testing & Final Handover',
    descAr: 'أختبر الأداء والتوافق على مختلف الأجهزة والمتصفحات، أعالج أي ملاحظات، ثم أنشر المشروع وأسلمك كامل الملفات وبيانات الوصول.',
    descEn: 'I test performance and responsiveness across devices, resolve any feedback, deploy the project, and hand over all files and credentials.',
    deliverableAr: 'المخرج: مشروع مكتمل وجاهز للتشغيل.',
    deliverableEn: 'Deliverable: Complete project ready for launch.',
  },
]


export function TechStack() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [activeStep, setActiveStep] = useState(0)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // مراقبة البطاقات أثناء التمرير لتفعيل البطاقة الموجودة في منتصف الشاشة
  useEffect(() => {
    const handleScroll = () => {
      const viewportCenter = window.innerHeight * 0.48
      let closestIndex = 0
      let minDistance = Infinity

      cardRefs.current.forEach((card, index) => {
        if (!card) return
        const rect = card.getBoundingClientRect()
        const cardCenter = rect.top + rect.height / 2
        const distance = Math.abs(viewportCenter - cardCenter)

        if (distance < minDistance) {
          minDistance = distance
          closestIndex = index
        }
      })

      setActiveStep(closestIndex)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // نسبة امتلاء شريط التقدم أسفل الرقم الكبير
  const progressPercentage = ((activeStep + 1) / processSteps.length) * 100

  return (
    <section id="process" className="py-24 lg:py-36 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* الجانب الأول: ثابت أثناء التمرير (العنوان + الرقم الكبير + شريط التقدم) */}
          <div
            className={cn(
              'lg:col-span-5 lg:sticky lg:top-32 space-y-8',
              isRTL ? 'text-right' : 'text-left'
            )}
          >
            {/* الشارة الصغيرة */}
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold tracking-widest uppercase text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>{isAr ? 'كيف أعمل معك' : 'HOW I WORK'}</span>
            </div>

            {/* العنوان الرئيسي */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.15]">
              {isAr
                ? 'من الفكرة إلى الإطلاق، في أربع خطوات واضحة.'
                : 'From brief to live site, in four clear steps.'}
            </h2>

            {/* الرقم الكبير الديناميكي + شريط التقدم تحته */}
            <div className="pt-4 space-y-5">
              <div
                dir="ltr"
                className={cn(
                  'text-7xl sm:text-8xl lg:text-9xl font-black tracking-tighter text-foreground transition-all duration-500 select-none font-mono leading-none',
                  isRTL ? 'text-right' : 'text-left'
                )}
              >
                {processSteps[activeStep].step}
              </div>

              {/* خط التقدم الذي يتلون تدريجياً مع التمرير */}
              <div className="w-full max-w-[260px] h-1.5 bg-border/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              {/* مؤشر الخطوات النصي */}
              <p className="text-xs font-bold text-muted-foreground">
                {isAr
                  ? `المرحلة ${activeStep + 1} من ${processSteps.length}`
                  : `Step ${activeStep + 1} of ${processSteps.length}`}
              </p>
            </div>
          </div>

          {/* الجانب الثاني: البطاقات المتحركة مع التمرير */}
          <div className="lg:col-span-7 space-y-8 lg:space-y-10">
            {processSteps.map((item, index) => {
              const Icon = item.icon
              const isActive = activeStep === index

              return (
                <div
                  key={item.step}
                  ref={(el) => {
                    cardRefs.current[index] = el
                  }}
                  onClick={() => setActiveStep(index)}
                  className={cn(
                    'rounded-3xl p-7 sm:p-9 border transition-all duration-500 cursor-pointer',
                    isRTL ? 'text-right' : 'text-left',
                    isActive
                      ? 'bg-card border-primary/60 opacity-100 scale-100 shadow-2xl shadow-primary/10 dark:shadow-black/50'
                      : 'bg-card/40 border-border/50 opacity-35 hover:opacity-70 scale-[0.98]'
                  )}
                >
                  {/* رأس البطاقة: الوسم + الأيقونة */}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className={cn(
                        'text-xs font-extrabold tracking-widest uppercase transition-colors duration-300',
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {isAr ? item.tagAr : item.tagEn}
                    </span>

                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-300',
                        isActive
                          ? 'bg-primary text-white border-primary shadow-md shadow-primary/25'
                          : 'bg-secondary/60 text-muted-foreground border-border/60'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* عنوان البطاقة */}
                  <h3
                    className={cn(
                      'text-xl sm:text-2xl lg:text-[26px] font-extrabold tracking-tight leading-snug mb-3 transition-colors duration-300',
                      isActive ? 'text-foreground' : 'text-foreground/70'
                    )}
                  >
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>

                  {/* وصف الخطوة */}
                  <p
                    className={cn(
                      'text-sm sm:text-base leading-relaxed mb-6 transition-colors duration-300',
                      isActive ? 'text-muted-foreground' : 'text-muted-foreground/70'
                    )}
                  >
                    {isAr ? item.descAr : item.descEn}
                  </p>

                  {/* المخرج الملموس */}
                  <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                    <span
                      className={cn(
                        'text-xs font-bold transition-colors duration-300',
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {isAr ? item.deliverableAr : item.deliverableEn}
                    </span>
                    <span className="text-xs font-mono font-bold text-muted-foreground/50">
                      {item.step} / 04
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
