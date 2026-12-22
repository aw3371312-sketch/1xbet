export type ProjectCategory = 'تصميم واجهات' | 'تطوير ويب' | 'هوية بصرية';

export type AccentKey = 'cobalt' | 'emerald' | 'charcoal' | 'crimson';

export interface AccentPreset {
  key: AccentKey;
  label: string;
  hex: string;
  hover: string;
  soft: string;
}

export const ACCENT_PRESETS: Record<AccentKey, AccentPreset> = {
  cobalt: {
    key: 'cobalt',
    label: 'أزرق كوبالت',
    hex: '#1D4ED8',
    hover: '#1E40AF',
    soft: 'rgba(29, 78, 216, 0.08)',
  },
  emerald: {
    key: 'emerald',
    label: 'أخضر داكن',
    hex: '#15803D',
    hover: '#166534',
    soft: 'rgba(21, 128, 61, 0.08)',
  },
  charcoal: {
    key: 'charcoal',
    label: 'أسود معماري',
    hex: '#18181B',
    hover: '#27272A',
    soft: 'rgba(24, 24, 27, 0.08)',
  },
  crimson: {
    key: 'crimson',
    label: 'قرمزي هادئ',
    hex: '#BE123C',
    hover: '#9F1239',
    soft: 'rgba(190, 18, 60, 0.08)',
  },
};

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  summary: string;
  details: string;
  outcome: string;
  image?: string;
  link?: string;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  note: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
}

export interface ProfileData {
  name: string;
  kicker: string;
  headline: string;
  subheadline: string;
  portraitUrl: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  accent: AccentKey;
  aboutLead: string;
  aboutBody: string;
  stats: StatItem[];
  projects: ProjectItem[];
  services: ServiceItem[];
  experience: ExperienceItem[];
  socials: SocialLink[];
}

export const CATEGORIES: Array<'الكل' | ProjectCategory> = [
  'الكل',
  'تصميم واجهات',
  'تطوير ويب',
  'هوية بصرية',
];

