// "use client"

// import Link from 'next/link'
// import { LanguageProvider, useLanguage } from '@/lib/i18n'
// import { cn } from '@/lib/utils'
// import { ArrowLeft, ArrowRight, ShieldCheck, Globe } from 'lucide-react'

// function PrivacyContent() {
//   const { language, setLanguage, isRTL } = useLanguage()
//   const isAr = language === 'ar'

//   const sections = isAr
//     ? [
//         {
//           title: '1. من نحن',
//           body: 'يُدار هذا الموقع الشخصي بواسطة غادة عبدالله (Ghada.Dev)، مطورة برمجيات متخصصة في بناء أنظمة الويب وتطبيقات SaaS. نحن المسؤولون عن حماية البيانات الشخصية التي تشاركها معنا عبر هذا الموقع.',
//         },
//         {
//           title: '2. البيانات التي نجمعها',
//           body: 'عند تعبئة نموذج التواصل أو حجز مكالمة استكشافية، نجمع فقط البيانات التي تقدمها طواعية: الاسم، البريد الإلكتروني، اسم الشركة أو المشروع، رقم الهاتف/واتساب (اختياري)، وتفاصيل رسالتك.',
//         },
//         {
//           title: '3. كيف نستخدم بياناتك',
//           body: 'نستخدم بياناتك حصرياً للرد على استفسارك، وتنسيق مواعيد المكالمات الاستكشافية، وتقديم عروض الأسعار والخدمات البرمجية التي تطلبها. لا نستخدم بياناتك لإرسال رسائل دعائية مزعجة.',
//         },
//         {
//           title: '4. الأطراف الثالثة الموثوقة',
//           body: 'نحن لا نبيع بياناتك أو نؤجرها لأي طرف ثالث إطلاقاً. تتم معالجة الرسائل والمواعيد عبر مزودين موثوقين فقط لتشغيل الخدمة: Web3Forms (لإرسال نماذج التواصل) و Calendly (لجدولة المكالمات) و Vercel (لاستضافة الموقع).',
//         },
//         {
//           title: '5. مدة الاحتفاظ بالبيانات وحقوقك',
//           body: 'نحتفظ برسائلك فقط للمدة اللازمة لمتابعة مشروعك أو تواصلك معنا. يحق لك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها نهائياً عبر مراسلتنا مباشرة.',
//         },
//       ]
//     : [
//         {
//           title: '1. Who We Are',
//           body: 'This portfolio website is operated by Ghada Abdullah (Ghada.Dev), an independent Full-Stack Software Developer specializing in web applications and SaaS MVPs. We are responsible for protecting the personal data you share with us.',
//         },
//         {
//           title: '2. The Data We Collect',
//           body: 'When you submit the contact form or book a discovery call, we only collect the information you voluntarily provide: your name, email address, company/project name, optional phone/WhatsApp number, and project details.',
//         },
//         {
//           title: '3. How We Use Your Data',
//           body: 'We use your information strictly to respond to your inquiry, schedule discovery calls, and provide project proposals or software services you request. We do not send unsolicited marketing spam.',
//         },
//         {
//           title: '4. Trusted Service Providers',
//           body: 'We never sell or rent your personal data. To operate essential site features, data is processed securely through trusted providers: Web3Forms (form delivery), Calendly (meeting scheduling), and Vercel (website hosting).',
//         },
//         {
//           title: '5. Data Retention & Your Rights',
//           body: 'We retain inquiry details only as long as needed to handle your request and project communication. You have the right to request access, correction, or deletion of your personal data at any time by contacting us.',
//         },
//       ]

//   return (
//     <main
//       dir={isRTL ? 'rtl' : 'ltr'}
//       className="min-h-screen bg-background text-foreground py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
//     >
//       <div className="max-w-3xl mx-auto space-y-10">
//         {/* شريط التنقل العلوي */}
//         <div className="flex items-center justify-between gap-4">
//           <Link
//             href="/"
//             className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
//           >
//             {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
//             <span>{isAr ? 'العودة للرئيسية' : 'Back to Home'}</span>
//           </Link>

