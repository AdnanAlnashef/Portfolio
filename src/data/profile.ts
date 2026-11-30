export const profile = {
  name: { ar: 'عدنان الناشف', en: 'Adnan Alnashef' },
  architecture: ['Clean Architecture', 'Modular Monolith', 'Vertical Slice Architecture'],
  technologies: ['ASP.NET MVC', 'Web API', 'SQL Server', 'Oracle'],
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
    description: 'عدنان الناشف (Adnan Alnashef) مطوّر باك إند في دمشق، سوريا. يصمّم أنظمة .NET ويطوّر واجهات API. اطّلع على مشاريعه وخبرته المهنية وطرق التواصل معه.',
    role: 'مطوّر باك إند متخصص في .NET',
    statement: 'خلف الواجهة، أُهندس أنظمة .NET مُحكَمة البنية.',
    location: 'دمشق، سوريا',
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
    description: 'Adnan Alnashef (عدنان الناشف) is a .NET backend developer based in Damascus, Syria. Explore his projects, experience in system design and API development, and contact details.',
    role: '.NET Backend Developer',
    statement: 'Behind the interface, I build well-architected .NET systems.',
    location: 'Damascus, Syria',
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
