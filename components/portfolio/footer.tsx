// "use client"

// import Link from 'next/link'
// import { useLanguage } from '@/lib/i18n'
// import { Github, Linkedin, Instagram } from 'lucide-react'

// const socialLinks = [
//   {
//     name: 'Instagram',
//     href: 'https://www.instagram.com/ghadaabdullahh/?hl=en#',
//     icon: (
//       <Instagram className="w-5 h-5" />
//     ),
//   },
//   {
//     name: 'GitHub',
//     href: 'https://github.com/Ghadah-696',
//     icon: (
//       <Github className="w-5 h-5" />
//     ),
//   },
//   {
//     name: 'LinkedIn',
//     href: 'https://www.linkedin.com/in/ghada-abdullah-82a3002a0',
//     icon: (
//       <Linkedin className="w-5 h-5" />
//     ),
//   },
  
//   {
//     name: 'Upwork',
//     href: 'https://www.upwork.com/freelancers/~01260faffb74b24ac8?mp_source=share',
//     icon: (
//       /* أيقونة Upwork نظيفة ومطابقة لمقاس أيقونات Lucide */
//       <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
//         <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
//       </svg>
//     ),
//   },
// ]

// export function Footer() {
//   const { t } = useLanguage()
//   const currentYear = new Date().getFullYear()

//   return (
//     <footer className="border-t border-border/80 bg-card/50 backdrop-blur-sm">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
//           {/* الشعار وحقوق النشر */}
//           <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-start">
//             <a
//               href="#"
//               dir="ltr"
//               className="text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors flex items-center gap-1"
//             >
//               <span className="text-primary font-mono">{'<'}</span>
//               <span>Ghada.Dev</span>
//               <span className="text-primary font-mono">{'/>'}</span>
//             </a>
//             <span className="hidden sm:inline text-border">•</span>
//             <p className="text-xs sm:text-sm text-muted-foreground">
//               © {currentYear} Ghada Abdullah. {t('footer.rights')}
//             </p>
//             <span className="text-border">•</span>
//           <Link
//             href="/privacy"
//             className="font-semibold text-foreground/80 hover:text-primary transition-colors underline-offset-4 hover:underline"
//           >
//             {/* {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'} */}
//           </Link>
//           </div>

//           {/* أيقونات المنصات فقط */}
//           <div className="flex items-center gap-2.5" dir="ltr">
//             {socialLinks.map((social) => (
//               <a
//                 key={social.name}
//                 href={social.href}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label={social.name}
//                 title={social.name}
//                 className="p-2.5 rounded-xl bg-secondary/80 border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:-translate-y-0.5 transition-all duration-200"
//               >
//                 {social.icon}
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

"use client"

import Link from 'next/link'
import { useLanguage } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { Github, Linkedin, Instagram } from 'lucide-react'

export function Footer() {
  const { language, isRTL } = useLanguage()
  const isAr = language === 'ar'
  const currentYear = new Date().getFullYear()

  return (
    <footer
      dir={isRTL ? 'rtl' : 'ltr'}
      className="border-t border-border/50 bg-background/80 backdrop-blur-md py-12"
      // className="border-t border-border/60 bg-card/30 backdrop-blur-md py-10 mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8">
          
          {/* 1. الشعار الموحّد GH + الاسم */}
          <div className="flex justify-center lg:justify-start">
            <a href="/#" className="flex items-center gap-3 group">
              <div
                dir="ltr"
                className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300 shadow-sm"
              >
                <span className="text-sm font-black tracking-tighter text-primary group-hover:text-white transition-colors font-sans">
                  GH
                </span>
              </div>

              <div className={cn('flex flex-col leading-tight', isRTL ? 'text-right' : 'text-left')}>
                <span className="text-base sm:text-lg font-black tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {isAr ? 'غادة عبدالله' : 'Ghada Abdullah'}
                </span>
                <span className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground">
                  {isAr ? 'مطورة برمجيات Full-Stack' : 'Full-Stack Developer'}
                </span>
              </div>
            </a>
          </div>

          {/* 2. حقوق الملكية في الوسط + رابط سياسة الخصوصية */}
          <div className="flex flex-col items-center justify-center text-center gap-2">
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              {isAr
                ? `© ${currentYear} غادة عبدالله. جميع الحقوق محفوظة.`
                : `© ${currentYear} Ghada Abdullah. All rights reserved.`}
            </p>
            <div className="flex items-center gap-3 text-xs font-semibold text-muted-foreground/80">
              <Link
                href="/privacy"
                className="hover:text-primary underline-offset-4 hover:underline transition-colors"
              >
                {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
            </div>
          </div>

          {/* 3. أيقونات التواصل الاجتماعي */}
          <div className="flex items-center justify-center lg:justify-end gap-2.5">
            <a
              href='https://www.instagram.com/ghadaabdullahh/?hl=en#'
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-xl bg-secondary/70 hover:bg-primary/15 hover:-translate-y-0.5 border border-border/70 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/Ghadah-696"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-xl bg-secondary/70 hover:bg-primary/15 hover:-translate-y-0.5 border border-border/70 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ghada-abdullah-82a3002a0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-xl bg-secondary/70 hover:bg-primary/15 hover:-translate-y-0.5 border border-border/70 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-200"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~01260faffb74b24ac8?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Upwork"
              className="w-10 h-10 rounded-xl bg-secondary/70 hover:bg-primary/15 hover:-translate-y-0.5 border border-border/70 hover:border-primary/40 flex items-center justify-center text-muted-foreground hover:text-primary text-xs font-black tracking-tighter transition-all duration-200"
            >
              Up
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}
