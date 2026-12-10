export type MockupType = 'multi-device' | 'desktop-only'

export interface CaseStudyStep {
  type: 'problem' | 'solution' | 'result'
  image?: string
  captionEn: string
  captionAr: string
}

export interface ProjectItem {
  id: string
  mockupType: MockupType // 'multi-device' = كمبيوتر + آيباد + هاتف | 'desktop-only' = سطح مكتب فقط
  accentColor: string
  tech: string[]
  images: {
    desktop: string
    tablet?: string
    mobile?: string
  }
  caseStudySteps: CaseStudyStep[]
  en: {
    category: string
    title: string
    shortDesc: string
    metric: string
    problem: string
    solution: string
    result: string[]
  }
  ar: {
    category: string
    title: string
    shortDesc: string
    metric: string
    problem: string
    solution: string
    result: string[]
  }
}

export const projectsData: ProjectItem[] = [
  {
    id: '1',
    mockupType: 'multi-device',
    accentColor: 'from-cyan-500/20 via-primary/10 to-blue-500/15',
    tech: ['Laravel', 'Tailwind CSS', 'JavaScript', 'WASM Ready'],
    images: {
      desktop: '/projects/SaaS MVP Project.webp',
      tablet: '/projects/SaaS MVP Project.webp',
      mobile: '/projects/SaaS MVP Project.webp',
    },
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/SaaS MVP Project.webp',
        captionEn: 'Browser-based processing workspace with instant drag-and-drop conversion',
        captionAr: 'واجهة المعالجة داخل المتصفح مع السحب والإفلات الفوري دون رفع للخادم',
      },
    ],
    en: {
      category: 'Privacy-First SaaS',
      title: 'Privacy-First SaaS Processing Platform',
      shortDesc: 'Client-side file conversion SaaS engineered for instant speed and zero server uploads.',
      metric: '98/100 Lighthouse Score',
      problem: 'Traditional file converters upload sensitive files to external servers, creating major privacy risks, slow processing, and high server costs.',
      solution: 'Built a fully client-side SaaS platform with modular browser-based processing, drag-and-drop workflows, and instant HEIC-to-JPG conversion without server uploads.',
      result: ['98/100 Lighthouse Performance', 'Zero-upload Privacy Architecture', 'WASM-ready Scalable System'],
    },
    ar: {
      category: 'منصة SaaS سحابية',
      title: 'منصة SaaS لمعالجة الملفات مع حماية الخصوصية',
      shortDesc: 'منصة تحويل ومعالجة ملفات تعمل بالكامل داخل المتصفح بسرعة فائقة ودون رفع الملفات للخادم.',
      metric: 'سرعة 98/100 في Lighthouse',
      problem: 'تعتمد أدوات تحويل الملفات التقليدية على رفع الملفات الحساسة إلى الخادم، مما يسبب مخاطر تتعلق بالخصوصية وبطء المعالجة وارتفاع تكلفة السيرفرات.',
      solution: 'بناء منصة SaaS تعمل بالكامل داخل المتصفح ببنية معيارية ودعم السحب والإفلات وتحويل ملفات HEIC إلى JPG فوراً دون رفع الملفات إلى الخادم.',
      result: ['درجة 98/100 في الأداء والسرعة', 'خصوصية كاملة دون رفع الملفات', 'بنية قابلة للتوسع مع WebAssembly'],
    },
  },
  {
    id: '2',
    mockupType: 'multi-device',
    accentColor: 'from-emerald-500/20 via-primary/10 to-teal-500/15',
    tech: ['Laravel', 'Paddle Billing', 'Cloudflare R2', 'Webhooks'],
    images: {
      desktop: '/projects/rika.webp',
      tablet: '/projects/rika.webp',
      mobile: '/projects/rika.webp',
    },
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/rika.webp',
        captionEn: 'Restored Paddle checkout pipeline & protected Cloudflare R2 download delivery',
        captionAr: 'مسار الدفع المُعاد بناؤه عبر Paddle وتسليم الملفات المحمية عبر Cloudflare R2',
      },
    ],
    en: {
      category: 'FinTech & Payment Recovery',
      title: 'Laravel Payment Recovery & Storage System',
      shortDesc: 'Rebuilt broken Paddle payment pipelines and stabilized Cloudflare R2 cloud storage in production.',
      metric: '100% Payment Flow Restored',
      problem: 'The platform suffered from broken Paddle payments, unstable storage behavior, and production issues after major third-party API changes.',
      solution: 'Rebuilt the Paddle payment flow for the latest API changes, stabilized Cloudflare R2 storage behavior, improved mobile responsiveness, and secured protected downloads.',
      result: ['Paddle Integration Restored', 'Cloudflare R2 Storage Stabilized', 'Zero Payment Drops in Production'],
    },
    ar: {
      category: 'أنظمة الدفع والتخزين',
      title: 'إصلاح نظام مدفوعات Laravel واستقرار البيئة التشغيلية',
      shortDesc: 'إعادة بناء مسار مدفوعات Paddle وإصلاح استقرار التخزين السحابي Cloudflare R2 في بيئة الإنتاج.',
      metric: 'استعادة المدفوعات بنسبة 100%',
      problem: 'عانت المنصة من تعطل تكامل بوابة Paddle وعدم استقرار التخزين السحابي وظهور أخطاء تشغيلية بعد تحديثات كبيرة في واجهات الربط الخارجية.',
      solution: 'إعادة بناء مسار الدفع والـ Webhooks ليتوافق مع أحدث إصدارات Paddle، وإصلاح استقرار تخزين Cloudflare R2 وتأمين روابط التحميل دون أي توقف للخدمة.',
      result: ['استعادة بوابة Paddle بالكامل', 'إصلاح واستقرار تخزين Cloudflare R2', 'حماية التحميلات المدفوعة للمشتركين'],
    },
  },
  {
    id: '3',
    mockupType: 'multi-device',
    accentColor: 'from-amber-500/20 via-primary/10 to-orange-500/15',
    tech: ['Laravel', 'RBAC Auth', 'Google reCAPTCHA', 'Tailwind CSS'],
    images: {
      desktop: '/projects/Laravel SaaS Platform.webp',
      tablet: '/projects/Laravel SaaS Platform.webp',
      mobile: '/projects/Laravel SaaS Platform.webp',
    },
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/Laravel SaaS Platform.webp',
        captionEn: 'Custom Laravel admin dashboard & role-based member download protection',
        captionAr: 'لوحة تحكم Laravel المخصصة ونظام حماية التحميلات للمشتركين',
      },
    ],
    en: {
      category: 'SaaS & Access Control',
      title: 'Secure Laravel SaaS & Custom Admin System',
      shortDesc: 'Evolved a landing page into a full SaaS platform with custom admin workflows and gated access.',
      metric: 'Full Role-Based Security',
      problem: 'The project started as a simple Laravel landing page and needed to evolve into a secure SaaS platform requiring scalable admin workflows and protected downloads.',
      solution: 'Expanded the platform in stages using Laravel, adding secure authentication, reCAPTCHA protection, dynamic admin management, and gated user downloads.',
      result: ['Custom Laravel Admin Panel', 'Protected Member Downloads', 'Responsive Tailwind Interface'],
    },
    ar: {
      category: 'لوحات تحكم وأنظمة SaaS',
      title: 'منصة Laravel آمنة مع لوحة تحكم وصلاحيات وصول',
      shortDesc: 'تطوير منصة متكاملة بلوحة تحكم مخصصة، نظام مصادقة آمن، وإدارة صلاحيات الوصول للمشتركين.',
      metric: 'تحكم كامل وحماية متقدمة',
      problem: 'بدأ المشروع كصفحة هبوط بسيطة وتطور تدريجياً إلى منصة بأسلوب SaaS تتطلب إدارة مرنة للمحتوى وتحكماً آمناً في وصول المشتركين للملفات.',
      solution: 'تطوير المنصة على مراحل باستخدام Laravel مع إضافة نظام مصادقة آمن، حماية reCAPTCHA، ولوحة تحكم مخصصة لإدارة المستخدمين والملفات المحمية.',
      result: ['لوحة تحكم Laravel مخصصة', 'تحميلات محمية للمشتركين فقط', 'واجهة متجاوبة وسريعة'],
    },
  },
  {
    id: '4',
    mockupType: 'desktop-only',
    accentColor: 'from-indigo-500/20 via-primary/10 to-purple-500/15',
    tech: ['Laravel', 'MySQL', 'Alpine.js', 'REST API'],
    images: {
      desktop: '/projects/SaaS MVP Project.webp',
    },
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/SaaS MVP Project.webp',
        captionEn: 'Centralized operations dashboard with automated reporting & staff permissions',
        captionAr: 'لوحة التحكم المركزية لإدارة العمليات والتقارير الفورية وصلاحيات الموظفين',
      },
    ],
    en: {
      category: 'Custom Business Dashboard',
      title: 'Enterprise Operations & Management System',
      shortDesc: 'Centralized desktop web portal for managing daily business workflows, reporting, and team roles.',
      metric: '3x Faster Daily Operations',
      problem: 'Manual spreadsheets and disconnected tools caused delays in tracking daily operations and generating accurate management reports.',
      solution: 'Developed a custom Laravel desktop dashboard with automated workflows, role-based access control, and instant exportable reports.',
      result: ['Centralized Operations Portal', 'Instant PDF & Excel Reporting', 'Granular Staff Permissions'],
    },
    ar: {
      category: 'لوحة تحكم إدارية مخصصة',
      title: 'نظام إدارة العمليات والتقارير للشركات',
      shortDesc: 'بوابة ويب متكاملة لسطح المكتب لإدارة العمليات اليومية، التقارير المالية، وصلاحيات فريق العمل.',
      metric: 'تسريع العمليات اليومية 3 أضعاف',
      problem: 'الاعتماد على الملفات اليدوية وتشتت البيانات كان يسبب تأخيراً في متابعة العمليات اليومية واستخراج التقارير الإدارية بدقة.',
      solution: 'تطوير لوحة تحكم مخصصة باستخدام Laravel مع أتمتة سير العمل، صلاحيات دقيقة للموظفين، وتقارير فورية قابلة للتصدير.',
      result: ['إدارة مركزية شاملة للعمليات', 'تقارير فورية بصيغة PDF و Excel', 'نظام صلاحيات متقدم للموظفين'],
    },
  },
  {
    id: '5',
    mockupType: 'desktop-only',
    accentColor: 'from-rose-500/20 via-primary/10 to-amber-500/15',
    tech: ['Laravel', 'React', 'Tailwind CSS', 'Performance Tuning'],
    images: {
      desktop: '/projects/Laravel SaaS Platform.webp',
    },
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/Laravel SaaS Platform.webp',
        captionEn: 'Smart booking calendar, unified client profiles, and automated billing',
        captionAr: 'جدول المواعيد الذكي، ملفات العملاء الموحدة، ونظام الفواتير الآلي',
      },
    ],
    en: {
      category: 'Custom Web Platform',
      title: 'Specialized Management & Booking Platform',
      shortDesc: 'High-speed desktop web application designed to streamline bookings, records, and client billing.',
      metric: 'Zero Scheduling Conflicts',
      problem: 'High administrative overhead and scheduling overlaps reduced operational efficiency and customer satisfaction.',
Use code with caution.
      solution: 'Engineered a tailored Laravel web system featuring smart scheduling, automated notifications, and unified client records.',
      result: ['Automated Smart Scheduling', 'Unified Client Profiles', 'Sub-second Page Loads'],
    },
    ar: {
      category: 'منصة إدارة متخصصة',
      title: 'منصة إدارة الحجوزات والسجلات الإلكترونية',
      shortDesc: 'تطبيق ويب عالي السرعة لسطح المكتب لتنظيم الحجوزات، السجلات الإلكترونية، والفواتير.',
      metric: 'تنظيم الحجوزات بنسبة 100%',
      problem: 'العبء الإداري وتضارب المواعيد اليدوية كان يقلل من كفاءة العمل وسرعة خدمة العملاء.',
      solution: 'بناء نظام ويب مخصص باستخدام Laravel يتضمن جدول حجوزات ذكي، ملفات إلكترونية موحدة، ونظام فواتير وتنبيهات آلي.',
      result: ['جدولة مواعيد ذكية دون تضارب', 'ملفات إلكترونية موحدة وسريعة', 'استجابة فائقة السرعة'],
    },
  },
]

