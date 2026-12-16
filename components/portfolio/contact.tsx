"use client"

import { useState, useEffect } from 'react'
import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import {
  ArrowUpLeft,
  ArrowUpRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// رابط حدث Calendly الخاص بك
const CALENDLY_URL = 'https://calendly.com/ghadahalkam990/15min'

// ضعي مفتاح Web3Forms المجاني هنا لاستقبال الرسائل على بريدك مباشرة
const WEB3FORMS_ACCESS_KEY = 'e5dfcc76-eb6f-4659-85a1-bb06fcffed24'

const timeSlots = ['08:00', '11:00', '16:30', '17:00', '20:00', '21:00']

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void
    }
  }
}

export function Contact() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  // تحميل ملفات CSS و JS الخاصة بنافذة Calendly المنبثقة
  useEffect(() => {
    const link = document.createElement('link')
    link.href = 'https://assets.calendly.com/assets/external/widget.css'
    link.rel = 'stylesheet'
    document.head.appendChild(link)

    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.head.contains(link)) document.head.removeChild(link)
      if (document.body.contains(script)) document.body.removeChild(script)
    }
  }, [])

  // حالة التقويم الشهري التفاعلي
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [selectedDate, setSelectedDate] = useState<Date>(today)
  const [selectedTime, setSelectedTime] = useState('11:00')

  // حالة نموذج الرسالة
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')


  // حساب أيام الشهر والفراغات في بدايته
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  // جعل الإثنين بداية الأسبوع (0 = الإثنين ... 6 = الأحد)
  const firstDayRaw = new Date(year, month, 1).getDay()
  const startOffset = firstDayRaw === 0 ? 6 : firstDayRaw - 1

  const weekDays = isAr
    ? ['ن', 'ث', 'ر', 'خ', 'ج', 'س', 'ح']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const monthTitle = currentMonth.toLocaleDateString(isAr ? 'ar-SA' : 'en-US', {
    month: 'long',
    year: 'numeric',
  })

  const selectedDateLabel = selectedDate.toLocaleDateString(isAr ? 'ar-SA' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const isPastDate = (day: number) => {
    const check = new Date(year, month, day)
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return check < todayMidnight
  }

  const isSameDay = (day: number) =>
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === month &&
    selectedDate.getFullYear() === year

  // فتح نافذة Calendly المنبثقة داخل الموقع
  const openCalendlyPopup = () => {
    if (typeof window !== 'undefined' && window.Calendly) {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL })
    } else {
      window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer')
    }
  }
    const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const payload = new FormData()
      payload.append('access_key', WEB3FORMS_ACCESS_KEY.trim())
      payload.append('subject', `New Project Inquiry from ${formData.name}`)
      payload.append('name', formData.name)
      payload.append('email', formData.email)
      payload.append('company', formData.company)
      payload.append('phone', formData.phone)
      payload.append('message', formData.message)

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      })

      const result = await response.json()

      if (result.success) {
        setFormData({ name: '', email: '', company: '', phone: '', message: '' })
        setIsSubmitted(true)
      } else {
        setSubmitError(
          result.message ||
            (isAr
              ? 'تعذر إرسال الرسالة، تأكد من صحة مفتاح Web3Forms.'
              : 'Failed to send message. Please verify your Web3Forms Access Key.')
        )
      }
    } catch {
      setSubmitError(
        isAr
          ? 'حدث خطأ في الاتصال بالشبكة، يرجى المحاولة مرة أخرى.'
          : 'Network error occurred. Please check your connection and try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }


  // const handleFormSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault()
  //   setIsSubmitting(true)

  //   try {
  //     const response = await fetch('https://web3forms.com', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //         Accept: 'application/json',
  //       },
  //       body: JSON.stringify({
  //         access_key: WEB3FORMS_ACCESS_KEY,
  //         subject: `New Project Inquiry from ${formData.name}`,
  //         ...formData,
  //       }),
  //     })

  //     if (response.ok) {
  //       setIsSubmitted(true)
  //       setFormData({ name: '', email: '', company: '', phone: '', message: '' })
  //     } else {
  //       window.location.href = `mailto:contact@ghada.dev?subject=Project Inquiry from ${encodeURIComponent(
  //         formData.name
  //       )}&body=${encodeURIComponent(formData.message)}`
  //     }
  //   } catch {
  //     window.location.href = `mailto:contact@ghada.dev?subject=Project Inquiry from ${encodeURIComponent(
  //       formData.name
  //     )}&body=${encodeURIComponent(formData.message)}`
  //   } finally {
  //     setIsSubmitting(false)
  //   }
  // }

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            {/* <Sparkles className="w-4 h-4" /> */}
             <MessageSquare className="w-4 h-4 text-primary" />

            <span>{isAr ? 'ابدأ خطوتك الأولى' : 'Start Your Project'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {isAr ? 'جاهز لبدء مشروعك القادم؟' : 'Ready to Build Your Next Project?'}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {isAr
              ? 'احجز مكالمة استكشافية سريعة لمناقشة فكرتك، أو أرسل تفاصيل مشروعك وسأرد عليك خلال 24 ساعة.'
              : 'Book a quick discovery call to discuss your idea, or send your project details and I will reply within 24 hours.'}
          </p>
        </div>

        {/* الشبكة المقسمة إلى عمودين */}
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* العمود 1: بطاقة التقويم التفاعلي الكامل + نافذة Calendly */}
          <div className="lg:col-span-6 rounded-3xl bg-card border border-border/90 p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/30 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* رأس بطاقة التقويم: العنوان + التنقل بين الأشهر */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary shrink-0" />
                  <h3 className="text-base sm:text-lg font-extrabold text-foreground">
                    {isAr ? 'مكالمة استكشافية مجانية • 15 دقيقة' : 'Discovery Free Call • 15 Mins'}
                  </h3>
                </div>

                {/* التنقل بين الأشهر */}
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold text-muted-foreground">
                    {monthTitle}
                  </span>
                  <div className="flex items-center gap-1" dir="ltr">
                    <button
                      type="button"
                      onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
                      aria-label="Previous month"
                      className="p-1.5 rounded-lg bg-secondary/70 hover:bg-primary hover:text-white text-foreground transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
                      aria-label="Next month"
                      className="p-1.5 rounded-lg bg-secondary/70 hover:bg-primary hover:text-white text-foreground transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* شبكة التقويم الشهري + الأوقات المتاحة */}
              <div className="grid sm:grid-cols-12 gap-6 items-start">
                {/* التقويم الكامل بأيام الأسبوع والشهر */}
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {weekDays.map((wDay) => (
                      <div key={wDay} className="text-[11px] font-bold text-muted-foreground py-1">
                        {wDay}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {/* فراغات بداية الشهر */}
                    {Array.from({ length: startOffset }).map((_, i) => (
                      <div key={`empty-${i}`} className="h-9" />
                    ))}

                    {/* أيام الشهر */}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const dayNum = idx + 1
                      const disabled = isPastDate(dayNum)
                      const selected = isSameDay(dayNum)

                      return (
                        <button
                          key={dayNum}
                          type="button"
                          disabled={disabled}
                          onClick={() => setSelectedDate(new Date(year, month, dayNum))}
                          className={cn(
                            'h-9 rounded-xl text-xs sm:text-sm font-bold transition-all',
                            disabled
                              ? 'text-muted-foreground/30 cursor-not-allowed'
                              : selected
                              ? 'bg-foreground text-background shadow-md scale-105 cursor-pointer'
                              : 'bg-secondary/70 text-foreground hover:bg-primary/20 hover:text-primary cursor-pointer'
                          )}
                        >
                          {dayNum}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* عمود الأوقات لليوم المحدد */}
                <div className="sm:col-span-5 space-y-2.5">
                  <div className={cn('text-xs font-extrabold text-primary', isRTL ? 'text-right' : 'text-left')}>
                    {selectedDateLabel}
                  </div>
                  <div className="space-y-2" dir="ltr">
                    {timeSlots.map((slot) => {
                      const active = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={cn(
                            'w-full py-2.5 px-4 rounded-xl text-sm font-extrabold border transition-all cursor-pointer text-center',
                            active
                              ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                              : 'bg-background/70 text-foreground border-border hover:border-primary/50'
                          )}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* الشريط السفلي: زر Full Schedule + زر تأكيد الساعة */}
            <div className="pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={openCalendlyPopup}
                className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2.5 rounded-xl bg-secondary/80 hover:bg-secondary text-foreground border border-border/70 transition-colors cursor-pointer"
              >
                <CalendarIcon className="w-3.5 h-3.5 text-primary" />
                <span>{isAr ? 'جميع المواعيد المتاحة (Full Schedule)' : 'View Full Schedule'}</span>
              </button>

              <Button
                type="button"
                onClick={openCalendlyPopup}
                className="h-11 px-5 rounded-xl font-bold text-sm bg-foreground text-background hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>{isAr ? `تأكيد الساعة ${selectedTime}` : `Confirm ${selectedTime}`}</span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </span>
              </Button>
            </div>
          </div>

          {/* العمود 2: بطاقة نموذج إرسال تفاصيل المشروع */}
          <div className="lg:col-span-6 rounded-3xl bg-card border border-border/90 p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/30 flex flex-col justify-between">
            {isSubmitted ? (
              <div className="my-auto py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-foreground">
                  {isAr ? 'تم استلام رسالتك بنجاح!' : 'Message Received Successfully!'}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground max-w-md mx-auto">
                  {isAr
                    ? 'شكراً لتواصلك. سأراجع تفاصيل مشروعك وأتواصل معك في أقرب وقت.'
                    : 'Thank you for reaching out. I will review your project details and get back to you shortly.'}
                </p>
                <div className="pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsSubmitted(false)}
                    className="rounded-xl font-bold cursor-pointer"
                  >
                    {isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex items-center gap-2.5 pb-4 border-b border-border/70">
                  <div className="p-2.5 rounded-xl bg-primary/15 text-primary">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className={cn(isRTL ? 'text-right' : 'text-left')}>
                    <h3 className="text-lg font-extrabold text-foreground">
                      {isAr ? 'أرسل تفاصيل مشروعك' : 'Send Project Details'}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {isAr ? 'املأ البيانات وسأرد عليك خلال 24 ساعة' : 'Fill in the details and I will reply within 24h'}
                    </p>
                  </div>
                </div>

                {/* الصف الأول: الاسم والبريد */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                    <label className="text-xs font-bold text-foreground/90">
                      {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. Alex Morgan'}
                      className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
                    />
                  </div>

                  <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                    <label className="text-xs font-bold text-foreground/90">
                      {isAr ? 'البريد الإلكتروني *' : 'Work Email *'}
                    </label>
                    <input
                      type="email"
                      required
                      dir="ltr"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
                    />
                  </div>
                </div>

                {/* الصف الثاني: الشركة والهاتف */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                    <label className="text-xs font-bold text-foreground/90">
                      {isAr ? 'الشركة / المشروع  (اختياري)' : 'Company / Project (optional)'}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={isAr ? 'اسم شركتك أو فكرتك ' : 'Your company or startup'}
                      className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
                    />
                  </div>

                  <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                    <label className="text-xs font-bold text-foreground/90">
                      {isAr ? 'رقم الهاتف / واتساب (اختياري)' : 'Phone / WhatsApp (optional)'}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+XX XX XXX XXXX"
                      className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
                    />
                  </div>
                </div>

                {/* حقل تفاصيل المشروع */}
                <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                  <label className="text-xs font-bold text-foreground/90">
                    {isAr ? 'تفاصيل المشروع *' : 'Project Details *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      isAr
                        ? 'أخبرني عن فكرة مشروعك، الميزات المطلوبة، والوقت المتوقع للتنفيذ...'
                        : 'Tell me about your project goals, key features, and target timeline...'
                    }
                    className="w-full p-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground resize-none"
                  />
                </div>

                                {submitError && (
                  <p className="text-xs font-bold text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                    {submitError}
                  </p>
                )}


                {/* شريط الإرسال السفلي */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      {isAr
                        ? 'بياناتك محمية وتُستخدم للرد على استفسارك فقط.'
                        : 'Your details are kept strictly confidential.'}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="h-11 px-6 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 text-white">
                      <Send className="w-4 h-4" />
                      <span>
                        {isSubmitting
                          ? isAr
                            ? 'جاري الإرسال...'
                            : 'Sending...'
                          : isAr
                          ? 'إرسال الطلب'
                          : 'Send Inquiry'}
                      </span>
                    </span>
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