//           <button
//             type="button"
//             onClick={() => setLanguage(isAr ? 'en' : 'ar')}
//             className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-card border border-border hover:border-primary/40 text-xs font-bold transition-colors cursor-pointer"
//           >
//             <Globe className="w-3.5 h-3.5 text-primary" />
//             <span>{isAr ? 'English' : 'عربي'}</span>
//           </button>
//         </div>

//         {/* رأس الصفحة */}
//         <div className={cn('space-y-4 pb-8 border-b border-border/80', isRTL ? 'text-right' : 'text-left')}>
//           <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
//             <ShieldCheck className="w-4 h-4" />
//             <span>{isAr ? 'الخصوصية والأمان' : 'Legal & Privacy'}</span>
//           </div>

//           <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
//             {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
//           </h1>

//           <p className="text-base text-muted-foreground leading-relaxed">
//             {isAr
//               ? 'كيف نجمع بياناتك الشخصية ونستخدمها ونحميها بكل شفافية ووضوح.'
//               : 'How we collect, use, and protect your personal data, in plain English.'}
//           </p>

//           <p className="text-xs font-bold text-muted-foreground/80">
//             {isAr ? 'آخر تحديث: ديسمبر 2026' : 'Last updated: December 2026'}
//           </p>
//         </div>

//         {/* بنود السياسة */}
//         <div className={cn('space-y-8', isRTL ? 'text-right' : 'text-left')}>
//           {sections.map((sec) => (
//             <div key={sec.title} className="space-y-2.5">
//               <h2 className="text-lg sm:text-xl font-extrabold text-foreground">
//                 {sec.title}
//               </h2>
//               <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
//                 {sec.body}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </main>
//   )
// }

// export default function PrivacyPolicyPage() {
//   return (
//     <LanguageProvider>
//       <PrivacyContent />
//     </LanguageProvider>
//   )
// }
"use client"

import Link from 'next/link'
import { LanguageProvider, useLanguage } from '@/lib/i18n'
import { Header } from '@/components/portfolio/header'
import { Footer } from '@/components/portfolio/footer'
import { cn } from '@/lib/utils'
import { ArrowLeft, ArrowRight, ShieldCheck, Mail } from 'lucide-react'

