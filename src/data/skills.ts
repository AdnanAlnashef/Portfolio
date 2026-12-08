import type { Language } from './profile';

export type SkillGroupId = 'backend' | 'database' | 'design' | 'web' | 'testing' | 'deploy';

interface SkillGroup {
  id: SkillGroupId;
  title: Record<Language, string>;
  practice: Record<Language, string>;
  technologies: string[];
}

export const skillsHeading = {
  ar: 'المهارات التقنية',
  en: 'Technical Skills',
} as const;

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: { ar: 'خدمات الباك إند', en: 'Backend Services' },
    practice: {
      ar: 'أستخدم حقن التبعيات في خدمات .NET وأعالج الاستثناءات مركزيًا.',
      en: 'I use dependency injection in .NET services and handle exceptions centrally.',
    },
    technologies: ['C#', 'ASP.NET Core', 'Web API', 'MVC', 'SignalR', 'ASP.NET Core Identity', 'JWT', 'Middleware', 'async/await'],
  },
  {
    id: 'database',
    title: { ar: 'قواعد البيانات', en: 'Databases' },
    practice: {
      ar: 'أصمّم الجداول والعلاقات وأكتب الاستعلامات والإجراءات المخزّنة.',
      en: 'I model relationships and write queries and stored procedures.',
    },
    technologies: ['SQL Server', 'Oracle Database', 'MySQL', 'ERD', 'Entity Framework Core', 'LINQ', 'ADO.NET'],
  },
  {
    id: 'design',
    title: { ar: 'تصميم الأنظمة', en: 'Systems Design' },
    practice: {
      ar: 'أحوّل المتطلّبات إلى حالات استخدام وأحدّد مسؤولية كل وحدة برمجية.',
      en: 'I turn requirements into use cases and define what each module owns.',
    },
    technologies: ['Clean Architecture', 'Modular Monolith', 'Vertical Slice Architecture', 'CQRS', 'SOLID', 'Clean Code'],
  },
  {
    id: 'web',
    title: { ar: 'واجهات الويب', en: 'Web Interfaces' },
    practice: {
      ar: 'أربط النماذج ببيانات التطبيق وأساعد المستخدم على تصحيح أخطاء الإدخال.',
      en: 'I connect forms to application data and help users correct input errors.',
    },
    technologies: ['Razor Pages', 'Blazor', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'View Models'],
  },
  {
    id: 'testing',
    title: { ar: 'الاختبار وإدارة الشيفرة', en: 'Testing & Version Control' },
    practice: {
      ar: 'أختبر قواعد العمل واستجابات الواجهات، وأتتبّع تغييرات الشيفرة.',
      en: 'I test business rules and API responses and track changes in Git.',
    },
    technologies: ['xUnit', 'Postman', 'Scalar', 'OpenAPI / Swagger', 'Git', 'GitHub'],
  },
  {
    id: 'deploy',
    title: { ar: 'النشر والتشغيل', en: 'Deployment & Hosting' },
    practice: {
      ar: 'أُهيّئ خوادم التطبيقات واتصالات قواعد البيانات وشهادات التشفير.',
      en: 'I configure application servers, database connections and TLS certificates.',
    },
    technologies: ['Windows Server', 'IIS', 'Docker', 'TLS / HTTPS', 'Visual Studio'],
  },
];
