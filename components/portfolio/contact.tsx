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
const CALENDLY_URL = 'https://calendly.com/ghadahalkam990/30min'

// ضعي مفتاح Web3Forms المجاني هنا لاستقبال الرسائل على بريدك مباشرة
const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'

const timeSlots = ['09:30', '11:00', '14:00', '16:30']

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

    try {
      const response = await fetch('https://web3forms.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry from ${formData.name}`,
          ...formData,
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({ name: '', email: '', company: '', phone: '', message: '' })
      } else {
        window.location.href = `mailto:contact@ghada.dev?subject=Project Inquiry from ${encodeURIComponent(
          formData.name
        )}&body=${encodeURIComponent(formData.message)}`
      }
    } catch {
      window.location.href = `mailto:contact@ghada.dev?subject=Project Inquiry from ${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message)}`
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            <Sparkles className="w-4 h-4" />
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
                    {isAr ? 'مكالمة استكشافية • 30 دقيقة' : 'Discovery Call • 30 Mins'}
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
)
})}

{/* عمود الأوقات لليوم المحدد */}

<div className={cn('text-xs font-extrabold text-primary', isRTL ? 'text-right' : 'text-left')}>
{selectedDateLabel}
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

)
})}



{/* الشريط السفلي: زر Full Schedule + زر تأكيد الساعة */}



{isAr ? 'عرض جميع المواعيد المتاحة (Full Schedule)' : 'View Full Schedule'}
{isAr ? تأكيد الساعة ${selectedTime} : Confirm ${selectedTime}}
{isRTL ?  : }



{/* العمود 2: بطاقة نموذج إرسال تفاصيل المشروع */}

{isSubmitted ? (





{isAr ? 'تم استلام رسالتك بنجاح!' : 'Message Received Successfully!'}
{isAr
? 'شكراً لتواصلك. سأراجع تفاصيل مشروعك وأتواصل معك في أقرب وقت.'
: 'Thank you for reaching out. I will review your project details and get back to you shortly.'}
<Button
type="button"
variant="outline"
onClick={() => setIsSubmitted(false)}
className="rounded-xl font-bold cursor-pointer"
>
{isAr ? 'إرسال رسالة أخرى' : 'Send Another Message'}



) : (





<div className={cn(isRTL ? 'text-right' : 'text-left')}>

{isAr ? 'أرسل تفاصيل مشروعك' : 'Send Project Details'}
{isAr ? 'املأ البيانات وسأرد عليك خلال 24 ساعة' : 'Fill in the details and I will reply within 24h'}
<div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
{isAr ? 'الاسم الكامل *' : 'Full Name *'}
<input
type="text"
required
value={formData.name}
onChange={(e) => setFormData({ ...formData, name: e.target.value })}
placeholder={isAr ? 'مثال: أحمد محمد' : 'e.g. Alex Morgan'}
className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
/>
<div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
{isAr ? 'البريد الإلكتروني *' : 'Work Email *'}
<input
type="email"
required
dir="ltr"
value={formData.email}
onChange={(e) => setFormData({ ...formData, email: e.target.value })}
placeholder="name@company.com"
className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
/>

<div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
{isAr ? 'الشركة / المشروع' : 'Company / Project'}
<input
type="text"
value={formData.company}
onChange={(e) => setFormData({ ...formData, company: e.target.value })}
placeholder={isAr ? 'اسم شركتك أو فكرتك' : 'Your company or startup'}
className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
/>
<div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
{isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
<input
type="tel"
dir="ltr"
value={formData.phone}
onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
placeholder="+966 5X XXX XXXX"
className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
/>

<div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
{isAr ? 'تفاصيل المشروع *' : 'Project Details *'}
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
{isAr
? 'بياناتك محمية وتُستخدم للرد على استفسارك فقط.'
: 'Your details are kept strictly confidential.'}

{isSubmitting
? isAr
? 'جاري الإرسال...'
: 'Sending...'
: isAr
? 'إرسال الطلب'
: 'Send Inquiry'}





)}



)
}
