import { contactLinks } from './contact';
import { employment, introduction, profile, workflow, type Language } from './profile';
import { featuredProjects } from './projects';
import { pagePath } from './site';

export const aboutCopy = {
  ar: {
    title: 'عن عدنان الناشف | الخبرة والمشاريع والدراسة',
    description: 'أين يعمل عدنان الناشف؟ ما الذي طوّره باستخدام .NET؟ تعرّف على مشاريعه ودراسته وشهاداته ومشاركته في تيكاثون، مع روابط الكود والوثائق وطرق التواصل.',
    heading: 'عن عدنان الناشف', index: 'في هذه الصفحة', records: 'سجل الشهادات',
    open: 'فتح الوثيقة', projects: 'المشاريع', source: 'الملفات البرمجية', examples: 'مثال توضيحي',
    explore: 'جرّب المثال', related: 'مشاريع أخرى', label: 'مشروع برمجي',
  },
  en: {
    title: 'About Adnan Alnashef | Experience, projects and education',
    description: 'Where does Adnan Alnashef work and what has he built with .NET? Explore his experience, software projects, studies, certificates and contact details.',
    heading: 'About Adnan Alnashef', index: 'On this page', records: 'Certificate record',
    open: 'Open document', projects: 'Projects', source: 'Source files', examples: 'Worked example',
    explore: 'Try the example', related: 'Other projects', label: 'Software project',
  },
} as const;

