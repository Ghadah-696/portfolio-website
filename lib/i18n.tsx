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
    'hero.greeting': 'مرحباً، أنا',
    'hero.name': 'غادة عبدالله',
    'hero.title': 'مطوّرة مواقع وتطبيقات ويب',
    'hero.description': 'أساعد الشركات وأصحاب الأعمال على تحويل أفكارهم إلى حلول رقمية احترافية، موثوقة، آمنة وقابلة للتطوير. بدءاً من مواقع الشركات والأعمال وحتى الأنظمة المخصصة وتطبيقات SaaS باستخدام Laravel.',
    // 'hero.description': 'متخصصة في بناء تطبيقات SaaS وأنظمة ويب متكاملة وموثوقة باستخدام Laravel وReact وTailwind CSS. أحرص على كتابة كود نظيف وقابل للصيانة، وإنجاز تكاملات آمنة، وتحسين الأداء، وتوظيف أدوات الذكاء الاصطناعي لتقديم حلول برمجية عملية وكفؤة.',
    'hero.cta.projects': 'عرض المشاريع',
    'hero.cta.contact': 'تواصل معي',
    
    // Services
    'services.title': 'الحلول التي أساعد الشركات على بنائها',
    'services.subtitle': 'أنظمة قابلة للتوسع وتطبيقات ويب عالية الاعتمادية مصممة لتحسين الأداء وتلبية احتياجات الاستخدام الفعلي.',
    'services.laravel.title': 'تطوير أنظمة Laravel',
    'services.laravel.description': 'بناء وتطوير تطبيقات Laravel باستخدام بنية برمجية نظيفة وهيكل قابل للتوسع وقواعد برمجية سهلة الصيانة.',
    'services.saas.title': 'تطوير نماذج SaaS الأولية (MVP)',
    'services.saas.description': 'تطوير تطبيقات SaaS قابلة للتوسع تتضمن أنظمة مصادقة آمنة وإدارة للمستخدمين وبنية جاهزة للاستخدام الفعلي.',
    'services.payment.title': 'تكامل أنظمة الدفع الإلكتروني',
    'services.payment.description': 'دمج أنظمة دفع آمنة باستخدام Stripe وPaddle مع إدارة موثوقة لعمليات الشراء والاشتراكات.',
    'services.performance.title': 'تحسين الأداء',
    'services.performance.description': 'تحسين أداء تطبيقات Laravel من خلال رفع كفاءة الواجهة الأمامية والمنطق الخلفي واستعلامات قواعد البيانات.',
    'services.api.title': 'استقرار الأنظمة وتحسينها',
    'services.api.description':'إعادة تنظيم الأنظمة غير المستقرة وتحسين سرعة الاستجابة وجعل الأنظمة الحالية أكثر موثوقية وسهولة في الصيانة.',
    'services.frontend.title':  'واجهات مستخدم متجاوبة',
    'services.frontend.description': 'بناء واجهات سريعة ومتجاوبة مع مختلف الأجهزة باستخدام React وTailwind CSS بتصميم حديث ونظيف.',
    
    // Projects
    'projects.title': 'مشاريع مميزة',
    'projects.subtitle':'حلول عملية مبنية لتقديم نتائج ملموسة وقابلة للقياس',
    'projects.problem': 'التحدي',
    'projects.solution': 'الحل',
    'projects.result': 'النتيجة',
    'projects.tech': 'التقنيات',
    'projects.viewProject': 'عرض المشروع',
    
    // Project 1
    'projects.1.title': 'منصة SaaS لمعالجة الملفات مع حماية الخصوصية',
    'projects.1.problem': 'تعتمد أغلب أدوات تحويل الملفات التقليدية على رفع الملفات إلى الخادم، مما يسبب مشاكل تتعلق بالخصوصية والأداء.',
    'projects.1.solution': 'تم بناء منصة SaaS تعمل بالكامل داخل المتصفح مع بنية معيارية ودعم السحب والإفلات وتحويل ملفات HEIC إلى JPG دون الحاجة إلى رفع الملفات إلى الخادم.',
    'projects.1.result': 'درجة 98/100 في Lighthouse • بنية تحافظ على الخصوصية دون رفع الملفات • نظام جاهز للتكامل مع WebAssembly',
    // Project 2
    'projects.2.title': "إصلاح نظام مدفوعات Laravel واستقرار البيئة التشغيلية",
    // 'projects.2.problem':"عانت المنصة من تعطل نظام دفع Paddle، وعدم استقرار في التخزين، ومشاكل في الإنتاج بعد تحديثات برمجية ضخمة من أطراف ثالثة.",
    'projects.2.problem': 'كانت المنصة تعاني من تعطل تكامل Paddle وعدم استقرار التخزين وظهور مشاكل تشغيلية بعد تحديثات كبيرة في واجهات برمجة التطبيقات الخارجية.',
    // 'projects.2.solution': "إعادة بناء تدفق مدفوعات Paddle لتوافق أحدث التحديثات، إصلاح استقرار تخزين Cloudflare R2، تحسين استجابة الجوال، وتأمين وصول التحميلات المحمية.",
    'projects.2.solution': 'تمت إعادة بناء مسار الدفع ليتوافق مع تحديثات Paddle الأخيرة، وتحسين استقرار Cloudflare R2، وتحسين تجربة الاستخدام على الأجهزة المحمولة، وتأمين الوصول إلى الملفات المحمية دون التأثير على عمل المنصة الحالية.',
    // 'projects.2.result':"استعادة بوابة Paddle • إصلاح تخزين R2 • إعادة بناء تدفق الدفع الآمن • استقرار المنصة بالكامل.",
    'projects.2.result': 'استعادة تكامل Paddle • إصلاح Cloudflare R2 • إعادة بناء مسار الدفع الآمن • تحسين استقرار المنصة',
    
    // Project 3
    'projects.3.title': 'منصة Laravel آمنة مع نظام إدارة وصلاحيات الوصول',
    // 'projects.3.problem': "بدأ المشروع كصفحة هبوط بسيطة وتطور تدريجياً إلى منصة SaaS تتطلب سير عمل إداري قابل للتوسع ونظام تحميل ملفات محمي.",
    'projects.3.problem': 'بدأ المشروع كصفحة هبوط بسيطة باستخدام Laravel ثم تطور تدريجياً إلى منصة بأسلوب SaaS تتطلب إدارة مرنة للمحتوى وتحكماً آمناً في الوصول إلى الملفات والمستخدمين.',
    // 'projects.3.solution':"توسيع المنصة عبر عدة مراحل باستخدام Laravel، إضافة نظام مصادقة آمن، حماية reCAPTCHA، إدارة إدارية ديناميكية، وتقييد التحميل للمستخدمين الموثقين فقط.",
    'projects.3.solution': 'تم تطوير المنصة على عدة مراحل باستخدام Laravel مع إضافة نظام مصادقة آمن وحماية reCAPTCHA ولوحة تحكم ديناميكية وإدارة وصول آمنة للمستخدمين المسجلين.',
    'projects.3.result': "لوحة تحكم مخصصة • تحميلات محمية للمشتركين • بنية SaaS آمنة • واجهة Tailwind متجاوبة.",
    
    // Testimonials
    'testimonials.title': 'آراء العملاء',
    'testimonials.subtitle': 'ماذا يقول العملاء عن تجربة العمل معي',
    
    'testimonials.1.text': 'تعمل غادة بدقة كبيرة في كتابة الكود، وتشرح خطوات العمل بوضوح وتنجز النتائج المطلوبة باهتمام ملحوظ بالتفاصيل.',
    'testimonials.1.name':  'Mehmet A.',
    'testimonials.1.role': 'مشروع SaaS عالي الأداء.',

    'testimonials.2.text': 'من أكثر المطورين احترافية الذين عملت معهم. تواصل ممتاز، وقدرة عالية على حل المشكلات، واهتمام كبير بالتفاصيل طوال فترة المشروع.',
    'testimonials.2.name': 'Adam Y.',
    'testimonials.2.role':'مشروع تحسين واستقرار الأنظمة.',
    
    'testimonials.3.text': 'تم تنفيذ لوحة تحكم مخصصة، ونظام تنزيلات محمية، وتكامل reCAPTCHA، وواجهة متجاوبة باستخدام Tailwind CSS.',  
    'testimonials.3.name':  'Mehmet A.',
    'testimonials.3.role': 'منصة Laravel بأسلوب SaaS.',

    // Tech Stack
    'tech.title': 'التقنيات والأدوات',
    'tech.subtitle': 'التقنيات والأدوات التي أستخدمها بشكل يومي في بناء المشاريع',
    'tech.backend': 'الواجهة الخلفية',
    'tech.frontend': 'الواجهة الأمامية',
    'tech.database': 'أنظمة SaaS والتكاملات',
    'tech.devops': 'أدوات العمل والتطوير',

    // About
    // 'about.title': 'عني',
    // 'about.p1': 'أنا مطور يركز على الأنظمة ويؤمن ببناء برمجيات قابلة للتوسع. مع خبرة واسعة في Laravel ونظام PHP البيئي، أتخصص في تحويل متطلبات الأعمال المعقدة إلى حلول أنيقة وقابلة للصيانة.',
    // 'about.p2': 'نهجي يجمع بين مبادئ الهندسة النظيفة والهندسة العملية. كل سطر كود أكتبه جاهز للإنتاج ومختبر بدقة ومحسن للأداء الفعلي.',
    // 'about.p3': 'أركز على النتائج القابلة للقياس: أوقات تحميل أسرع، معدلات تحويل أعلى، وأنظمة تتعامل مع النمو دون انهيار. عندما تعمل معي، تحصل على شريك هندسي ملتزم بنجاحك.',
    'about.title': 'عني',
    'about.p1': 'أنا مطورة Full Stack متخصصة في Laravel، أستمتع ببناء تطبيقات ويب وأنظمة قابلة للتوسع وتحويل متطلبات الأعمال إلى حلول عملية سهلة الصيانة.',
    'about.p2': 'يجمع عملي بين تطوير الواجهة الخلفية وتحسين الأداء وبناء واجهات مستخدم متجاوبة باستخدام Laravel وReact وTailwind CSS مع التركيز على البنية البرمجية النظيفة.',
    'about.p3': 'أركز على بناء أنظمة موثوقة وسهلة الصيانة تقدم تجربة استخدام جيدة وتعمل بكفاءة على مختلف الأجهزة مع مراعاة قابلية التوسع على المدى الطويل.',

    // Contact
    'contact.title': 'تواصل معي',
    'contact.subtitle': 'هل لديك مشروع أو فكرة ترغب بمناقشتها؟ يسعدني التواصل معك.',
    'contact.email': 'البريد الإلكتروني',
    'contact.linkedin': 'لينكد إن',
    'contact.github': 'جيت هب',
    'contact.upwork': 'أب وورك',
    
    // Footer
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.built': 'أركز على بناء تطبيقات ويب سريعة وقابلة للتوسع وموثوقة.',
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
