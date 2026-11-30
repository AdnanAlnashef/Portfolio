import type { Language } from './profile';

interface SkillCopy {
  tab: string;
  title: string;
  description: string;
  details: [label: string, value: string][];
  caption: string;
  illustration: string;
}

interface SkillGroup extends Record<Language, SkillCopy> {
  id: string;
  technologies: string[];
  diagramPort: [x: number, y: number];
}

export const initialSkill = 'backend';

export const skillsHeading = {
  ar: { title: 'ما وراء المشاريع', navigation: 'مجموعات المهارات' },
  en: { title: 'Behind the Projects', navigation: 'Skill groups' },
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'design',
    technologies: ['Clean Architecture', 'Modular Monolith', 'Vertical Slice Architecture'],
    diagramPort: [180, 134],
    ar: {
      tab: 'التحليل والتصميم',
      title: 'تحليل الأنظمة وتصميمها',
      description: 'أحوّل المتطلّبات إلى حالات استخدام، وأرسم كيف تتفاعل مكوّنات النظام، ثم أختار معمارية تناسب نطاق المشروع.',
      details: [
        ['تحليل المشروع', 'تحليل المتطلبات، وتحديد النطاق، وتوثيق حالات الاستخدام'],
        ['نمذجة النظام', 'مخططات سير العمل، والتتابع، والأصناف، والكيانات والعلاقات (ERD)'],
        ['القراءة والكتابة', 'فصل نماذج القراءة عن نماذج الكتابة باستخدام CQRS'],
        ['جودة الشيفرة', 'كتابة شيفرة واضحة (Clean Code)، وتطبيق مبادئ SOLID، وإعادة هيكلة الشيفرة'],
      ],
      caption: 'حدود الوحدات البرمجية',
      illustration: 'ثلاث وحدات تنفصل على مخطّط واحد لتظهر حدودها ونقاط اتصالها.',
    },
    en: {
      tab: 'Design',
      title: 'Systems Analysis & Design',
      description: 'I turn requirements into use cases, map how the system’s components interact, and choose an architecture that fits the project’s scope.',
      details: [
        ['Project analysis', 'Requirements analysis, project scoping, and use case documentation'],
        ['System modeling', 'Flowcharts, sequence diagrams, class diagrams, and entity–relationship diagrams'],
        ['Reads and writes', 'Separate read and write models with CQRS'],
        ['Code quality', 'Clean Code, SOLID principles, and refactoring'],
      ],
      caption: 'Module boundaries',
      illustration: 'Three modules separate on a shared plan, exposing their boundaries and connections.',
    },
  },
  {
    id: 'backend',
    technologies: ['C#', 'ASP.NET Core Web API', 'ASP.NET Core MVC'],
    diagramPort: [178, 117],
    ar: {
      tab: 'الباك إند',
      title: 'تطوير الباك إند بـ .NET',
      description: 'أبني خدمات بـ .NET تُطبّق قواعد العمل، وتضبط مَن يستطيع تنفيذ كل عملية، وتُرسل التحديثات فور حدوثها.',
      details: [
        ['التواصل والتوثيق', 'تحديثات فورية بـ SignalR وتوثيق الواجهات بـ OpenAPI / Swagger'],
        ['معالجة الطلبات', 'البرمجة غير المتزامنة بـ async/await، وحقن التبعيات، وMiddleware، ومعالجة الاستثناءات مركزيًا'],
        ['الوصول إلى البيانات', 'Entity Framework Core وLINQ وADO.NET'],
        ['الهوية والصلاحيات', 'إدارة الحسابات بـ ASP.NET Core Identity، والمصادقة بـ JWT، وتحديد الصلاحيات حسب الدور'],
      ],
      caption: 'مسار طلب في ASP.NET Core',
      illustration: 'طلب يمرّ عبر خدمة .NET على مسار ينتهي باستجابة.',
    },
    en: {
      tab: 'Backend',
      title: '.NET Backend Development',
      description: 'I build .NET services that enforce business rules, control who can perform each action, and deliver real-time updates.',
      details: [
        ['Communication & documentation', 'Real-time updates with SignalR and API documentation with OpenAPI / Swagger'],
        ['Request handling', 'async/await, dependency injection, middleware, and centralized exception handling'],
        ['Data access', 'Entity Framework Core, LINQ, and ADO.NET'],
        ['Identity & access', 'Account management with ASP.NET Core Identity, JWT authentication, and role-based authorization'],
      ],
      caption: 'ASP.NET Core request flow',
      illustration: 'A request passes through a .NET service and leaves as a response.',
    },
  },
  {
    id: 'database',
    technologies: ['SQL Server', 'Oracle Database', 'MySQL'],
    diagramPort: [270, 116],
    ar: {
      tab: 'قواعد البيانات',
      title: 'قواعد البيانات العلائقية',
      description: 'أصمّم جداول التطبيق والعلاقات بينها، وأكتب الاستعلامات والإجراءات المخزّنة التي يعتمد عليها.',
      details: [
        ['التصميم', 'الجداول والعلاقات والفهارس'],
        ['الاستعلامات', 'استعلامات SQL، وربط الجداول (JOINs)، وعمليات تعديل البيانات (DML)'],
        ['برمجة قاعدة البيانات', 'الإجراءات المخزّنة والدوال والمُشغِّلات'],
        ['الإدارة', 'إدارة المستخدمين واستيراد البيانات وتصديرها'],
      ],
      caption: 'اشتراكات Ride Above Clouds',
      illustration: 'مثال من فكرة Ride Above Clouds. يرتبط المفتاح المرجعي TripId في جدول الاشتراكات بالمفتاح الأساسي Id في جدول الرحلات.',
    },
    en: {
      tab: 'Databases',
      title: 'Relational Databases',
      description: 'I design relational schemas and write the queries and stored procedures my applications rely on.',
      details: [
        ['Design', 'Tables, relationships, and indexes'],
        ['SQL', 'Queries, joins, and data manipulation (DML)'],
        ['Database programming', 'Stored procedures, functions, and triggers'],
        ['Administration', 'User management, data import and export'],
      ],
      caption: 'Ride Above Clouds subscriptions',
      illustration: 'A Ride Above Clouds example. The TripId foreign key in Subscriptions refers to the Id primary key in Trips.',
    },
  },
  {
    id: 'web',
    technologies: ['Razor Pages', 'Blazor', 'Bootstrap'],
    diagramPort: [202, 119],
    ar: {
      tab: 'واجهات الويب',
      title: 'واجهات تطبيقات الويب',
      description: 'أبني لتطبيقات .NET صفحات تعرض بيانات الـAPI، ونماذج تساعد المستخدم على تصحيح أخطاء الإدخال.',
      details: [
        ['الصفحات والمكوّنات', 'صفحات Razor Pages، ومكوّنات Blazor التفاعلية، وقوالب الصفحات المشتركة (Layouts)'],
        ['التنسيق والتفاعل', 'بناء الصفحات بـ HTML، وتنسيقها بـ CSS وBootstrap، وإضافة التفاعل بـ JavaScript'],
        ['البيانات والنماذج', 'تجهيز بيانات الشاشة باستخدام View Models، وجلب بيانات الـAPI وعرضها، وبناء نماذج تُظهر رسائل التحقّق'],
      ],
      caption: 'بيانات API داخل نموذج',
      illustration: 'تصل بيانات من API إلى نافذة متصفّح وتملأ حقلًا في النموذج.',
    },
    en: {
      tab: 'Web UI',
      title: 'Web Application Interfaces',
      description: 'I build web pages that display API data and forms that help users correct input errors in .NET applications.',
      details: [
        ['Pages & components', 'Razor Pages, interactive Blazor components, and shared layouts'],
        ['Layout & interaction', 'HTML for structure, CSS and Bootstrap for styling and layout, and JavaScript for interaction'],
        ['Data & forms', 'Preparing data with view models, fetching and displaying API data, and building forms with validation messages'],
      ],
      caption: 'API data in a form',
      illustration: 'Data travels from an API into a field in a browser form.',
    },
  },
  {
    id: 'testing',
    technologies: ['Postman', 'Scalar', 'xUnit', 'Git', 'GitHub'],
    diagramPort: [225, 88],
    ar: {
      tab: 'الاختبار',
      title: 'الاختبار وإدارة الشيفرة',
      description: 'أفحص استجابات الواجهات البرمجية وأختبر منطق التطبيق خلفها، وأستخدم Git لتتبّع تغييرات الشيفرة ودمجها.',
      details: [
        ['فحص الواجهات', 'إرسال الطلبات وفحص الردود باستخدام Postman، واستكشاف توثيق الواجهات التفاعلي عبر Scalar'],
        ['اختبارات الوحدات', 'كتابة اختبارات لمنطق التطبيق باستخدام xUnit'],
        ['إدارة الشيفرة', 'تتبّع التعديلات في Git، والعمل على فروع مستقلة ودمجها وحلّ تعارضاتها، ومشاركة كود المشاريع على GitHub'],
      ],
      caption: 'اختبار التغييرات ودمجها',
      illustration: 'ورقة اختبار xUnit بجانب فرع Git ينفصل ثم يندمج مع الفرع الأساسي.',
    },
    en: {
      tab: 'Testing',
      title: 'Testing & Version Control',
      description: 'I check API responses, test the application logic behind them, and use Git to track and merge code changes.',
      details: [
        ['API testing', 'Sending requests and inspecting responses in Postman, and exploring interactive API documentation in Scalar'],
        ['Unit testing', 'Testing application logic with xUnit'],
        ['Version control', 'Tracking changes with Git commits, working on branches, merging changes, resolving conflicts, and sharing code on GitHub'],
      ],
      caption: 'Testing and merging changes',
      illustration: 'An xUnit test sheet beside a Git branch that forks and merges back.',
    },
  },
  {
    id: 'deploy',
    technologies: ['Windows Server', 'IIS', 'Docker'],
    diagramPort: [175, 121],
    ar: {
      tab: 'النشر',
      title: 'نشر التطبيقات وتشغيلها',
      description: 'أنشر تطبيقات .NET على خادم داخلي، وأهيّئ كل إصدار للاتصال بقاعدة بياناته واستقبال الطلبات عبر HTTPS.',
      details: [
        ['تجهيز الإصدار', 'تجهيز ملفات النشر من Visual Studio وضبط إعدادات التطبيق لكل بيئة'],
        ['الاستضافة والتشغيل', 'استضافة ASP.NET Core باستخدام IIS على Windows Server، وتشغيل التطبيقات في حاويات Docker'],
        ['إعداد الاتصال', 'ربط التطبيق بقاعدة البيانات وتهيئة شهادات TLS لتفعيل HTTPS'],
      ],
      caption: 'استضافة الخدمة على IIS',
      illustration: 'حزمة .NET تنتقل إلى خادم IIS، وتظهر نقطة اتصال HTTPS.',
    },
    en: {
      tab: 'Deployment',
      title: 'Application Deployment & Operations',
      description: 'I deploy .NET applications to an internal server and configure each release to connect to its database and serve requests over HTTPS.',
      details: [
        ['Release preparation', 'Preparing deployment files in Visual Studio and configuring application settings for each environment'],
        ['Hosting', 'Hosting ASP.NET Core with IIS on Windows Server and running applications in Docker containers'],
        ['Connectivity', 'Configuring database connections and TLS certificates for HTTPS'],
      ],
      caption: 'Hosting the service on IIS',
      illustration: 'A .NET package moves to an IIS server with an HTTPS endpoint.',
    },
  },
];