// Answers are also rendered verbatim in the FAQ markup and the plain-text profile.
export function getAnswers(language: Language) {
  const ar = language === 'ar';
  const name = profile.name[language];
  const job = employment[language];
  const email = contactLinks.find(link => link.id === 'email')!.display;
  const section = (id: string, label: string) => ({ href: pagePath(language) + '#' + id, label });
  const sequence = workflow.map(step => step[language].toLowerCase());
  return [
    {
      id: 'overview',
      topic: ar ? 'التخصّص' : 'Specialty',
      question: ar ? 'من هو عدنان الناشف؟' : 'Who is Adnan Alnashef?',
      answer: introduction[language].description,
      links: [section('skills', ar ? 'المهارات التقنية' : 'Technical skills')],
    },
    {
      id: 'employment',
      topic: ar ? 'العمل' : 'Employment',
      question: ar ? 'أين يعمل عدنان الناشف ومنذ متى؟' : 'Where does Adnan Alnashef work?',
      answer: ar ? `يعمل ${name} في ${job.organization} منذ ${job.since}.`
        : `${name} has worked at the ${job.organization} since ${job.since}.`,
      links: [section('experience', job.section), { href: employment.website, label: ar ? 'موقع الوزارة' : 'Ministry website' }],
    },
    {
      id: 'software',
      topic: ar ? 'المشاريع' : 'Projects',
      question: ar ? 'ما أبرز المشاريع التي طوّرها؟' : 'What software has he built?',
      answer: ar ? 'طوّر عدنان منصّة Ride Above Clouds لرحلات الدراجات، ونظامًا لإدارة المستشفى وإعداد تقارير العلاج، وتطبيقًا مكتبيًا يربط فواتير البيع بمخزون المستودع.'
        : 'Adnan built Ride Above Clouds for cycling trips, a hospital management system for treatment records and reporting, and a desktop warehouse application that updates stock as goods are sold.',
      links: featuredProjects.map(project => ({ href: pagePath(language, project.id), label: project.name[language] })),
    },
    {
      id: 'stack',
      topic: ar ? 'التقنيات' : 'Technologies',
      question: ar ? 'ما التقنيات التي يستخدمها في تطوير الباك إند؟' : 'Which technologies does he use for backend development?',
      answer: ar ? 'يستخدم عدنان C# وASP.NET Core لتطوير واجهات Web API، وSignalR للإشعارات الفورية. يتعامل مع SQL Server وOracle Database وMySQL، ويستخدم Entity Framework Core وLINQ وADO.NET للوصول إلى البيانات.'
        : 'Adnan develops web APIs with C# and ASP.NET Core and uses SignalR for real-time notifications. He works with SQL Server, Oracle Database and MySQL, and uses Entity Framework Core, LINQ and ADO.NET for data access.',
      links: [section('skill-backend', ar ? 'خدمات الباك إند' : 'Backend services'), section('skill-database', ar ? 'قواعد البيانات' : 'Databases')],
    },
    {
      id: 'approach',
      topic: ar ? 'طريقة العمل' : 'Approach',
      question: ar ? 'كيف ينتقل من المتطلّبات إلى نظام يعمل؟' : 'How does he take a system from requirements to deployment?',
      answer: ar ? `يمرّ عمل عدنان بمراحل ${sequence.join('، ')}. يحوّل المتطلّبات إلى حالات استخدام، ويحدّد مسؤولية كل وحدة، ثم يختبر قواعد العمل واستجابات الواجهات قبل النشر.`
        : `Adnan’s workflow covers ${sequence.slice(0, -1).join(', ')} and ${sequence.at(-1)}. He turns requirements into use cases, defines what each module owns and tests business rules and API responses before deployment.`,
      links: [section('skill-design', ar ? 'تصميم الأنظمة' : 'Systems design'), section('skill-testing', ar ? 'الاختبار' : 'Testing'), section('skill-deploy', ar ? 'النشر' : 'Deployment')],
    },
    {
      id: 'diploma',
      topic: ar ? 'التخرّج' : 'Diploma',
      question: ar ? 'ما المؤهل الذي حصل عليه من جامعة دمشق؟' : 'Which qualification did he earn at Damascus University?',
      answer: ar ? 'تخرّج عدنان في المعهد التقاني للحاسوب بجامعة دمشق وحصل على الدبلوم التقاني في هندسة الكمبيوتر، اختصاص هندسة البرمجيات.'
        : 'Adnan graduated from the Computer Technical Institute at Damascus University with a Technical Diploma in Computer Engineering, specializing in Software Engineering.',
      links: [{ href: '#credential-damascus-diploma', label: ar ? 'مصدقة التخرّج' : 'Graduation certificate' }],
    },
    {
      id: 'studies',
      topic: ar ? 'الدراسة الحالية' : 'Current studies',
      question: ar ? 'ماذا يدرس حاليًا؟' : 'What is he currently studying?',
      answer: ar ? 'يدرس عدنان تقنيات الحاسوب في الكلية التطبيقية بجامعة دمشق، وتقانة المعلومات (BAIT) في الجامعة الافتراضية السورية ضمن اختصاص نظم المعلومات وشبكات المعطيات (ISDN).'
        : 'Adnan is studying Computer Technologies at the Faculty of Applied Sciences at Damascus University and Information Technology (BAIT) at the Syrian Virtual University, with a focus on Information Systems and Data Networks (ISDN).',
      links: [section('education', ar ? 'التعليم' : 'Education')],
    },
    {
      id: 'courses',
      topic: ar ? 'الشهادات' : 'Certificates',
      question: ar ? 'ما الدورات التي أتمّها عدنان؟' : 'Which courses has Adnan completed?',
      answer: ar ? 'أتمّ عدنان عبر Coursera دورات من Packt في المعمارية الأحادية المعيارية، وASP.NET Core MVC، ومبادئ SOLID والمعمارية النظيفة. وأتمّ دورتين من جامعة ميشيغان في أساسيات Python وبنى البيانات.'
        : 'Adnan completed Packt courses on modular monoliths, ASP.NET Core MVC, SOLID principles and Clean Architecture through Coursera. He also completed two University of Michigan courses on Python fundamentals and data structures.',
      links: [{ href: '#credentials', label: aboutCopy[language].records }, section('certificates', ar ? 'معرض الشهادات' : 'Certificate gallery')],
    },
    {
      id: 'events',
      topic: ar ? 'الفعاليات' : 'Events',
      question: ar ? 'ما دور عدنان في تيكاثون ٢٠٢٦؟' : 'What did Adnan do at Techathon 2026?',
      answer: ar ? 'عمل عدنان مع فريقه على مشروع CERA في هاكاثون نظّمته TechTown في كفرسوسة بدمشق في تشرين الأول ٢٠٢٦، وحصل على شهادة مشاركة. كما زار معرضَي TEXPO وسيريا هايتك في مدينة المعارض بدمشق.'
        : 'Adnan worked with his team on CERA at TechTown’s October 2026 hackathon in Kafr Sousa, Damascus, and received a certificate of participation. He also visited TEXPO and Syria HiTech at the Damascus Fairgrounds.',
      links: [section('techathon-2026', 'Techathon 2026'), { href: '#credential-techathon-cera', label: ar ? 'شهادة المشاركة' : 'Participation certificate' }, section('texpo', 'TEXPO'), section('hitech', 'Syria HiTech')],
    },
    {
      id: 'reach',
      topic: ar ? 'التواصل' : 'Contact',
      question: ar ? 'كيف يمكن التواصل مع عدنان الناشف؟' : 'How can I contact Adnan Alnashef?',
      answer: ar ? `يمكن مراسلة عدنان عبر البريد الإلكتروني ${email} أو عبر LinkedIn وتيليغرام. تتوفر مستودعاته العامة على GitHub.`
        : `Email Adnan at ${email} or reach him on LinkedIn or Telegram. His public code repositories are on GitHub.`,
      links: contactLinks.map(link => ({ href: link.href, label: link.label[language] })),
    },
  ];
}
