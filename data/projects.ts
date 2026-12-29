export type MockupType = 'multi-device' | 'desktop-only' | 'laptop-mobile'

export interface GalleryItem {
  image: string
  titleEn: string
  titleAr: string
}

export interface CaseStudyStep {
  type: 'problem' | 'solution' | 'result'
  image?: string
  captionEn: string
  captionAr: string
}

export interface ProjectItem {
  id: string
  mockupType: MockupType
  accentColor: string
  tech: string[]
  liveUrl?: string
  images: {
    desktop: string
    tablet?: string
    mobile?: string
  }
  gallery?: GalleryItem[]
  caseStudySteps: CaseStudyStep[]
  en: {
    category: string
    title: string
    shortDesc: string
    metric: string
    problem: string
    solution: string
    result: string[]
    Key?: string[]
  }
  ar: {
    category: string
    title: string
    shortDesc: string
    metric: string
    problem: string
    solution: string
    result: string[]
    Key?: string[]
  }
}


export const projectsData: ProjectItem[] = [
    {
    id: '1',
    mockupType: 'laptop-mobile',
    accentColor: 'from-cyan-500/20 via-primary/10 to-blue-500/15',
    tech: ['Laravel', 'PHP', 'JavaScript', 'Tailwind CSS', 'HEIC to JPG'],
    // liveUrl: 'https://prodeeers.com',
    images: {
      desktop: '/projects/ProHomepage.webp',
      mobile: '/projects/Mobile.webp',
    },
       gallery: [
      {
        image: '/projects/ProHomepage.webp',
        titleEn: '01 • Prodeeers Homepage — Privacy-First Browser Workspace',
        titleAr: '01 • الصفحة الرئيسية — واجهة تحويل الملفات داخل المتصفح',
      },
      {
        image: '/projects/update.webp',
        titleEn: '02 • Client-Side Processing — Local HEIC-to-JPG Conversion',
        titleAr: '02 • المعالجة المحلية — تحويل صور HEIC إلى JPG داخل المتصفح',
      },
      {
        image: '/projects/prodeeers.webp',
        titleEn: '03 • Drag & Drop Workspace + Automatic Download Upon Completion',
        titleAr: '03 • السحب والإفلات مع التحميل التلقائي الفوري فور انتهاء المعالجة',
      },
      {
        image: '/projects/Mobile.webp',
        titleEn: '04 • Responsive Mobile Interface',
        titleAr: '04 • التصميم المتجاوب في وضع الهاتف الذكي',
      },
      {
        image: '/projects/proLighthouse.webp',
        titleEn: '05 • Lighthouse Audit — 98 Performance & 100 Best Practices',
        titleAr: '05 • نتيجة فحص Lighthouse — 98 في الأداء و 100 في أفضل الممارسات',
      },
    ],

    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/ProHomepage.webp',
        captionEn: 'Browser-based HEIC-to-JPG workspace with drag-and-drop selection and zero server uploads',
        captionAr: 'واجهة تحويل صور HEIC إلى JPG داخل المتصفح مع السحب والإفلات دون رفع للخادم',
      },
    ],
    en: {
      category: 'Client Project • Privacy-First Web App',
      title: 'Prodeeers — Privacy-First Image Converter',
      shortDesc:
        'A privacy-focused web application that converts HEIC images into JPG directly in the browser without uploading files to a server.',
      metric: '100% Client-Side Processing • Zero Server Uploads',
      problem:
        'Traditional online image converters require users to upload sensitive photos to external servers, creating privacy risks, slower processing times, and unnecessary server overhead.',
      solution:
        'Developed a clean, responsive web application using Laravel, JavaScript, and Tailwind CSS with client-side image processing. Enabled drag-and-drop file selection, local HEIC-to-JPG conversion inside the browser, and automatic download of converted images without server uploads.',
      result: [
        '100% Client-Side Image Processing (Zero Uploads)',
        'Drag & Drop Selection + Instant Auto-Download',
        'Clean, Responsive Interface Across All Devices',
      ],
    },
    ar: {
      category: 'مشروع عميل • تطبيق ويب فائق الخصوصية',
      title: 'Prodeeers — أداة تحويل صور مع حماية الخصوصية',
      shortDesc:
        'تطبيق ويب يركّز على الخصوصية يتيح تحويل صور HEIC إلى JPG مباشرة داخل المتصفح دون رفع الملفات إلى الخادم.',
      metric: 'معالجة 100% داخل المتصفح • دون رفع للخادم',
      problem:
        'تتطلب أدوات تحويل الصور التقليدية رفع الصور الخاصة إلى خوادم خارجية، مما يثير مخاوف تتعلق بالخصوصية ويبطئ عملية التحويل.',
      solution:
        'تطوير تطبيق ويب نظيف ومتجاوب باستخدام Laravel و JavaScript و Tailwind CSS لمعالجة الصور محلياً داخل المتصفح، مع دعم السحب والإفلات وتحويل HEIC إلى JPG وتنزيل الصور المحولة تلقائياً دون أي رفع للخادم.',
      result: [
        'معالجة محلية بالكامل داخل المتصفح دون رفع الملفات',
        'دعم السحب والإفلات والتنزيل التلقائي الفوري',
        'واجهة مستخدم نظيفة ومتجاوبة مع جميع الشاشات',
      ],
    },
  },

    {
    id: '2',
    mockupType: 'desktop-only',
    accentColor: 'from-blue-500/20 via-indigo-500/10 to-card',
    tech: ['Laravel 12', 'PHP', 'Blade', 'Tailwind CSS', 'MySQL', 'reCAPTCHA'],
    // liveUrl: 'https://eduokul.com', // أزيلي التعليق وضعي الرابط إذا كان متاحاً للعامة
    images: {
      desktop: '/projects/eduokul-home.webp', // ضعي مسار الصورة الرئيسية هنا
    },
     gallery: [
      {
        image: '/projects/eduokul-home.webp',
        titleEn: '01 • Eduokul Homepage — Educational Software Platform',
        titleAr: '01 • الصفحة الرئيسية — واجهة منصة إديوكول للبرمجيات التعليمية',
      },
      {
        image: '/projects/eduokul-program.webp',
        titleEn: '02 • Software Product Page — ProSchool Desktop & reCAPTCHA Protection',
        titleAr: '02 • صفحة عرض البرنامج — تفاصيل ProSchool Desktop وحماية التحميل بـ reCAPTCHA',
      },
      {
        image: '/projects/eduokul-admin-files.webp',
        titleEn: '03 • Admin Dashboard — Managing & Uploading Downloadable Files',
        titleAr: '03 • لوحة التحكم — إدارة ورفع الملفات القابلة للتحميل ومتابعة الإحصائيات',
      },
      {
        image: '/projects/eduokul-tablet.webp',
        titleEn: '04 • Tablet View — Adaptive Layout & Touch Navigation',
        titleAr: '04 • عرض التابلت — تصميم متكيف وتنقل مريح للشاشات المتوسطة',
      },
      {
        image: '/projects/eduokul-mobile.webp',
        titleEn: '05 • Mobile View — Responsive Smartphone Experience',
        titleAr: '05 • عرض الهاتف — تجربة مستخدم متجاوبة بالكامل للهواتف الذكية',
      },
            {
        image: '/projects/eduokul-admin-content.webp',
        titleEn: '04 • Admin Dashboard — Dynamic Page Content Management',
        titleAr: '04 • لوحة التحكم — إدارة وتحديث محتوى أقسام الموقع ديناميكياً',
      },

    ],

    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/eduokul-home.webp',
        captionEn: 'Custom Laravel admin dashboard for managing users, content, and protected files',
        captionAr: 'لوحة تحكم Laravel مخصصة لإدارة المستخدمين والمحتوى والملفات المحمية',
      },
    ],
    en: {
      category: 'Client Project • Laravel SaaS MVP',
      title: 'Eduokul — Education Platform & SaaS MVP',
      shortDesc:
        'Evolved a simple Laravel landing page into a secure SaaS-style education platform with a custom admin dashboard, user management, and protected downloads.',
      metric: '100% Protected Downloads & Login Security',
      problem:
        'Eduokul started as a basic landing page that lacked user authentication, centralized content administration, and secure file delivery—exposing downloadable educational resources to unauthorized access and direct link sharing.',
      solution:
        'Developed the platform from scratch using Laravel 12, MySQL, and Tailwind CSS. Built a custom admin dashboard to manage users and dynamic content, implemented a protected download flow restricted to authenticated users, and integrated Google reCAPTCHA to secure login against automated bots.',
      result: [
        'Custom Admin Dashboard & User Management',
        'Protected Downloads (Zero Link Sharing)',
        'Google reCAPTCHA Login Protection',
      ],
    },
    ar: {
      category: 'مشروع عميل • منصة SaaS بـ Laravel',
      title: 'منصة إديوكول — نظام تعليمي ولوحة تحكم محمية',
      shortDesc:
        'تطوير صفحة هبوط بسيطة إلى منصة تعليمية متكاملة بنظام SaaS تضم لوحة تحكم مخصصة، إدارة للمستخدمين، ونظام تنزيل ملفات محمي.',
      metric: 'حماية كاملة للملفات وتسجيل الدخول',
      problem:
        'بدأت منصة إديوكول كصفحة تعريفية بسيطة تفتقر إلى نظام مصادقة للمستخدمين ولوحة إدارة مركزية، مما كان يعرّض الملفات التعليمية للوصول غير المصرح به ومشاركة الروابط المباشرة.',
      solution:
        'تطوير المنصة من الصفر باستخدام Laravel 12 و MySQL و Tailwind CSS، وبناء لوحة تحكم إدارية لإدارة المستخدمين والمحتوى، وتنفيذ نظام تنزيل محمي يقتصر على المستخدمين المسجلين فقط، مع دمج Google reCAPTCHA لحماية تسجيل الدخول.',
      result: [
        'لوحة تحكم مخصصة لإدارة المستخدمين والمحتوى',
        'حماية كاملة للملفات ومنع مشاركة الروابط',
        'تأمين تسجيل الدخول عبر Google reCAPTCHA',
      ],
    },
  },

    {
    id: '3',
    mockupType: 'desktop-only',
    accentColor: 'from-emerald-500/20 via-primary/10 to-slate-900',
    tech: ['Laravel', 'PHP', 'Paddle Billing', 'Webhooks', 'Cloudflare R2'],
    images: {
      desktop: '/projects/rika2.webp',
    },
    gallery: [
      {
        image: '/projects/rika2.webp',
        titleEn: 'Laravel Platform — Dashboard & Restored Payment System',
        titleAr: 'منصة Laravel — لوحة التحكم ونظام الدفع المُعاد تأهيله',
      },
      // {
      //   image: '/projects/paddle-webhooks-flow.webp',
      //   titleEn: 'Paddle Billing — Checkout, Subscriptions & Webhook Sync',
      //   titleAr: 'Paddle Billing — تدفق المدفوعات والاشتراكات وإشعارات Webhooks',
      // },
      // {
      //   image: '/projects/cloudflare-r2-delivery.webp',
      //   titleEn: 'Cloudflare R2 — Secure File Storage & Download Delivery',
      //   titleAr: 'Cloudflare R2 — التخزين السحابي الآمن وتسليم الملفات',
      // },
    ],
    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/rika2.webp',
        captionEn: 'Restored multi-flow payment architecture (purchases, carts, subscriptions & deposits) with Paddle Billing and Cloudflare R2',
        captionAr: 'إعادة بناء تدفق المدفوعات (المشتريات، السلة، الاشتراكات، والإيداعات) مع ربط Paddle Billing و Cloudflare R2',
      },
    ],
    en: {
      category: 'Client Project • Laravel & FinTech Recovery',
      title: 'Laravel System Recovery & Paddle Billing Integration',
      shortDesc:
        'Restored and modernized a live Laravel platform by migrating to Paddle Billing, fixing payment webhooks, and securing file delivery via Cloudflare R2.',
      metric: 'Full Payment Flow Restored • Paddle Billing & R2 Storage',
      problem:
        'Following changes to Paddle’s payment infrastructure, the existing Laravel platform suffered broken checkout, subscription, and deposit workflows, alongside outdated file delivery and interface usability issues.',
      solution:
        'Migrated the legacy integration from Paddle Classic to Paddle Billing and re-engineered payment webhooks to reliably handle transaction events across purchases, carts, subscriptions, and deposits. Integrated Cloudflare R2 for secure file storage and download delivery, while resolving core application bugs and UI/UX bottlenecks.',
      result: [
        'Seamless Migration from Paddle Classic to Paddle Billing',
        'Restored Purchases, Carts, Subscriptions & Webhook Events',
        'Secure Cloud File Delivery via Cloudflare R2 + UI/UX Fixes',
      ],
    },
    ar: {
      category: 'مشروع عميل • إنقاذ أنظمة Laravel وبوابات الدفع',
      title: 'إعادة تكامل بوابة الدفع وتطوير منصة Laravel',
      shortDesc:
        'إصلاح وتحديث منصة Laravel قائمة عبر الانتقال إلى Paddle Billing، وضبط إشعارات Webhooks، وتأمين تخزين وتسليم الملفات عبر Cloudflare R2.',
      metric: 'استعادة كاملة لتدفق المدفوعات • ربط Paddle Billing و R2',
      problem:
        'بعد التغييرات في خدمات الدفع من Paddle، تعطلت عمليات الشراء والسلة والاشتراكات والإيداعات في المنصة، بالإضافة إلى وجود مشاكل في تسليم الملفات وتجربة استخدام الواجهة.',
      solution:
        'تحديث الربط البرمجي بالكامل من Paddle Classic إلى Paddle Billing وإعادة ضبط معالجة Webhooks لتتبع جميع المعاملات المالية بدقة. كما تم ربط Cloudflare R2 لتخزين الملفات وتسليمها بأمان، وإصلاح الأخطاء البرمجية وتحسين واجهة وتجربة المستخدم في المنصة.',
      result: [
        'انتقال ناجح وكامل من Paddle Classic إلى Paddle Billing',
        'استعادة عمليات الشراء والاشتراكات والإيداعات وربط Webhooks',
        'تأمين تخزين وتسليم الملفات عبر Cloudflare R2 وتحسين الواجهة',
      ],
    },
  },

    {
    id: '4',
    mockupType: 'desktop-only',
    accentColor: 'from-indigo-500/20 via-primary/10 to-slate-900',
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS', 'JavaScript'],
    images: {
      desktop: '/projects/admin.webp',
    },
       gallery: [
      {
        image: '/projects/admin.webp',
        titleEn: '01 • Main Admin Dashboard — Operational KPIs & Donation Analytics',
        titleAr: '01 • لوحة التحكم الرئيسية — مؤشرات الأداء وإحصائيات التبرعات والمستفيدين',
      },
      {
        image: '/projects/nonprofit-stories.webp',
        titleEn: '02 • Impact & Success Stories — Beneficiary Testimonials Management',
        titleAr: '02 • إدارة قصص النجاح والشهادات — توثيق الأثر المجتمعي وحالات المستفيدين',
      },
      {
        image: '/projects/nonprofit-roles.webp',
        titleEn: '03 • Role-Based Access Control (RBAC) — Staff Roles & Permissions',
        titleAr: '03 • إدارة الأدوار والصلاحيات — ضبط صلاحيات المشرفين وفريق العمل بدقة',
      },
    ],

    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/admin.webp',
        captionEn: 'Centralized Laravel MVC admin portal with RBAC permissions, donation tracking, document management, and operational analytics',
        captionAr: 'بوابة إدارية متكاملة ببنية Laravel MVC مع نظام صلاحيات RBAC، متابعة التبرعات، إدارة الوثائق، ولوحة تحليلات للبيانات',
      },
    ],
    en: {
      category: 'Full-Stack System • Admin Dashboard / ERP',
      title: 'Non-Profit Management System',
      shortDesc:
        'A centralized Full-Stack Laravel administrative platform built to manage donations, documents, categories, impact records, and role-based permissions.',
      metric: 'Centralized ERP • Granular RBAC & Analytics',
      problem:
        'The non-profit organization needed a unified digital system to replace fragmented workflows and organize critical operational data—including donations, official documents, categories, and impact records—under strict administrative access control.',
      solution:
        'Architected and built a full-stack Laravel MVC application backed by MySQL and Tailwind CSS. Delivered a centralized admin dashboard featuring donation tracking, document and category management, impact content modules, operational analytics views, and granular Role-Based Access Control (RBAC).',
      result: [
        'Unified Admin Dashboard for Donations, Documents & Impact Records',
        'Granular Role-Based Access Control (RBAC) for Staff Security',
        'Operational Data Analytics & Responsive Tailwind CSS Interface',
      ],
    },
    ar: {
      category: '• نظام متكامل • لوحة تحكم / ERP',
      title: 'نظام إدارة المؤسسات الخيرية (Non-Profit ERP)',
      shortDesc:
        'منصة إدارية متكاملة مطوّرة بـ Laravel لإدارة العمليات الداخلية للمؤسسات الخيرية، تشمل التبرعات، الوثائق، التصنيفات، سجلات الأثر، ونظام الصلاحيات.',
      metric: 'نظام مركزي متكامل • صلاحيات RBAC وتحليلات',
      problem:
        'كانت المؤسسة الخيرية بحاجة إلى نظام مركزي موحد لتنظيم عملياتها الإدارية وإدارة أنواع متعددة من البيانات—مثل سجلات التبرعات والوثائق الرسمية والتصنيفات وتقارير الأثر—مع ضبط صلاحيات الوصول لكل موظف.',
      solution:
        'تصميم وتطوير تطبيق ويب متكامل وفق معمارية Laravel MVC مع قاعدة بيانات MySQL وواجهة متجاوبة بـ Tailwind CSS. يضم النظام لوحة تحكم مركزية لمتابعة التبرعات، وإدارة الوثائق والتصنيفات والمحتوى، ولوحة تحليلات للبيانات، ونظام صلاحيات وأدوار دقيق (RBAC).',
      result: [
        'لوحة تحكم مركزية لإدارة التبرعات والوثائق وسجلات الأثر',
        'نظام صلاحيات وأدوار دقيق (RBAC) لحماية البيانات الإدارية',
        'تحليلات تشغيلية واضحة وواجهة متجاوبة بالكامل',
      ],
    },
  },

    {
    id: '5',
    mockupType: 'multi-device',
    accentColor: 'from-teal-500/20 via-primary/10 to-cyan-500/15',
    tech: ['Laravel 13', 'PHP 8.4', 'Tailwind CSS 4', 'Vite', 'RTL / LTR'],
    images: {
      desktop: '/projects/Dentil.webp',
      tablet: '/projects/dan-clinic-tablet.webp',
      mobile: '/projects/dan-clinic-mobile.webp',
    },
        gallery: [
      {
        image: '/projects/dan-clinic-ar.webp',
        titleEn: '01 • Dan Clinic Homepage (Arabic RTL) — Bilingual Healthcare Concept',
        titleAr: '01 • الصفحة الرئيسية (بالعربية RTL) — واجهة عيادة دان ونظام حجز المواعيد',
      },
      {
        image: '/projects/Dentil.webp',
        titleEn: '02 • Dan Clinic Homepage (English LTR) — Seamless Language Switch',
        titleAr: '02 • الصفحة الرئيسية (بالإنجليزية LTR) — تبديل سلس للغة وتجربة تصفح متكاملة',
      },
      {
        image: '/projects/dan-clinic-tablet.webp',
        titleEn: '03 • Tablet View — Adaptive Layout for Medium Screens',
        titleAr: '03 • عرض التابلت — تصميم متكيف ومريح للشاشات المتوسطة',
      },
      {
        image: '/projects/dan-clinic-mobile.webp',
        titleEn: '04 • Mobile View — Responsive Smartphone Experience',
        titleAr: '04 • عرض الهاتف — تجربة مستخدم متجاوبة بالكامل للهواتف الذكية',
      },
    ],

    caseStudySteps: [
      {
        type: 'solution',
        image: '/projects/Dentil.webp',
        captionEn: 'Independent bilingual website concept designed for Dan Clinic with full Arabic RTL support, service showcase, and direct appointment inquiry paths',
        captionAr: 'نموذج تصميم مقترح ثنائي اللغة لعيادة دان يدعم العربية (RTL) بالكامل، مع عرض منظم للخدمات ومسارات واضحة لحجز المواعيد',
      },
    ],
    en: {
      category: 'Independent Concept / Demo • Healthcare UI',
      title: 'Dan Clinic — Multilingual Dental Clinic Website Concept',
      shortDesc:
        'An independent bilingual website concept designed for a dental clinic, featuring Arabic RTL and English interfaces with clear service navigation and appointment paths.',
      metric: 'Independent Concept • Bilingual AR/EN & RTL Ready',
      problem:
        'Healthcare and dental clinics need an approachable, trustworthy online presence where patients can effortlessly browse treatments in Arabic or English and request appointments from any device without confusion.',
      solution:
        'Designed and developed an independent website concept (not an official clinic website) using Laravel 13, PHP 8.4, Tailwind CSS 4, and Vite. Built seamless Arabic (RTL) and English (LTR) experiences, structured dental services clearly, and created direct appointment inquiry flows adapted for desktop, tablet, and mobile.',
      result: [
        'Full Bilingual Experience (Arabic RTL & English LTR)',
        'Clear Dental Services Showcase & Direct Appointment Paths',
        'Fully Responsive Across Desktop, Tablet & Mobile Screens',
      ],
    },
    ar: {
      category: 'نموذج تصميم مقترح (Demo) • مواقع طبية',
      title: 'عيادة دان — نموذج موقع تعريفي ثنائي اللغة لعيادة أسنان',
      shortDesc:
        'نموذج تصميم مقترح مستقل (ليس موقعاً رسمياً للعيادة) مصمم بواجهتين عربية وإنجليزية لعرض خدمات طب الأسنان وتسهيل طلبات حجز المواعيد.',
      metric: 'نموذج مقترح مستقل • ثنائي اللغة (عربي / إنجليزي)',
      problem:
        'تحتاج العيادات الطبية وعيادات الأسنان إلى واجهة رقمية مريحة وموثوقة تتيح للمرضى استعراض الخدمات العلاجية والتجميلية بوضوح باللغتين العربية والإنجليزية وطلب حجز موعد بسهولة من الجوال أو الكمبيوتر.',
      solution:
        'تصميم وتطوير نموذج موقع مستقل (Independent Concept — ليس موقعاً رسمياً للعيادة) باستخدام Laravel 13 و PHP 8.4 و Tailwind CSS 4 و Vite، مع دعم متكامل للغتين العربية (RTL) والإنجليزية (LTR)، وتنظيم واضح للخدمات الطبية ومسارات تواصل مباشرة متوافقة مع جميع الشاشات.',
      result: [
        'تجربة استخدام ثنائية اللغة بالكامل (عربي RTL وإنجليزي LTR)',
        'تنظيم واضح لخدمات العيادة ومسارات مباشرة لحجز المواعيد',
        'تصميم متجاوب بالكامل مع الكمبيوتر والآيباد والهواتف الذكية',
      ],
    },
  },
  // {
