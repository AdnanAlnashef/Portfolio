export const profile = {
  name: { ar: 'عدنان الناشف', en: 'Adnan Alnashef' },
  city: { ar: 'دمشق', en: 'Damascus' },
  country: { ar: 'سوريا', en: 'Syria' },
} as const;

export const employment = {
  start: '2026-08',
  website: 'https://www.mopwh.gov.sy/ar',
  ar: {
    section: 'الخبرة المهنية',
    lead: 'أعمل في',
    organization: 'وزارة الأشغال العامة والإسكان',
    since: 'أغسطس ٢٠٢٦',
    present: 'حتى الآن',
    photoAlt: 'واجهة الوزارة في ساحة المحافظة بدمشق، وعلى يمينها لافتة خضراء تحمل اسم وزارة الأشغال العامة والإسكان.',
  },
  en: {
    section: 'Professional experience',
    lead: 'I work at the',
    organization: 'Ministry of Public Works and Housing',
    since: 'August 2026',
    present: 'Present',
    photoAlt: 'The ministry in Al-Muhafaza Square, Damascus, with its green Ministry of Public Works and Housing sign on the right.',
  },
} as const;

export const workflow = [
  { key: 'analysis', ar: 'التحليل', en: 'Analysis' },
  { key: 'design', ar: 'التصميم', en: 'Design' },
  { key: 'implementation', ar: 'التنفيذ', en: 'Implementation' },
  { key: 'testing', ar: 'الاختبار', en: 'Testing' },
  { key: 'deployment', ar: 'النشر', en: 'Deployment' },
] as const;

export const introduction = {
  ar: {
    title: 'عدنان الناشف | مطوّر باك إند متخصص في .NET',
    description: 'عدنان الناشف (Adnan Alnashef) مطوّر باك إند في دمشق، سوريا. يبني خدمات وواجهات API باستخدام C# وASP.NET Core، ويصمّم قواعد البيانات ويختبر قواعد العمل.',
    role: 'مطوّر باك إند متخصص في .NET',
    statement: 'مطوّر باك إند أبني خدمات .NET وأصمّم واجهات API وقواعد البيانات.',
    location: [profile.city.ar, profile.country.ar].join('، '),
    about: 'نبذة عنّي',
    answers: 'أسئلة وأجوبة',
    plainText: 'نسخة نصيّة',
    projects: 'شاهد ما بنيتُ',
    workflow: 'مسار العمل',
    home: 'الصفحة الرئيسية',
    controls: 'خيارات العرض',
    switchLanguage: 'View in English',
    dark: 'الوضع الداكن',
    useDark: 'تفعيل الوضع الداكن',
    useLight: 'تفعيل الوضع الفاتح',
  },
  en: {
    title: 'Adnan Alnashef | .NET Backend Developer',
    description: 'Adnan Alnashef (عدنان الناشف) is a .NET backend developer in Damascus, Syria. He builds APIs with C# and ASP.NET Core, designs databases and tests business rules.',
    role: '.NET Backend Developer',
    statement: 'I’m a .NET backend developer. I design APIs and the databases behind them.',
    location: [profile.city.en, profile.country.en].join(', '),
    about: 'About me',
    answers: 'Questions & answers',
    plainText: 'Text version',
    projects: 'See what I’ve built',
    workflow: 'Workflow',
    home: 'Home',
    controls: 'Display options',
    switchLanguage: 'عرض بالعربية',
    dark: 'Dark mode',
    useDark: 'Use dark mode',
    useLight: 'Use light mode',
  },
} as const;

export type Language = keyof typeof introduction;
