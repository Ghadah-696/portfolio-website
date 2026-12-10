"use client"

import { useLanguage } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import {
  ArrowUpRight,
  ArrowUpLeft,
  CheckCircle2,
  CreditCard,
  Gauge,
  LayoutDashboard,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function Services() {
  const { t, isRTL } = useLanguage()

  const servicesList = [
    {
      id: '1',
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-primary/15 via-background to-secondary/50 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="absolute -top-10 -right-10 w-36 h-36 bg-primary/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative z-10 flex items-center justify-between bg-card/90 backdrop-blur-md border border-border/80 rounded-xl px-3 py-2 shadow-sm">
            <div className="flex items-center gap-1.5" dir="ltr">
              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
              SaaS Platform v1.0
            </span>
          </div>
          <div className="relative z-10 grid grid-cols-12 gap-2.5 items-end pt-2">
            <div className="col-span-7 bg-card/95 border border-border/80 rounded-xl p-3 shadow-sm transition-transform duration-500 group-hover:-translate-y-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold text-muted-foreground">Active Users</span>
                <span className="text-[11px] font-bold text-emerald-500 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> +128%
                </span>
              </div>
              <div className="flex items-end gap-1.5 h-12 pt-1" dir="ltr">
                <div className="w-full bg-primary/25 rounded-t h-[35%] transition-all duration-500 group-hover:h-[45%]" />
                <div className="w-full bg-primary/40 rounded-t h-[55%] transition-all duration-500 group-hover:h-[65%]" />
                <div className="w-full bg-primary/60 rounded-t h-[45%] transition-all duration-500 group-hover:h-[75%]" />
                <div className="w-full bg-primary/80 rounded-t h-[75%] transition-all duration-500 group-hover:h-[90%]" />
                <div className="w-full bg-primary rounded-t h-[88%] transition-all duration-500 group-hover:h-full" />
              </div>
            </div>
            <div className="col-span-5 space-y-2 transition-transform duration-500 group-hover:-translate-y-1.5">
              <div className="bg-card/95 border border-border/80 rounded-xl p-2.5 shadow-sm">
                <div className="text-[10px] text-muted-foreground">MRR Revenue</div>
                <div className="text-sm font-extrabold text-foreground" dir="ltr">$14,850</div>
              </div>
              <div className="bg-primary text-white rounded-xl p-2 text-center text-[11px] font-bold shadow-md shadow-primary/20">
                API Ready ✓
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '2',
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500/15 via-background to-primary/10 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-indigo-500/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative z-10 flex items-center justify-between bg-card/95 border border-border/80 rounded-xl px-3 py-2 shadow-sm">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 text-primary" />
              <span className="text-xs font-bold text-foreground">Laravel Control Panel</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-500 border border-indigo-500/30">
              RBAC Active
            </span>
          </div>
          <div className="relative z-10 space-y-2 pt-1">
            <div className="bg-card/95 border border-border/80 rounded-xl p-2.5 shadow-sm flex items-center justify-between transition-transform duration-500 group-hover:-translate-y-0.5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-primary/15 text-primary">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <div dir="ltr" className="text-left">
                  <div className="text-[11px] font-bold text-foreground">Team & Role Permissions</div>
                  <div className="text-[10px] text-muted-foreground">Admin • Manager • Staff</div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-emerald-500">99.9% Sync</span>
            </div>
            <div className="grid grid-cols-2 gap-2 transition-transform duration-500 group-hover:-translate-y-1" dir="ltr">
              <div className="bg-card/95 border border-border/80 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Orders</span>
                <span className="text-xs font-extrabold text-primary">+340/d</span>
              </div>
              <div className="bg-card/95 border border-border/80 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">Export</span>
                <span className="text-xs font-extrabold text-foreground">PDF / CSV</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: '3',
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-accent/15 via-background to-primary/10 border border-border/80 p-4 flex items-center justify-center select-none">
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-accent/20 blur-2xl rounded-full transition-transform duration-700 group-hover:scale-125" />
          <div className="relative w-full max-w-[290px] bg-card/95 border border-border/90 rounded-xl p-3.5 shadow-md transition-transform duration-500 group-hover:scale-[1.02]">
            <div className="flex items-center justify-between mb-3">
              <div className="space-y-1.5 w-1/2">
                <div className="h-2.5 w-20 bg-foreground/80 rounded-full" />
                <div className="h-2 w-28 bg-muted-foreground/40 rounded-full" />
                <div className="pt-1">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-primary text-white text-[10px] font-bold">
                    Get Started
                  </span>
                </div>
              </div>
              <div className="w-20 h-16 rounded-xl bg-gradient-to-tr from-primary to-accent shadow-lg transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105" />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border/60" dir="ltr">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>A/B Tested UI</span>
              </div>
              <div className="flex items-center gap-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full text-xs font-extrabold transition-transform duration-500 group-hover:-translate-y-1">
                <span>+42% Conversions</span>
              </div>
            </div>
            <MousePointerClick className="w-5 h-5 text-foreground fill-background absolute bottom-7 right-16 transition-all duration-500 group-hover:translate-x-2 group-hover:-translate-y-2 drop-shadow" />
          </div>
        </div>
      ),
    },
    {
      id: '4',
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500/15 via-background to-primary/10 border border-border/80 p-4 flex flex-col justify-center gap-3 select-none">
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-emerald-500/15 blur-2xl rounded-full" />
          <div
            className="relative z-10 bg-card/95 border border-border/90 rounded-xl p-3 shadow-sm flex items-center justify-between transition-transform duration-500 group-hover:-translate-y-1"
            dir="ltr"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-primary/15 text-primary">
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-foreground">Stripe / Paddle •••• 4242</div>
                <div className="text-[10px] text-muted-foreground">Subscription Renewal</div>
              </div>
            </div>
            <span className="text-sm font-extrabold text-foreground">$299.00</span>
          </div>
          <div
            className="relative z-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 flex items-center justify-between transition-transform duration-500 group-hover:translate-y-0.5"
            dir="ltr"
          >
            <div className="flex items-center gap-2">
                           <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <div className="text-left">
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Payment Succeeded & Verified
                </div>
                <div className="text-[10px] text-muted-foreground font-mono">
                  webhook: invoice.paid • 200 OK
                </div>
              </div>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      ),
    },
    {
      id: '5',
      visual: (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500/15 via-background to-emerald-500/15 border border-border/80 p-4 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between" dir="ltr">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground bg-card/90 border border-border px-2.5 py-1 rounded-lg">
              <Gauge className="w-3.5 h-3.5 text-primary" />
              <span>Performance Audit</span>
            </span>
            <span className="text-[11px] font-mono font-bold text-emerald-500">
              0.4s Load Time
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto pt-2" dir="ltr">
            <div className="bg-card/80 border border-rose-500/30 rounded-xl p-3 text-center opacity-75 transition-opacity group-hover:opacity-50">
              <div className="text-[10px] font-bold uppercase text-rose-500 mb-1">Before</div>
              <div className="text-2xl font-black text-rose-500">48</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">Slow Queries (3.8s)</div>
            </div>
            <div className="bg-card border-2 border-emerald-500/60 rounded-xl p-3 text-center shadow-lg shadow-emerald-500/10 transition-transform duration-500 group-hover:scale-105">
              <div className="text-[10px] font-bold uppercase text-emerald-500 mb-1 flex items-center justify-center gap-1">
                <Zap className="w-3 h-3" /> After
              </div>
              <div className="text-2xl font-black text-emerald-500">98</div>
              <div className="text-[10px] text-foreground font-semibold mt-0.5">Optimized (0.4s)</div>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="services" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-bold">
            <Sparkles className="w-4 h-4" />
            <span>{t('services.badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {t('services.title')}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7">
          {servicesList.map((service, index) => (
            <div
              key={service.id}
              className={cn(
                'group relative rounded-3xl bg-card border border-border/90 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between gap-6',
                index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              )}
            >
              <div>
                {service.visual}

                <div className="flex items-center justify-between gap-2 mt-5 mb-3">
                  <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                    {t(`services.${service.id}.badge`)}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {t('services.est')} {t(`services.${service.id}.duration`)}
                  </span>
                </div>

                <div className={cn('space-y-2.5', isRTL ? 'text-right' : 'text-left')}>
                  <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                    {t(`services.${service.id}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`services.${service.id}.description`)}
                  </p>
                </div>

                <ul className="space-y-2 mt-5 pt-4 border-t border-border/60">
                  {[1, 2, 3].map((itemIdx) => (
                    <li key={itemIdx} className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{t(`services.${service.id}.item${itemIdx}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className="w-full h-11 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-sm transition-all"
              >
                <a href="#contact" className="flex items-center justify-center gap-2 text-white">
                  <span>{t('services.cta')}</span>
                  {isRTL ? <ArrowUpLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