//     id: '6',
//     mockupType: 'multi-device',
//     accentColor: 'from-primary/25 via-emerald-500/10 to-slate-900',
//     tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'i18n (AR/EN)', 'SEO'],
//     images: {
//       desktop: '/projects/Hero.webp',
//       tablet: '/projects/portfolio-tablet.webp',
//       mobile: '/projects/portfolio-mobile.webp',
//     },
//        gallery: [
//       {
//         image: '/projects/Hero.webp',
//         titleEn: '01 • Light Mode — Clean Hero Architecture & Bilingual Navigation',
//         titleAr: '01 • الوضع النهاري — تصميم نظيف لقسم الهيرو وتنقل ثنائي اللغة',
//       },
//       {
//         image: '/projects/Herolight.webp',
//         titleEn: '02 • Dark Mode — High-Contrast Interface & Brand Identity',
//         titleAr: '02 • الوضع الليلي — واجهة عالية التباين وهوية بصرية احترافية',
//       },
//     ],

//     caseStudySteps: [
//       {
//         type: 'solution',
//         image: '/projects/Hero.webp',
//         captionEn: 'Conversion-focused personal portfolio engineered with Next.js, TypeScript, bilingual AR/EN support, and interactive case studies',
//         captionAr: 'موقع شخصي مصمم لجذب العملاء مبني بـ Next.js و TypeScript مع دعم اللغتين العربية والإنجليزية ودراسات حالة تفاعلية',
//       },
//     ],
//    en: {
//   category: 'Personal Brand & Developer Portfolio',
//   title: 'Ghada Abdullah — Bilingual Developer Portfolio',

