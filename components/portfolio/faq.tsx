"use client"

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Plus, MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '967776781947'

interface FAQItem {
  id: string
  questionAr: string
  questionEn: string
  answerAr: string
  answerEn: string
}

const faqItems: FAQItem[] = [
  {
    id: 'cost-timeline',
    questionAr: 'كم تبلغ تكلفة المشروع، وكم يستغرق تنفيذه؟',
    questionEn: 'How much does a project cost, and how long does it take?',
    answerAr:
      'كلاهما يعتمد على حجم المشروع ومتطلباته. بعد أن نناقش التفاصيل، أرسل لك التكلفة والمدة التقديرية قبل البدء بأي برمجة.',
    answerEn:
      "Both depend on the size and requirements of the project. Once we've discussed the details, I give you the cost and an estimated timeline, before any code is written.",
  },
  {
    id: 'payments',
    questionAr: 'كيف يتم الدفع؟',
    questionEn: 'How do payments work?',
    answerAr:
      'يمكنك الدفع عبر Upwork بعقد بسيط بسعر ثابت، مع ربط الدفعات بمراحل المشروع. وإذا تواصلت معي مباشرة، يمكنك الدفع بحوالة بنكية على ثلاث دفعات: 35% بعد الاتفاق على المتطلبات ونطاق المشروع، و35% عندما تصبح نسخة تعمل جاهزة لمراجعتك، و30% الأخيرة بعد الاختبار وموافقتك، وقبل أن أُطلق المشروع وأسلّمك الملفات والصلاحيات. وقد تُدفع المشاريع الصغيرة على دفعتين.',
    answerEn:
      'You can pay through Upwork, with a simple fixed-price contract and payments tied to project milestones. If you contact me directly, you can pay by bank transfer in three parts: 35% after we agree on the requirements and scope, 35% when a working version is ready for your review, and the final 30% after testing and your approval, before I launch the project and hand over the files and access. Smaller projects may be paid in two parts.',
  },
  {
    id: 'hosting-domain',
    questionAr: 'من يتولى الاستضافة والدومين؟',
    questionEn: 'Who handles the hosting and domain?',
    answerAr:
      'أنت. تُسجَّل الاستضافة والدومين باسمك لتحتفظ بالتحكم الكامل في مشروعك، وأتولى أنا رفع الموقع وإعداده والتأكد من أنه يعمل بشكل سليم.',
    answerEn:
      'You do. Both are registered in your name, so you keep full control of your project. I handle the deployment and make sure the site works properly.',
  },
  {
    id: 'after-delivery',
    questionAr: 'ماذا يحدث بعد التسليم؟',
    questionEn: 'What happens after delivery?',
    answerAr:
      'تحصل على فترة دعم مجانية تُحدد بحسب حجم المشروع وتُتفق عليها في الخطة. خلالها أصلح أي أخطاء أو مشاكل، وأجري التعديلات المطلوبة على ما سلّمته. أما الميزات الجديدة فتُعدّ عملًا منفصلًا.',
    answerEn:
      'You get a free support period, based on the size of the project and agreed in the plan. During it I fix any bugs or issues and make requested adjustments to what I delivered. New features are a separate piece of work.',
  },
  {
    id: 'communication',
    questionAr: 'كيف يتم التواصل ومتابعة سير العمل؟',
    questionEn: 'How do communication and progress updates work?',
    answerAr:
      'نتفق في البداية على القناة التي تناسبك، مثل واتساب أو البريد الإلكتروني أو رسائل Upwork. أرسل لك تحديثات مكتوبة بشكل منتظم، وتراجع نسخة تعمل قبل الإطلاق. وأرد على رسائلك خلال 24 ساعة.',
    answerEn:
      'We agree at the start on the channel that suits you, such as WhatsApp, email, or Upwork messages. I send regular written updates, and you review a working version before launch. I reply within 24 hours.',
  },
  {
    id: 'before-start',
    questionAr: 'ماذا أرسل لك قبل أن نبدأ؟',
    questionEn: 'What should I send before we start?',
    answerAr:
      'وصف مختصر لما تحتاجه بكلماتك أنت. ومن المفيد أيضًا أن ترسل أمثلة لمواقع تعجبك، وشعارك، وأي محتوى جاهز لديك. لا تحتاج إلى مواصفات تقنية، وسأساعدك في صياغة المتطلبات.',
    answerEn:
      "A short description of what you need, in your own words. Examples of websites you like, your logo, and any content you already have help too. You don't need a technical specification; I'll help you shape the requirements.",
  },
]

export function FAQ() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id)

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const defaultMessage = isAr
  ? 'مرحباً غادة، تصفحت الأسئلة الشائعة في موقعك ولدي استفسار بخصوص مشروعي.'
  : 'Hi Ghada, I checked the FAQ on your portfolio and have a question about my project.'

  // استبدلي الرقم برقم الواتساب الخاص بك بصيغة دولية بدون + أو أصفار بادئة
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 border-t border-border/40 relative"
    >
        
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start',
            isRTL ? 'text-right' : 'text-left'
          )}
          
        >
            
          {/* العمود الجانبي الثابت أثناء التمرير */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
              <span>{isAr ? 'الأسئلة الشائعة' : 'FAQ'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.15]">
              {isAr ? (
                'الأسئلة الشائعة'
              ) : (
                <>
                  Everything you
                  <br />
                  need to know
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              {isAr
                ? 'إجابات واضحة حول خطوات العمل، التكلفة، الدفع، وما يحدث بعد تسليم مشروعك.'
                : 'Clear answers about pricing, timelines, payments, and what happens after launch.'}
            </p>
          </div>

          {/* عمود الأسئلة القابلة للطي + دعوة التواصل في النهاية */}
          <div className="lg:col-span-7 space-y-3.5">
            {faqItems.map((item) => {
              const isOpen = openId === item.id
              const question = isAr ? item.questionAr : item.questionEn
              const answer = isAr ? item.answerAr : item.answerEn

              return (
                <div
                  key={item.id}
                  className={cn(
                    'rounded-2xl border transition-all duration-300 overflow-hidden',
                    isOpen
                      ? 'bg-card border-primary/40 shadow-sm'
                      : 'bg-card/60 hover:bg-card border-border/80 hover:border-border'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 cursor-pointer text-start"
                  >
                    <span className="text-base sm:text-lg font-bold text-foreground leading-snug">
                      {question}
                    </span>

                    <span
                      className={cn(
                        'w-8 h-8 rounded-full border border-border/80 bg-background/80 flex items-center justify-center shrink-0 transition-transform duration-300',
                        isOpen && 'rotate-45 border-primary/40 text-primary'
                      )}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    className={cn(
                      'grid transition-all duration-300 ease-in-out',
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/40">
                        {answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* عبارة ختامية أسفل آخر سؤال */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3 px-2 text-sm text-muted-foreground">
              <span>
                {isAr
                  ? 'سؤالك غير موجود؟'
                  : "Didn't find your question?"}
              </span>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {isAr ? 'راسلني على واتساب' : 'Message me on WhatsApp'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