function PrivacyContent() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'

  const sections = isAr
    ? [
        {
          number: '01',
          title: 'من نحن',
          body: 'يُدار هذا الموقع الشخصي بواسطة غادة عبدالله، مطورة برمجيات Full-Stack متخصصة في بناء أنظمة الويب وتطبيقات SaaS. نحن المسؤولون عن حماية البيانات الشخصية التي تشاركها معنا عبر هذا الموقع.',
        },
        {
          number: '02',
          title: 'البيانات التي نجمعها',
          body: 'عند تعبئة نموذج التواصل أو حجز مكالمة استكشافية، نجمع فقط البيانات التي تقدمها طواعية: الاسم، البريد الإلكتروني، اسم الشركة أو المشروع، رقم الهاتف/واتساب (اختياري)، وتفاصيل رسالتك.',
        },
        {
          number: '03',
          title: 'كيف نستخدم بياناتك',
          body: 'نستخدم بياناتك حصرياً للرد على استفسارك، وتنسيق مواعيد المكالمات الاستكشافية، وتقديم عروض الأسعار والخدمات البرمجية التي تطلبها. لا نستخدم بياناتك لإرسال رسائل دعائية مزعجة.',
        },
        {
          number: '04',
          title: 'الأطراف الثالثة الموثوقة',
          body: 'نحن لا نبيع بياناتك أو نؤجرها لأي طرف ثالث إطلاقاً. تتم معالجة الرسائل والمواعيد عبر مزودين موثوقين فقط لتشغيل الخدمة: Web3Forms (لإرسال نماذج التواصل) و Calendly (لجدولة المكالمات) و Vercel (لاستضافة الموقع).',
        },
        {
          number: '05',
          title: 'مدة الاحتفاظ بالبيانات وحقوقك',
          body: 'نحتفظ برسائلك فقط للمدة اللازمة لمتابعة مشروعك أو تواصلك معنا. يحق لك في أي وقت طلب الاطلاع على بياناتك أو تعديلها أو حذفها نهائياً عبر مراسلتنا مباشرة.',
        },
      ]
    : [
        {
          number: '01',
          title: 'Who We Are',
          body: 'This portfolio website is operated by Ghada Abdullah, an independent Full-Stack Software Developer specializing in web applications and SaaS MVPs. We are responsible for protecting the personal data you share with us.',
        },
        {
          number: '02',
          title: 'The Data We Collect',
          body: 'When you submit the contact form or book a discovery call, we only collect the information you voluntarily provide: your name, email address, company/project name, optional phone/WhatsApp number, and project details.',
        },
        {
          number: '03',
          title: 'How We Use Your Data',
          body: 'We use your information strictly to respond to your inquiry, schedule discovery calls, and provide project proposals or software services you request. We do not send unsolicited marketing spam.',
        },
        {
          number: '04',
          title: 'Trusted Service Providers',
          body: 'We never sell or rent your personal data. To operate essential site features, data is processed securely through trusted providers: Web3Forms (form delivery), Calendly (meeting scheduling), and Vercel (website hosting).',
        },
        {
          number: '05',
          title: 'Data Retention & Your Rights',
          body: 'We retain inquiry details only as long as needed to handle your request and project communication. You have the right to request access, correction, or deletion of your personal data at any time by contacting us.',
        },
      ]

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-background text-foreground">
      {/* الهيدر الموحد للموقع */}
      <Header />

      <main className="flex-1 pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          
          {/* رابط العودة السريعة */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors"
            >
              {isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
              <span>{isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
            </Link>
          </div>

          {/* رأس الصفحة */}
          <div className={cn('space-y-4 pb-8 border-b border-border/80', isRTL ? 'text-right' : 'text-left')}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>{isAr ? 'الخصوصية والأمان' : 'Legal & Privacy'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {isAr
                ? 'كيف نجمع بياناتك الشخصية ونستخدمها ونحميها بكل شفافية ووضوح.'
                : 'How we collect, use, and protect your personal data, in plain English.'}
            </p>

            <div className="pt-1">
              <span className="inline-block px-3 py-1 rounded-lg bg-secondary/70 border border-border/60 text-xs font-bold text-muted-foreground">
                {isAr ? 'آخر تحديث: ديسمبر 2026' : 'Last updated: December 2026'}
              </span>
            </div>
          </div>

          {/* بنود السياسة داخل بطاقات منظمة */}
          <div className="space-y-4">
            {sections.map((sec) => (
              <section
                key={sec.number}
                className={cn(
                  'p-6 sm:p-7 rounded-2xl bg-card/50 border border-border/70 hover:border-primary/35 transition-colors space-y-3',
                  isRTL ? 'text-right' : 'text-left'
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    dir="ltr"
                    className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 text-primary text-xs font-black flex items-center justify-center shrink-0"
                  >
                    {sec.number}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-foreground">
                    {sec.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* بطاقة التواصل للاستفسارات حول الخصوصية */}
          <div
            className={cn(
              'p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4',
              isRTL ? 'text-right' : 'text-left'
            )}
          >
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                {isAr ? 'هل لديك استفسار حول بياناتك؟' : 'Have questions about your data?'}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isAr
                  ? 'يمكنك التواصل معي مباشرة لطلب تعديل أو حذف بياناتك في أي وقت.'
                  : 'Reach out anytime to request access, updates, or deletion of your data.'}
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary/90 transition-colors shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>{isAr ? 'تواصل معي' : 'Contact Me'}</span>
            </Link>
          </div>

        </div>
      </main>

      {/* الفوتر الموحد للموقع */}
      <Footer />
    </div>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <LanguageProvider>
      <PrivacyContent />
    </LanguageProvider>
  )
}