export const DEFAULT_PROFILE: ProfileData = {
  name: 'أحمد منصور',
  kicker: 'مصمم منتجات رقمية ومطور واجهات · القاهرة',
  headline: 'أصمم وأبني تجارب رقمية واضحة تدوم.',
  subheadline:
    'أساعد الشركات ورواد الأعمال على تحويل الأفكار المعقدة إلى مواقع ومنتجات رقمية سريعة، هادئة التفاصيل، وسهلة الاستخدام.',
  portraitUrl: '/src/assets/images/hero_creative_portrait_1797934081289.jpg',
  location: 'القاهرة، مصر — أعمل مع عملاء عن بُعد',
  availability: 'متاح لاستقبال مشاريع جديدة في الربع القادم',
  email: 'hello@ahmedmansour.me',
  phone: '+20 100 000 0000',
  accent: 'cobalt',
  aboutLead:
    'أعمل في تقاطع التصميم المعماري للواجهات وهندسة الويب الحديثة منذ أكثر من ست سنوات.',
  aboutBody:
    'أؤمن أن التصميم الجيد لا يصرخ ليُلفت الانتباه، بل يزيل التشويش ليصل الزائر إلى هدفه بسهولة. أهتم بالإيقاع الطباعي العربي، الأداء الفائق على جميع الشاشات، وبناء أنظمة تصميم متماسكة يسهل تطويرها مع نمو المشروع.',
  stats: [
    { value: '+6', label: 'سنوات خبرة عملية' },
    { value: '38', label: 'مشروعاً مُسلماً بنجاح' },
    { value: '24', label: 'عميلاً وشريكاً تقنياً' },
    { value: '99%', label: 'التزام بمواعيد التسليم' },
  ],
  projects: [
    {
      id: 'proj-fintech',
      title: 'منصة مدار لإدارة الحسابات',
      category: 'تصميم واجهات',
      year: '2026',
      client: 'شركة مدار للتقنية المالية',
      role: 'تصميم المنتج ونظام التصميم',
      summary:
        'إعادة تصميم كاملة للوحة التحكم المالية للشركات الصغيرة مع تبسيط تقارير التدفق النقدي والموافقات.',
      details:
        'انطلق المشروع من مقابلات ميدانية مع 18 مديراً مالياً لتحديد نقاط الاحتكاك في النظام السابق. قمنا بإعادة هيكلة القوائم، وبناء مكتبة مكونات متوافقة مع اللغة العربية والإنجليزية، وتقليل الخطوات اللازمة لإصدار الفواتير ومراجعة المصروفات.',
      outcome: 'انخفض زمن إتمام المعاملة اليومية بنسبة 42% خلال ثلاثة أشهر من الإطلاق.',
      image: '/src/assets/images/work_fintech_platform_1797934082153.jpg',
      link: 'https://example.com/madar',
      featured: true,
    },
    {
      id: 'proj-arch',
      title: 'الموقع الرقمي لدار عُمران للعمارة',
      category: 'تطوير ويب',
      year: '2025',
      client: 'دار عُمران للاستشارات',
      role: 'تطوير الواجهة الأمامية وتجربة التصفح',
      summary:
        'معرض معماري رقمي هادئ يبرز الصور الفوتوغرافية وتفاصيل المشاريع بأداء تحميل سريع وتنقل سلس.',
      details:
        'تم بناء الموقع مع التركيز على المساحات البيضاء والخطوط العربية المقروءة، مع نظام تصفية ذكي حسب نوع المشروع والسنة ومعرض صور عالي الدقة متجاوب بالكامل مع شاشات الهواتف.',
      outcome: 'ارتفاع متوسط مدة بقاء الزوار في صفحات المشاريع إلى 3.8 دقيقة.',
      image: '/src/assets/images/work_architecture_site_1797934082716.jpg',
      link: 'https://example.com/omran',
    },
    {
      id: 'proj-identity',
      title: 'هوية بصرية ومطبوعات استوديو خط',
      category: 'هوية بصرية',
      year: '2025',
      client: 'استوديو خط للنشر والتصميم',
      role: 'التوجه الفني وتصميم الهوية',
      summary:
        'نظام هوية بصرية متكامل يجمع بين الخط الهندسي النظيف والملمس الورقي الطبيعي في المطبوعات الرسمية.',
      details:
        'شمل المشروع تصميم الشعار، لوحة الألوان، القواعد الطباعية، بطاقات العمل ذات الحفر الغائر، ودليل استخدام شامل لضمان اتساق الهوية عبر الوسائط المطبوعة والرقمية.',
      outcome: 'تطبيق موحد للهوية عبر 14 مطبوعة ومنصة رقمية خلال شهرين.',
      image: '/src/assets/images/work_brand_identity_1797934081569.jpg',
      link: 'https://example.com/khatt',
    },
    {
      id: 'proj-mobile',
      title: 'تطبيق رفيق لمتابعة العادات اليومية',
      category: 'تصميم واجهات',
      year: '2024',
      client: 'مبادرة رفيق المستقلة',
      role: 'تصميم تجربة المستخدم والنموذج التفاعلي',
      summary:
        'تطبيق هاتف بسيط يركز على الاستمرارية الهادئة وتتبع الأهداف الأسبوعية دون إشعارات مزعجة.',
      details:
        'صُمم التطبيق ليعمل بيد واحدة مع أزرار واضحة وتدرج بصري مريح للعين. اعتمدنا عرضاً زمنياً مبسطاً يساعد المستخدم على رؤية تقدمه الشهري بلمحة واحدة.',
      outcome: 'تقييم 4.8 من 5 على متجر التطبيقات خلال أول ستة أشهر.',
      image: '/src/assets/images/work_mobile_app_1797934082863.jpg',
      link: 'https://example.com/rafiq',
    },
  ],
  services: [
    {
      id: 'srv-1',
      index: '01.',
      title: 'تصميم مواقع شخصية وتجارية',
      description:
        'بناء واجهات عصرية تعكس هويتك وتقدم رسالتك بوضوح عبر الحاسوب والهاتف دون ازدحام بصري.',
      deliverables: 'دراسة هيكلية · تصميم UI · متجاوب بالكامل',
    },
    {
      id: 'srv-2',
      index: '02.',
      title: 'تطوير واجهات أمامية متقدمة',
      description:
        'تحويل التصاميم إلى كود نظيف وسريع باستخدام أحدث تقنيات الويب مع مراعاة إمكانية الوصول ومحركات البحث.',
      deliverables: 'React & TypeScript · أداء عالٍ · دعم RTL أصلي',
    },
    {
      id: 'srv-3',
      index: '03.',
      title: 'أنظمة التصميم وتجربة المستخدم',
      description:
        'إعداد مكتبات مكونات موحدة ومخططات تدفق عملية تسهل على فريقك التوسع وإطلاق ميزات جديدة بثقة.',
      deliverables: 'أبحاث مستخدمين · نماذج تفاعلية · دليل مكونات',
    },
    {
      id: 'srv-4',
      index: '04.',
      title: 'التوجه الفني والهوية الرقمية',
      description:
        'صياغة اللغة البصرية المناسبة لعلامتك من الخطوط والألوان إلى أسلوب التصوير والنبرة التحريرية.',
      deliverables: 'نظام ألوان وخطوط · قوالب عرض · إرشادات رقمية',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      period: '2024 — الآن',
      role: 'مصمم ومطور مستقل',
      company: 'عمل حر مع شركات ناشئة واستوديوهات',
      note: 'قيادة مشاريع تصميم وتطوير المواقع والمنتجات الرقمية من الفكرة وحتى الإطلاق.',
    },
    {
      id: 'exp-2',
      period: '2022 — 2024',
      role: 'مصمم منتجات أول',
      company: 'شركة سَند للحلول الرقمية',
      note: 'الإشراف على نظام التصميم الموحد لتطبيقات الويب والهاتف لفرق مكونة من 12 مطوراً.',
    },
    {
      id: 'exp-3',
      period: '2020 — 2022',
      role: 'مطور واجهات أمامية',
      company: 'استوديو نُظم الإبداعي',
      note: 'تنفيذ أكثر من 18 موقعاً تعريفياً وتجارياً باللغتين العربية والإنجليزية.',
    },
  ],
  socials: [
    { id: 'soc-1', platform: 'LinkedIn', handle: '@ahmedmansour', url: 'https://linkedin.com' },
    { id: 'soc-2', platform: 'X (Twitter)', handle: '@ahmedmansour', url: 'https://x.com' },
    { id: 'soc-3', platform: 'GitHub', handle: '@ahmedmansour', url: 'https://github.com' },
    { id: 'soc-4', platform: 'Behance', handle: 'ahmedmansour', url: 'https://behance.net' },
  ],
};
