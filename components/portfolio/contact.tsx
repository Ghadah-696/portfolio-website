"use client"

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import {
  ArrowUpLeft,
  ArrowUpRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// 1. ضعي رابط حسابك في Calendly هنا
const CALENDLY_URL = 'https://calendly.com'

// 2. ضعي مفتاح Web3Forms المجاني هنا لاستقبال الرسائل على بريدك مباشرة
const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE'

const availableDays = [
  { day: 14, labelAr: 'الأحد، 14', labelEn: 'Sun, 14' },
  { day: 15, labelAr: 'الإثنين، 15', labelEn: 'Mon, 15' },
  { day: 16, labelAr: 'الثلاثاء، 16', labelEn: 'Tue, 16' },
  { day: 17, labelAr: 'الأربعاء، 17', labelEn: 'Wed, 17' },
  { day: 18, labelAr: 'الخميس، 18', labelEn: 'Thu, 18' },
  { day: 21, labelAr: 'الأحد، 21', labelEn: 'Sun, 21' },
  { day: 22, labelAr: 'الإثنين، 22', labelEn: 'Mon, 22' },
  { day: 23, labelAr: 'الثلاثاء، 23', labelEn: 'Tue, 23' },
  { day: 24, labelAr: 'الأربعاء، 24', labelEn: 'Wed, 24' },
  { day: 25, labelAr: 'الخميس، 25', labelEn: 'Thu, 25' },
]

const timeSlots = ['09:30', '11:00', '14:00', '16:30']

export function Contact() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  // حالة حجز الموعد
  const [selectedDay, setSelectedDay] = useState(availableDays[1])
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

  const handleConfirmSlot = () => {
    window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer')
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
        // بديل احتياطي يفتح تطبيق البريد إذا لم يتم ضبط المفتاح بعد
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
              ? 'احجز مكالمة استكشافية سريعة لمدة 15 دقيقة لمناقشة فكرتك، أو أرسل تفاصيل مشروعك وسأرد عليك خلال 24 ساعة.'
              : 'Book a quick 15-minute discovery call to discuss your idea, or send your project details and I will reply within 24 hours.'}
          </p>
        </div>

        {/* الشبكة المقسمة إلى عمودين: حجز موعد (يسار/يمين) + نموذج رسالة */}
        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* العمود 1: بطاقة حجز المكالمة الاستكشافية (Calendly Interactive Card) */}
          <div className="lg:col-span-6 rounded-3xl bg-card border border-border/90 p-6 sm:p-8 shadow-xl shadow-black/5 dark:shadow-black/30 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {/* عنوان البطاقة وزر عرض كل المواعيد */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-primary/15 text-primary">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className={cn(isRTL ? 'text-right' : 'text-left')}>
                    <h3 className="text-lg font-extrabold text-foreground">
                      {isAr ? 'مكالمة استكشافية • 15 دقيقة' : 'Discovery Call • 15 Mins'}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {isAr ? 'استشارة مجانية لمناقشة نطاق المشروع' : 'Free consultation to scope your project'}
                    </p>
                  </div>
                </div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-secondary hover:bg-primary hover:text-white text-foreground transition-colors"
                >
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>{isAr ? 'جميع المواعيد المتاحة' : 'Full Schedule'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* شبكة اختيار اليوم والوقت */}
              <div className="grid sm:grid-cols-12 gap-5 items-start">
                {/* الأيام المتاحة */}
                <div className="sm:col-span-7 space-y-3">
                  <div className="text-xs font-bold text-muted-foreground">
                    {isAr ? 'اختر اليوم المناسب:' : 'Select an available day:'}
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {availableDays.map((item) => {
                      const isSelected = selectedDay.day === item.day
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => setSelectedDay(item)}
                          className={cn(
                            'h-11 rounded-xl text-sm font-bold transition-all cursor-pointer border',
                            isSelected
                              ? 'bg-foreground text-background border-foreground shadow-md scale-105'
                              : 'bg-secondary/60 text-foreground border-border/60 hover:border-primary/50 hover:bg-secondary'
                          )}
                        >
                          {item.day}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* الأوقات المتاحة لليوم المختار */}
                <div className="sm:col-span-5 space-y-2.5">
                  <div className="text-xs font-bold text-primary">
                    {isAr ? selectedDay.labelAr : selectedDay.labelEn}
                  </div>
                  <div className="space-y-2" dir="ltr">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={cn(
                            'w-full py-2.5 px-4 rounded-xl text-sm font-extrabold border transition-all cursor-pointer text-center',
                            isSelected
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

            {/* شريط تأكيد الموعد السفلي */}
            <div className="pt-5 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">
                {isAr
                  ? 'يتم إرسال رابط الاجتماع تلقائياً عبر Calendly'
                  : 'Meeting link sent automatically via Calendly'}
              </span>

              <Button
                type="button"
                onClick={handleConfirmSlot}
                className="h-11 px-5 rounded-xl font-bold text-sm bg-foreground text-background hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>
                    {isAr ? `تأكيد الساعة ${selectedTime}` : `Confirm ${selectedTime}`}
                  </span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </span>
              </Button>
            </div>
          </div>

          {/* العمود 2: بطاقة نموذج إرسال تفاصيل المشروع */}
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
                      {isAr ? 'الشركة / المشروع' : 'Company / Project'}
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={isAr ? 'اسم شركتك أو فكرتك' : 'Your company or startup'}
                      className="w-full h-11 px-4 rounded-xl bg-secondary/60 border border-border/80 focus:border-primary focus:outline-none text-sm text-foreground"
                    />
                  </div>

                  <div className={cn('space-y-1.5', isRTL ? 'text-right' : 'text-left')}>
                    <label className="text-xs font-bold text-foreground/90">
                      {isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp'}
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+966 5X XXX XXXX"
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
