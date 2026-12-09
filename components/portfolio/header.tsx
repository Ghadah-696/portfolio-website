"use client"

import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Menu, X, Globe, Sun, Moon, ArrowUpRight, ArrowUpLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { key: 'nav.services', href: '#services' },
  { key: 'nav.projects', href: '#projects' },
  { key: 'nav.testimonials', href: '#testimonials' },
  { key: 'nav.about', href: '#about' },
   { key: 'nav.contact', href: '#contact' },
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
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-300">
      <div
        className={cn(
          "max-w-6xl mx-auto rounded-2xl border transition-all duration-300",
          scrolled
            ? "bg-card/95 backdrop-blur-xl border-border shadow-xl shadow-black/10 dark:shadow-black/40"
            : "bg-card/85 backdrop-blur-lg border-border/90 shadow-lg shadow-black/5 dark:shadow-black/25"
        )}
      >
        <div className="flex items-center justify-between h-[72px] px-5 sm:px-7">
          {/* Logo */}
          <a 
            href="#" 
            dir="ltr"
            className="text-xl sm:text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors flex items-center gap-1"
          >
            <span className="text-primary font-mono">{'<'}</span>
            <span>Ghada.Dev</span>
            <span className="text-primary font-mono">{'/>'}</span>
          </a>

          {/* Desktop Navigation - تفاعل بارز عند التمرير */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="group relative px-4 py-2 rounded-xl text-base font-semibold text-foreground/85 hover:text-primary hover:bg-primary/10 transition-all duration-200"
              >
                <span className="relative z-10">{t(item.key)}</span>
                {/* خط سفلي متوهج ينمو من المنتصف عند التمرير */}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-0 h-[2.5px] rounded-full bg-primary transition-all duration-300 group-hover:w-3/5" />
              </a>
            ))}
          </nav>

          {/* Controls Group + CTA */}
          <div className="flex items-center gap-3">
            {/* كبسولة منظمة لزر الثيم واللغة */}
            <div className="flex items-center bg-secondary/90 border border-border rounded-xl p-1 gap-1">
              {mounted && (
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  title={theme === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'}
                  className="p-2 rounded-lg text-foreground hover:bg-background hover:text-primary transition-all duration-200 cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-[18px] h-[18px] text-amber-400" />
                  ) : (
                    <Moon className="w-[18px] h-[18px] text-slate-700" />
                  )}
                </button>
              )}

              <div className="w-[1px] h-5 bg-border" />

              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-foreground hover:bg-background hover:text-primary transition-all duration-200 cursor-pointer"
              >
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold tracking-wide">
                  {language === 'en' ? 'عربي' : 'EN'}
                </span>
              </button>
            </div>

            {/* Primary CTA Button */}
            <Button
              asChild
              className="hidden sm:inline-flex h-11 rounded-xl font-bold text-[15px] px-5 bg-primary text-white hover:bg-primary/90 hover:-translate-y-0.5 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all duration-200"
            >
              <a href="#contact" className="flex items-center gap-2 text-white">
                <span>{language === 'ar' ? 'ابدأ مشروعك' : 'Start a Project'}</span>
                {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
              </a>
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2.5 rounded-xl bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden px-6 pb-6 pt-3 border-t border-border space-y-1.5 bg-card rounded-b-2xl">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="block px-4 py-3 rounded-xl text-base font-semibold text-foreground/90 hover:text-primary hover:bg-primary/10 transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.key)}
              </a>
            ))}
            <div className="pt-3">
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
