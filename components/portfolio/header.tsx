"use client"

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe, Sun, Moon, ArrowUpRight, ArrowUpLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { key: 'nav.services', href: '/#services' },
  { key: 'nav.projects', href: '/#projects' },
  { key: 'nav.testimonials', href: '/#testimonials' },
  { key: 'nav.about', href: '#about' },
   { key: 'nav.contact', href: '/#contact' },
  //  { key: 'nav.faq', href: '/#faq' },
]

export function Header() {
  const { t, language, setLanguage, isRTL } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en')
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
      <div
        className={cn(
          "max-w-6xl mx-auto rounded-2xl border transition-all duration-300 backdrop-blur-2xl backdrop-saturate-150",
          scrolled
            ? "bg-card/55 dark:bg-card/50 border-border/80 shadow-xl shadow-black/10 dark:shadow-black/40 ring-1 ring-black/5 dark:ring-white/10"
            : "bg-card/40 dark:bg-card/35 border-border/60 shadow-lg shadow-black/5 dark:shadow-black/25 ring-1 ring-black/5 dark:ring-white/10"
        )}
      >
        {/* <div className="flex items-center justify-between h-[68px] px-4 sm:px-6 gap-2 "> */}
        <div className="flex items-center justify-between h-[68px] px-3 sm:px-6 gap-1.5 sm:gap-2.5">

          {/* Logo
          <a 
            href="#" 
            dir="ltr"
            className="text-lg sm:text-2xl font-bold tracking-tight text-foreground hover:text-primary transition-colors flex items-center gap-1 shrink-0"
          >
            <span className="text-primary font-mono">{'<'}</span>
            <span>Ghada.Dev</span>
            <span className="text-primary font-mono">{'/>'}</span>
          </a> */}
                    {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group  min-w-0"
          >
            {/* أيقونة دائرية بسيطة وواضحة لحرفي GH */}
            <div
              dir="ltr"
              className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 group-hover:bg-primary group-hover:border-primary flex items-center justify-center transition-all duration-300 shadow-sm"
            >
              <span className="text-sm font-black tracking-tighter text-primary group-hover:text-white transition-colors font-sans">
                GH
              </span>
            </div>
{/* <div className={cn('flex flex-col min-w-0', isRTL ? 'text-right' : 'text-left')}>
  <span className="text-sm sm:text-[17px] font-semibold text-foreground tracking-tight leading-tight truncate">
    {language === 'ar' ? 'غادة عبدالله' : 'Ghada Abdullah'}
  </span>

  
  <span
  className={cn(
    'font-medium text-muted-foreground mt-0.5 truncate',
    language === 'ar'
      ? 'text-[11px] sm:text-xs tracking-normal'
      : 'text-[9px] sm:text-[11px] uppercase tracking-[0.05em] sm:tracking-[0.14em]'
  )}
>
  {language === 'ar' ? 'مطورة مواقع وتطبيقات ويب' : 'Full Stack Web Developer'}
</span>
</div> */}
{/* <div className={cn('flex flex-col min-w-0 ps-0.5', isRTL ? 'text-right' : 'text-left')}>
  <span className="text-[15px] sm:text-[17px] font-semibold text-foreground tracking-tight leading-snug">
    {language === 'ar' ? 'غادة عبدالله' : 'Ghada Abdullah'}
  </span>

  <span
    className={cn(
      'font-medium text-muted-foreground leading-normal',
      language === 'ar'
        ? 'text-[11px] sm:text-xs tracking-normal'
        : 'text-[9px] sm:text-[11px] uppercase tracking-[0.04em] sm:tracking-[0.14em]'
    )}
  >
    {language === 'ar' ? 'مطورة مواقع وتطبيقات ويب' : 'Full Stack Web Developer'}
  </span>
</div> */}
  <div className={cn('flex flex-col min-w-0 ps-0.5', isRTL ? 'text-right' : 'text-left')}>
  <span className="text-[15px] sm:text-[17px] font-semibold text-foreground tracking-tight leading-snug">
    {language === 'ar' ? 'غادة عبدالله' : 'Ghada Abdullah'}
  </span>

  <span
    className={cn(
      'hidden md:block font-medium text-muted-foreground leading-normal',
      language === 'ar'
        ? 'text-[11px] sm:text-xs tracking-normal'
        : 'text-[9px] sm:text-[11px] uppercase tracking-[0.04em] sm:tracking-[0.14em]'
    )}
  >
    {language === 'ar' ? 'مطورة مواقع وتطبيقات ويب' : 'Full Stack Web Developer'}
  </span>
</div>



          </a>


          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="group relative px-3.5 py-2 rounded-xl text-[15px] font-semibold text-foreground/90 hover:text-primary hover:bg-primary/10 transition-all duration-200 whitespace-nowrap"
              >
                <span className="relative z-10">{t(item.key)}</span>
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-[2.5px] rounded-full bg-primary transition-all duration-300 group-hover:w-3/5" />
              </a>
            ))}
          </nav>

          {/* Controls Group + CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* كبسولة زر الثيم واللغة */}
            <div className="flex items-center bg-background/60 backdrop-blur-md border border-border/70 rounded-xl p-1 gap-0.5 sm:gap-1">
              {mounted && (
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
                  className="p-1.5 sm:p-2 rounded-lg text-foreground hover:bg-card hover:text-primary transition-all duration-200 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-[17px] h-[17px] text-amber-400" />
                  ) : (
                    <Moon className="w-[17px] h-[17px] text-slate-700" />
                  )}
                </button>
              )}

              <div className="w-[1px] h-4 bg-border/80" />

              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-foreground hover:bg-card hover:text-primary transition-all duration-200 cursor-pointer"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold tracking-wide">
                  {language === 'en' ? 'عربي' : 'EN'}
                </span>
              </button>
            </div>

            {/* Primary CTA Button - يظهر في الشاشات الكبيرة فقط لمنع خروجه عند التصغير */}
            <Button
              asChild
              className="hidden lg:inline-flex h-10 rounded-xl font-bold text-sm px-4 bg-primary text-white hover:bg-primary/90 hover:-translate-y-0.5 shadow-md shadow-primary/20 transition-all duration-200 shrink-0"
            >
              <a href="#contact" className="flex items-center gap-1.5 text-white whitespace-nowrap">
                <span>{language === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
              </a>
            </Button>

            <button
  className="lg:hidden shrink-0 p-1.5 sm:p-2 rounded-xl bg-background/60 border border-border/70 text-foreground hover:bg-card transition-colors"
  onClick={() => setIsMenuOpen(!isMenuOpen)}
  aria-label="Toggle menu"
>
  {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
</button>

          </div>
        </div>

        {/* Mobile & Tablet Dropdown Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden px-5 pb-5 pt-3 border-t border-border/60 space-y-1.5 bg-card/85 backdrop-blur-2xl rounded-b-2xl">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="block px-4 py-2.5 rounded-xl text-base font-semibold text-foreground/90 hover:text-primary hover:bg-primary/10 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.key)}
              </a>
            ))}
            <div className="pt-2">
              <Button
                asChild
                className="w-full h-11 rounded-xl font-bold text-base bg-primary text-white hover:bg-primary/90"
              >
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-white">
                  {language === 'ar' ? 'ابدأ مشروعك الآن' : 'Start a Project'}
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