//   shortDesc:
//     'A bilingual personal portfolio built to present my development services, showcase client projects and case studies, and make it easier for potential clients to get in touch.',

//   metric:
//     'Arabic & English • Responsive Design • Dark & Light Modes',

//   problem:
//     'I needed a professional online presence that clearly communicates my services, demonstrates my development experience through real projects, and gives potential clients a straightforward way to explore my work and contact me.',

//   solution:
//     'Designed and developed a bilingual personal portfolio using React, TypeScript, and Tailwind CSS. The website features Arabic RTL and English LTR layouts, dedicated service sections, project showcases and case studies, dark and light themes, and multiple contact options.',

//   result: [
//     'Bilingual Experience with Arabic RTL and English LTR Support',
//     'Organized Service Presentation and Project Case Studies',
//     'Responsive Layout with Dark and Light Theme Support',
//     'Integrated Contact Options to Simplify Client Inquiries',
//   ],
// },

// ar: {
//   category: 'العلامة الشخصية ومعرض أعمال المطور',
//   title: 'غادة عبدالله — موقع شخصي ومعرض أعمال ثنائي اللغة',

//   shortDesc:
//     'موقع شخصي ثنائي اللغة يهدف إلى عرض خدماتي في تطوير الويب، واستعراض مشاريع العملاء ودراسات الحالة، وتسهيل تواصل العملاء المحتملين معي.',

//   metric:
//     'عربي وإنجليزي • تصميم متجاوب • الوضع الداكن والفاتح',

//   problem:
//     'كنت بحاجة إلى حضور رقمي احترافي يوضح الخدمات التي أقدمها، ويعرض خبرتي في تطوير الويب من خلال مشاريع فعلية، ويوفر للعملاء المحتملين طريقة سهلة لاستكشاف أعمالي والتواصل معي.',

//   solution:
//     'قمت بتصميم وتطوير موقع شخصي ثنائي اللغة باستخدام React وTypeScript وTailwind CSS، مع دعم العربية باتجاه RTL والإنجليزية باتجاه LTR. يتضمن الموقع أقساماً لعرض الخدمات والمشاريع ودراسات الحالة، ودعماً للوضع الداكن والفاتح، بالإضافة إلى خيارات متعددة للتواصل.',

//   result: [
//     'تجربة ثنائية اللغة تدعم العربية RTL والإنجليزية LTR',
//     'تنظيم الخدمات وعرض المشاريع ودراسات الحالة',
//     'تصميم متجاوب يدعم الوضع الداكن والفاتح',
//     'دمج خيارات التواصل لتسهيل استفسارات العملاء المحتملين',
//   ],
// },
//   },

]

