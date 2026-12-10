"use client"

import { createContext, useContext, useState, useCallback,useEffect, type ReactNode } from 'react'

type Language = 'en' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations = {
 en: {
    // Navigation
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.testimonials': 'Testimonials',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cta': 'Start a Project',

    // Hero
    'hero.badge': 'Ghada Abdullah • Full-Stack Laravel & SaaS Architect',
    'hero.title.start': 'Turning Your Idea Into a',
    'hero.title.highlight': 'Scalable Digital Product',
    'hero.description': 'I architect and build high-converting SaaS platforms, custom Laravel dashboards, and reliable payment integrations—engineered for speed, security, and real business growth.',
    'hero.cta.primary': 'Start Your Project',
    'hero.cta.secondary': 'Explore Projects',
    'hero.stat1.value': '95+ Score',
    'hero.stat1.label': 'Lighthouse Performance',
    'hero.stat2.value': '100% Secure',
    'hero.stat2.label': 'Clean Scalable Architecture',
    'hero.stat3.value': '5.0 ★',
    'hero.stat3.label': 'Client Satisfaction',

    // Services Header
    'services.badge': 'Services Built for Growth',
    'services.title': 'How I Help You Build & Scale',
    'services.subtitle': 'Practical engineering solutions focused on business outcomes, fast launch, and rock-solid reliability.',
    'services.est': 'Est.',
    'services.cta': 'Request This Service',

    // Service 1: SaaS MVP
    'services.1.badge': 'Fast & Scalable Launch',
    'services.1.duration': '2 - 4 Weeks',
    'services.1.title': 'Full-Stack SaaS MVP Development',
    'services.1.description': 'Turn your startup idea into a production-ready SaaS product with multi-tenancy, subscriptions, and clean scalable Laravel architecture.',
    'services.1.item1': 'Multi-tenant SaaS Architecture',
    'services.1.item2': 'Subscription & Plan Management',
    'services.1.item3': 'Clean Scalable Codebase',

    // Service 2: Laravel Dashboards
    'services.2.badge': 'Custom Admin & ERP',
    'services.2.duration': '1 - 3 Weeks',
    'services.2.title': 'Custom Business Dashboards with Laravel',
    'services.2.description': 'Tailored admin panels to manage operations, sales, inventory, and teams with granular role permissions and real-time analytics reports.',
    'services.2.item1': 'Granular Roles & Team Permissions',
    'services.2.item2': 'Exportable Reports & Live Analytics',
    'services.2.item3': 'Fast, Intuitive Admin Interface',

    // Service 3: Websites & Web Apps
    'services.3.badge': 'UI/UX + Custom Dev',
    'services.3.duration': '1 - 3 Weeks',
    'services.3.title': 'High-Converting Websites & Web Apps',
    'services.3.description': 'Custom websites and landing pages engineered to convert visitors into paying clients, featuring responsive UI, smooth animations, and SEO optimization.',
    'services.3.item1': 'Responsive Modern Interface',
    'services.3.item2': 'Conversion-Focused UX/UI',
    'services.3.item3': 'Technical SEO Ready',

    // Service 4: Payment Gateways
    'services.4.badge': 'Secure FinTech Integration',
    'services.4.duration': '3 - 7 Days',
    'services.4.title': 'Payment Gateways & Billing Systems',
    'services.4.description': 'Seamless integration of Stripe, Paddle, PayPal, and local gateways with reliable Webhooks, automated invoicing, and failed-payment recovery.',
    'services.4.item1': 'Stripe, Paddle & Local Gateways',
    'services.4.item2': 'Reliable Webhooks & Invoices',
    'services.4.item3': 'Idempotency & Fraud Protection',

    // Service 5: Bug Fixing & Performance
    'services.5.badge': 'Speed & Bug Fixing',
    'services.5.duration': '2 - 5 Days',
    'services.5.title': 'Bug Fixing & Speed Optimization',
    'services.5.description': 'Is a slow website or critical bug costing you customers? I audit database queries, eliminate bottlenecks, and fix complex backend issues to boost speed above 95+.',
    'services.5.item1': 'Database & Caching Optimization',
    'services.5.item2': 'Critical Bug Diagnosis & Fix',
    'services.5.item3': '95+ Core Web Vitals Score',

    // Projects
    'projects.badge': 'Proven Track Record',
    'projects.title': 'Featured Case Studies',
    'projects.subtitle': 'Real-world systems built to solve complex problems and deliver measurable business results.',
    'projects.problem': 'The Challenge',
    'projects.solution': 'The Solution',
    'projects.result': 'Business Impact',
    'projects.tech': 'Tech Stack',
    'projects.viewProject': 'Live Preview',
    'projects.requestSimilar': 'Build Something Similar',

    // Project 1: Prodeeers / Privacy SaaS
    'projects.1.category': 'B2B SaaS Platform',
    'projects.1.title': 'Privacy-First SaaS Processing Platform',
    'projects.1.metric': '98/100 Speed Score',
    'projects.1.problem': 'Traditional file converters upload sensitive files to external servers, creating major privacy risks, slow processing, and high server costs.',
    'projects.1.solution': 'Architected a client-side SaaS platform with modular browser-based processing, drag-and-drop workflows, and instant HEIC-to-JPG conversion without server uploads.',
    'projects.1.result': '98/100 Lighthouse performance • Zero server storage cost • Full user data privacy',

    // Project 2: Payment Recovery
    'projects.2.category': 'FinTech & Billing',
    'projects.2.title': 'Laravel Payment Recovery & Storage System',
    'projects.2.metric': '100% Revenue Flow Restored',
    'projects.2.problem': 'The platform suffered from broken Paddle payment flows, unstable file storage, and production errors following major third-party API updates.',
    'projects.2.solution': 'Rebuilt the entire Paddle checkout & webhook pipeline, stabilized Cloudflare R2 cloud storage, and secured authenticated download links with zero downtime.',
    'projects.2.result': 'Paddle billing restored • Cloudflare R2 stabilized • Zero payment drops in production',

    // Project 3: Eduokul / Secure SaaS
    'projects.3.category': 'SaaS & Access Control',
    'projects.3.title': 'Secure Laravel SaaS & Custom Admin System',
    'projects.3.metric': 'Full Role-Based Security',
    'projects.3.problem': 'Started as a basic landing page and needed to evolve into a full SaaS platform with protected digital assets, bot protection, and custom admin workflows.',
    'projects.3.solution': 'Engineered a multi-stage Laravel application featuring secure authentication, Google reCAPTCHA protection, dynamic admin dashboard, and gated user downloads.',
    'projects.3.result': 'Custom Laravel admin panel • Protected member downloads • Responsive Tailwind UI',

    // Project 4: Dan Clinic
    'projects.4.category': 'HealthTech Management',
    'projects.4.title': 'Dan Clinic Management & Booking System',
    'projects.4.metric': 'Zero Booking Conflicts',
    'projects.4.problem': 'Manual appointment scheduling and scattered patient records caused double bookings, administrative delays, and billing confusion.',
    'projects.4.solution': 'Developed a centralized Laravel clinic management system with smart appointment scheduling, electronic patient profiles, and automated billing.',
    'projects.4.result': 'Automated booking calendar • Instant patient record access • Streamlined daily operations',

    // Testimonials
    'testimonials.badge': 'Client Feedback',
    'testimonials.title': 'Trusted by Founders & Businesses',
    'testimonials.subtitle': 'Real feedback from clients who launched and scaled their systems with me.',
    'testimonials.1.text': 'Ghada meticulously creates the code. She shares the process clearly and delivers successful results with great attention to detail.',
    'testimonials.1.name': 'Mehmet A.',
    'testimonials.1.role': 'Founder • High-Performance SaaS MVP',
    'testimonials.2.text': 'One of the most professional developers I have worked with. Excellent communication, deep problem-solving skills, and outstanding attention to detail throughout the entire project.',
    'testimonials.2.name': 'Adam Y.',
    'testimonials.2.role': 'Product Owner • System Optimization',
    'testimonials.3.text': 'Delivered a secure custom admin panel, protected downloads, reCAPTCHA integration, and a clean responsive UI ahead of schedule.',
    'testimonials.3.name': 'Mehmet A.',
    'testimonials.3.role': 'CEO • Laravel SaaS Platform',

    // Tech Stack
    'tech.title': 'Technologies & Tools',
    'tech.subtitle': 'Modern, battle-tested stack I use to build fast and reliable systems',
    'tech.backend': 'Backend & Architecture',
    'tech.frontend': 'Frontend & UI',
    'tech.database': 'Payments & Cloud',
    'tech.devops': 'Workflow & Quality',

    // About
    'about.title': 'Why Work With Me?',
    'about.p1': 'I’m a Laravel-focused Full-Stack Developer who treats your project like a business asset, not just lines of code.',
    'about.p2': 'My approach combines clean backend architecture, high-speed performance optimization, and intuitive user interfaces using Laravel, React, and Tailwind CSS.',
    'about.p3': 'Whether you are launching a new SaaS MVP, building a custom business dashboard, or fixing a critical bottleneck, you get transparent communication and production-ready quality.',

    // Contact
    'contact.title': 'Ready to Build Your Project?',
    'contact.subtitle': 'Tell me about your idea or challenge, and let’s turn it into a reliable system.',
    'contact.email': 'Email',
    'contact.linkedin': 'LinkedIn',
    'contact.github': 'GitHub',
    'contact.upwork': 'Upwork',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Engineered for speed, security, and business growth.',
  },
  ar: {
    // Navigation
    'nav.services': 'الخدمات',
    'nav.projects': 'المشاريع',
    'nav.testimonials': 'الشهادات',
    'nav.about': 'عني',
    'nav.contact': 'تواصل',
      'nav.cta': 'ابدأ مشروعك',
    // Hero
'hero.badge': 'غادة عبدالله • مطوّرة أنظمة ويب ومنصات SaaS متكاملة',
'hero.title.start': 'أحوّل فكرتك إلى',
'hero.title.highlight': 'منصة رقمية متكاملة',
'hero.description': 'أصمّم وأطوّر منصات SaaS، لوحات تحكم مخصصة باستخدام Laravel، وحلول الدفع الإلكتروني بأعلى معايير السرعة والأمان لتكون جاهزة للنمو وجذب العملاء.',
'hero.cta.primary': 'ابدأ مشروعك الآن',
'hero.cta.secondary': 'استعرض الأعمال',
'hero.stat1.value': '+95 نقطة',
'hero.stat1.label': 'سرعة وأداء فائق',
'hero.stat2.value': 'أمان 100%',
'hero.stat2.label': 'بنية برمجية نظيفة وقابلة للتوسع',
'hero.stat3.value': '5.0 ★',
'hero.stat3.label': 'رضا العملاء والالتزام بالمواعيد',
// Services Header
'services.badge': 'خدمات مصممة لنمو أعمالك',
'services.title': 'كيف أساعدك في بناء وتطوير مشروعك؟',
'services.subtitle': 'حلول برمجية عملية تركّز على النتيجة التجارية، سرعة الإطلاق، واستقرار النظام دون تعقيدات تقنية.',
'services.est': 'المدة التقديرية:',
'services.cta': 'اطلب هذه الخدمة الآن',
// Service 1: SaaS MVP
'services.1.badge': 'إطلاق سريع وقابل للتوسع',
'services.1.duration': '2 - 4 أسابيع',
'services.1.title': 'بناء أنظمة SaaS MVP متكاملة',
'services.1.description': 'أحوّل فكرتك إلى منتج سحابي متكامل جاهز لاستقبال المشتركين؛ يشمل نظام الاشتراكات، تعدد المستأجرين، وبنية Laravel نظيفة قابلة للتوسع.',
'services.1.item1': 'بنية تعدد المستخدمين والشركات (Multi-tenancy)',
'services.1.item2': 'نظام اشتراكات وباقات جاهز',
'services.1.item3': 'كود نظيف وقابل للتطوير المستقبلي',
// Service 2: Laravel Dashboards
'services.2.badge': 'تحكم كامل وأتمتة',
'services.2.duration': '1 - 3 أسابيع',
'services.2.title': 'تصميم لوحات تحكم مخصصة باستخدام Laravel',
'services.2.description': 'لوحات تحكم ذكية لإدارة العمليات، المبيعات، المخزون، وفريق العمل؛ مزوّدة بصلاحيات دقيقة وتقارير لحظية تغنيك عن الملفات اليدوية المتفرقة.',
'services.2.item1': 'نظام أدوار وصلاحيات متقدم للموظفين',
'services.2.item2': 'تقارير مالية وإحصائيات قابلة للتصدير',
'services.2.item3': 'واجهة إدارة سريعة وسهلة الاستخدام',
// Service 3: Websites & Web Apps
'services.3.badge': 'تصميم + برمجة مخصصة',
'services.3.duration': '1 - 3 أسابيع',
'services.3.title': 'تصميم وتطوير مواقع ومنصات ويب',
'services.3.description': 'مواقع شركات وصفحات هبوط مصممة خصيصاً لإقناع الزوار وتحويلهم إلى عملاء فعليين، بتجربة مستخدم سلسة وتوافق كامل مع الجوال ومحركات البحث.',
'services.3.item1': 'واجهة عصرية متجاوبة مع كل الشاشات',
'services.3.item2': 'تجربة مستخدم مصممة لزيادة المبيعات',
'services.3.item3': 'تهيئة كاملة لمحركات البحث SEO',
// Service 4: Payment Gateways
'services.4.badge': 'ربط آمن وموثوق',
'services.4.duration': '3 - 7 أيام',
'services.4.title': 'تكامل بوابات الدفع والاشتراكات',
'services.4.description': 'ربط احترافي لبوابات الدفع العالمية والمحلية (Stripe, Paddle, PayPal) مع معالجة Webhooks، الفواتير الآلية، واسترداد المدفوعات المتعثرة.',
'services.4.item1': 'ربط Stripe / Paddle / بوابات الدفع المحلية',
'services.4.item2': 'معالجة Webhooks والفواتير الآلية',
'services.4.item3': 'حماية كاملة ضد تكرار العمليات',
// Service 5: Bug Fixing & Performance
'services.5.badge': 'تشخيص وإصلاح جذري',
'services.5.duration': '2 - 5 أيام',
'services.5.title': 'حل المشاكل وتحسين أداء المواقع',
'services.5.description': 'هل موقعك بطيء أو يعاني من أخطاء برمجية تعطل مبيعاتك؟ أقوم بتحليل قواعد البيانات، تسريع الاستعلامات، وإصلاح الأعطال لرفع سرعة الموقع فوق 95%.',
'services.5.item1': 'تسريع استعلامات قواعد البيانات والكاش',
'services.5.item2': 'إصلاح الأخطاء البرمجية الحرجة فوراً',
'services.5.item3': 'رفع تقييم السرعة و Core Web Vitals',
// Projects
'projects.badge': 'نماذج أعمال حقيقية',
'projects.title': 'دراسات حالة ومشاريع منفذة',
'projects.subtitle': 'أنظمة عملية تم بناؤها لحل تحديات حقيقية وتحقيق نتائج ملموسة وقابلة للقياس.',
'projects.problem': 'التحدي',
'projects.solution': 'الحل الهندسي',
'projects.result': 'النتيجة والأثر',
'projects.tech': 'التقنيات المستخدمة',
'projects.viewProject': 'معاينة المشروع',
'projects.requestSimilar': 'اطلب نظاماً مشابهاً',
// Project 1: Privacy SaaS
'projects.1.category': 'منصة SaaS سحابية',
'projects.1.title': 'منصة SaaS لمعالجة الملفات مع حماية الخصوصية',
'projects.1.metric': 'سرعة 98/100 في Lighthouse',
'projects.1.problem': 'تعتمد أدوات تحويل الملفات التقليدية على رفع الملفات الحساسة إلى الخادم، مما يسبب مخاطر تتعلق بالخصوصية وبطء المعالجة وارتفاع تكلفة السيرفرات.',
'projects.1.solution': 'بناء منصة SaaS تعمل بالكامل داخل المتصفح ببنية معيارية ودعم السحب والإفلات وتحويل ملفات HEIC إلى JPG فوراً دون رفع الملفات للخادم.',
'projects.1.result': 'درجة 98/100 في الأداء • صفر تكلفة تخزين على الخادم • خصوصية كاملة لبيانات المستخدم',
// Project 2: Payment Recovery
'projects.2.category': 'أنظمة الدفع والتخزين',
'projects.2.title': 'إصلاح نظام مدفوعات Laravel واستقرار البيئة التشغيلية',
'projects.2.metric': 'استعادة المدفوعات بنسبة 100%',
'projects.2.problem': 'عانت المنصة من تعطل تكامل بوابة Paddle وعدم استقرار التخزين السحابي وظهور أخطاء تشغيلية بعد تحديثات كبيرة في واجهات الربط الخارجية.',
'projects.2.solution': 'إعادة بناء مسار الدفع والـ Webhooks ليتوافق مع أحدث إصدارات Paddle، وإصلاح استقرار تخزين Cloudflare R2 وتأمين روابط التحميل دون أي توقف للخدمة.',
'projects.2.result': 'استعادة بوابة الدفع بالكامل • استقرار تخزين R2 • حماية التحميلات المدفوعة',
// Project 3: Secure Laravel SaaS
'projects.3.category': 'لوحات تحكم وأنظمة SaaS',
'projects.3.title': 'منصة Laravel آمنة مع لوحة تحكم وصلاحيات وصول',
'projects.3.metric': 'تحكم كامل وحماية متقدمة',
'projects.3.problem': 'بدأ المشروع كصفحة هبوط بسيطة وتطور تدريجياً إلى منصة بأسلوب SaaS تتطلب إدارة مرنة للمحتوى وتحكماً آمناً في وصول المشتركين للملفات.',
'projects.3.solution': 'تطوير المنصة على مراحل باستخدام Laravel مع إضافة نظام مصادقة آمن، حماية reCAPTCHA، ولوحة تحكم مخصصة لإدارة المستخدمين والملفات المحمية.',
'projects.3.result': 'لوحة تحكم مخصصة • تحميلات محمية للمشتركين • واجهة متجاوبة وسريعة',
// Project 4: Dan Clinic
'projects.4.category': 'أنظمة إدارة العيادات',
'projects.4.title': 'نظام عيادات دان لإدارة المواعيد والملفات الطبية',
'projects.4.metric': 'تنظيم المواعيد بنسبة 100%',
'projects.4.problem': 'الاعتماد على الحجز اليدوي وتشتت سجلات المرضى كان يسبب تضارباً في المواعيد وتأخيراً في استقبال المراجعين وإصدار الفواتير.',
'projects.4.solution': 'تطوير نظام متكامل لإدارة العيادات باستخدام Laravel يشمل تقويم حجوزات ذكي، ملفات طبية إلكترونية لكل مريض، ونظام فواتير وتقارير يومية.',
'projects.4.result': 'منع تضارب المواعيد نهائياً • وصول فوري لسجل المريض • أتمتة الفواتير والتقارير',
// Testimonials
'testimonials.badge': 'آراء العملاء',
'testimonials.title': 'شركاء نجاح يثقون بعملي',
'testimonials.subtitle': 'ماذا يقول أصحاب المشاريع والشركات عن تجربة العمل معي',
'testimonials.1.text': 'تعمل غادة بدقة كبيرة في كتابة الكود، وتشرح خطوات العمل بوضوح وتنجز النتائج المطلوبة باهتمام ملحوظ بالتفاصيل.',
'testimonials.1.name': 'Mehmet A.',
'testimonials.1.role': 'مؤسس مشروع • منصة SaaS عالية الأداء',
'testimonials.2.text': 'من أكثر المطورين احترافية الذين عملت معهم. تواصل ممتاز، وقدرة عالية على حل المشكلات، واهتمام كبير بالتفاصيل طوال فترة المشروع.',
'testimonials.2.name': 'Adam Y.',
'testimonials.2.role': 'مدير منتج • مشروع تحسين واستقرار الأنظمة',
'testimonials.3.text': 'تم تنفيذ لوحة تحكم مخصصة، ونظام تنزيلات محمية، وتكامل reCAPTCHA، وواجهة متجاوبة باحترافية عالية.',
'testimonials.3.name': 'Mehmet A.',
'testimonials.3.role': 'مدير تنفيذي • منصة Laravel SaaS',
// Tech Stack
'tech.title': 'التقنيات والأدوات',
'tech.subtitle': 'أحدث التقنيات الموثوقة التي أعتمد عليها لبناء أنظمة سريعة وآمنة',
'tech.backend': 'الواجهة الخلفية وقواعد البيانات',
'tech.frontend': 'الواجهة الأمامية وتجربة المستخدم',
'tech.database': 'بوابات الدفع والسحابة',
'tech.devops': 'أدوات الجودة وسير العمل',
// About
'about.title': 'لماذا تعمل معي؟',
'about.p1': 'أنا مطوّرة Full-Stack متخصصة في Laravel، أتعامل مع مشروعك كأصل تجاري يجب أن يدرّ عائداً ويعمل بكفاءة، وليس مجرد أسطر برمجية.',
'about.p2': 'يجمع عملي بين الهندسة النظيفة للواجهة الخلفية، تحسين السرعة والأداء، وبناء واجهات مستخدم عصرية باستخدام Laravel وReact وTailwind CSS.',
'about.p3': 'سواء كنت تطلق منتج SaaS جديداً، أو تحتاج لوحة تحكم مخصصة لإدارة شركتك، أو إصلاح عطل تقني يعطّل مبيعاتك؛ ستحصل على تواصل واضح وجودة جاهزة للإنتاج.',
// Contact
'contact.title': 'جاهز لبدء مشروعك القادم؟',
'contact.subtitle': 'شاركني تفاصيل فكرتك أو التحدي التقني الذي تواجهه، وسأساعدك في تحويله إلى نظام متكامل.',
'contact.email': 'البريد الإلكتروني',
'contact.linkedin': 'لينكد إن',
'contact.github': 'جيت هب',
'contact.upwork': 'أب وورك',
// Footer
'footer.rights': 'جميع الحقوق محفوظة.',
'footer.built': 'مصمم ومطوّر بأعلى معايير السرعة والأمان ونمو الأعمال.',
},
}
const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
  document.documentElement.lang = language

  document.documentElement.dir =
    language === 'ar'
      ? 'rtl'
      : 'ltr'
}, [language])

  // const setLanguage = useCallback((lang: Language) => {
  //   setLanguageState(lang)
  //   document.documentElement.lang = lang
  //   document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  // }, [])
  const setLanguage = useCallback((lang: Language) => {
  setLanguageState(lang)
}, [])

  const t = useCallback((key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key
  }, [language])

  const isRTL = language === 'ar'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
