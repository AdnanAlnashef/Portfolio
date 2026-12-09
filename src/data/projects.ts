import type { Language } from './profile';

type Localized<T> = Record<Language, T>;
export type ProjectId = 'ride-above-clouds' | 'hospital-management' | 'warehouse-management';

interface Example {
  label: string;
  value: string;
  previous?: string;
  result: string;
}

interface Experiment {
  question: string;
  metric: string;
  initial: string;
  instruction: string;
  examples: [Example, Example];
}

export interface PortfolioProject {
  id: ProjectId;
  name: Localized<string>;
  description: Localized<string>;
  technologies: string[];
  github: string;
  study: Localized<{ context: string; question: string; explanation: string }>;
  sources: { path: string; label: Localized<string> }[];
  experiment: Localized<Experiment>;
}

export const featuredProjects: PortfolioProject[] = [
  {
    id: 'ride-above-clouds',
    study: {
      ar: {
        context: 'يختار الدرّاج رحلة ويطلب الانضمام إليها. عند الدفع من باقة، يحدّد رصيد الرحلات ومدة صلاحية الباقة ما إذا كان يمكن تسجيل الاشتراك.',
        question: 'متى تُخصم رحلة من الباقة؟',
        explanation: 'تتحقق خدمة الاشتراك من بيانات الطلب ثم تبحث عن باقة الدرّاج. يجب أن تكون المدة المتبقية ورصيد الرحلات أكبر من صفر. عند قبول الطلب تخصم الخدمة رحلة واحدة، وتحدّث الباقة، ثم تسجّل الاشتراك. وتستخدم المنصّة SignalR لإرسال إشعارات إلى مستخدم بعينه أو إلى جميع المستخدمين.',
      },
      en: {
        context: 'A cyclist chooses a ride and requests a place. When the cyclist uses a pass, both the remaining time on the pass and the number of ride credits determine whether the booking can go ahead.',
        question: 'When does the pass lose a ride credit?',
        explanation: 'The subscription service validates the request and looks up the rider’s pass. Both the remaining days and the ride balance must be positive. The service deducts one credit, saves the updated pass and records the booking. A separate SignalR service can send notifications to an individual user or broadcast them to everyone.',
      },
    },
    sources: [
      { path: 'blob/private/Adnan/RideAboveClouds.RAC.Application/Services/SubscriptionTripService.cs', label: { ar: 'تسجيل الاشتراك وفحص الباقة', en: 'Booking and pass validation' } },
      { path: 'blob/private/Adnan/RideAboveClouds.RAC.Api/Services/NotificationHubService.cs', label: { ar: 'إرسال الإشعارات عبر SignalR', en: 'SignalR notifications' } },
    ],
    name: { ar: 'Ride Above Clouds', en: 'Ride Above Clouds' },
    description: {
      ar: 'منصّة لرحلات الدراجات الهوائية، من طلب الانضمام إلى تقييم الرحلة بعد العودة.',
      en: 'A platform where cyclists can request to join rides and review them when they return.',
    },
    technologies: ['ASP.NET Core', 'SignalR'],
    github: 'https://github.com/AdnanAlnashef/RideAboveClouds.RAC.Clean.Private',
    experiment: {
      ar: {
        question: 'هل تسمح الباقة بالانضمام إلى الرحلة؟',
        metric: 'رصيد الباقة',
        initial: '٢',
        instruction: 'اختر رصيد الباقة لتجرّب طلب الانضمام.',
        examples: [
          { label: 'في الباقة رحلتان', previous: '٢', value: '١', result: 'انضمّ الدرّاج إلى الرحلة.' },
          { label: 'الرصيد صفر', value: '٠', result: 'تعذّر الانضمام. نفد رصيد الباقة.' },
        ],
      },
      en: {
        question: 'Can the cyclist join this ride?',
        metric: 'Ride credits',
        initial: '2',
        instruction: 'Choose a balance to try joining the ride.',
        examples: [
          { label: 'Two rides left', previous: '2', value: '1', result: 'The cyclist joined the ride.' },
          { label: 'No rides left', value: '0', result: 'The cyclist could not join. The pass has no rides left.' },
        ],
      },
    },
  },
  {
    id: 'hospital-management',
    study: {
      ar: {
        context: 'تدير واجهة النظام بيانات الأطباء والمرضى والأقسام والعلاجات. وعند إعداد تقرير، يختلف ما يحتاج القارئ إلى معرفته بحسب مكان تقديم العلاج.',
        question: 'لماذا يوجد تقريران للعلاج؟',
        explanation: 'توفّر الواجهة مسارًا للعلاج الداخلي وآخر للعلاج الخارجي. تجمع خدمة التقارير اسم المريض واسم الطبيب وتاريخ العلاج وتكلفته في الحالتين. يحدّد التقرير الداخلي القسم الذي تلقّى فيه المريض العلاج، بينما يضيف التقرير الخارجي وصف العلاج والملاحظات.',
      },
      en: {
        context: 'The API manages doctors, patients, departments and treatments. A report needs to identify the people involved and the care provided, but the useful details depend on where treatment took place.',
        question: 'Why are there two treatment reports?',
        explanation: 'The API exposes separate endpoints for inpatient and outpatient care. The reporting service includes the patient’s name, doctor’s name, date and cost in both reports. The inpatient report identifies the department. The outpatient report adds the treatment description and notes.',
      },
    },
    sources: [
      { path: 'blob/master/HospitalManagementSystem.Api/Controllers/ReportController.cs', label: { ar: 'مسارات واجهة التقارير', en: 'Report endpoints' } },
      { path: 'blob/master/HospitalManagementSystem.Application/Service/ReportService.cs', label: { ar: 'تجميع الحقول في كل تقرير', en: 'How report fields are assembled' } },
    ],
    name: { ar: 'نظام إدارة المستشفى', en: 'Hospital Management System' },
    description: {
      ar: 'لكلّ علاج سجلّ يربط المريض بطبيبه، ويوثّق تاريخ العلاج وتكلفته.',
      en: 'Each treatment record connects a patient to their doctor and records the date and cost of care.',
    },
    technologies: ['ASP.NET Core', 'SQL Server'],
    github: 'https://github.com/AdnanAlnashef/HospitalManagementSystem.Clean',
    experiment: {
      ar: {
        question: 'كيف يتغيّر التقرير حسب نوع العلاج؟',
        metric: 'حقول التقرير',
        initial: '٤',
        instruction: 'يشترك التقريران في المريض والطبيب والتاريخ والتكلفة.',
        examples: [
          { label: 'علاج داخلي', previous: '٤', value: '٥', result: 'يُضاف اسم القسم إلى تقرير العلاج الداخلي.' },
          { label: 'علاج خارجي', previous: '٤', value: '٦', result: 'يُضاف وصف العلاج والملاحظات إلى التقرير الخارجي.' },
        ],
      },
      en: {
        question: 'How does the treatment report change?',
        metric: 'Report fields',
        initial: '4',
        instruction: 'Both reports include the patient, doctor, date and cost.',
        examples: [
          { label: 'Inpatient', previous: '4', value: '5', result: 'The inpatient report adds the department name.' },
          { label: 'Outpatient', previous: '4', value: '6', result: 'The outpatient report adds the treatment description and notes.' },
        ],
      },
    },
  },
  {
    id: 'warehouse-management',
    study: {
      ar: {
        context: 'يربط تطبيق سطح المكتب شاشة البيع بالمستودع. عند إعداد الفاتورة، تُمرّر الشاشة معرّف كل منتج والكمية المطلوبة إلى خدمة المخزون.',
        question: 'كيف يتعامل النظام مع طلب يتجاوز المخزون؟',
        explanation: 'ترفض الخدمة الكمية الصفرية أو السالبة أولًا. ثم تقارن الطلب بالرصيد المسجّل للمنتج. إذا تجاوز الطلب الرصيد، تُعرض رسالة وتبقى كمية هذا المنتج كما هي. إذا توفرت الكمية، تخصمها الخدمة وتحدّث سجل المنتج.',
      },
      en: {
        context: 'This desktop application connects the point of sale to warehouse stock. When preparing an invoice, the sales form passes the product ID and requested quantity for each line to the inventory service.',
        question: 'What happens if an order exceeds available stock?',
        explanation: 'The service rejects zero and negative quantities before checking the product balance. If the order exceeds that balance, it displays a warning and leaves the product quantity unchanged. Otherwise, it deducts the requested units and updates the product record.',
      },
    },
    sources: [
      { path: 'blob/master/WareHouse/Design/Main/frm_pos.cs', label: { ar: 'ربط شاشة البيع بالفاتورة', en: 'Point of sale and invoicing' } },
      { path: 'blob/master/WareHouse/Services/InventoryService.cs', label: { ar: 'التحقق من الكمية وخصمها', en: 'Stock validation and deduction' } },
    ],
    name: { ar: 'نظام إدارة المستودع', en: 'Warehouse Management System' },
    description: {
      ar: 'نظام يربط فواتير البيع بحركة المخزون ويحدّث الكميات عند البيع.',
      en: 'A desktop system that links sales invoices to inventory and updates stock as goods are sold.',
    },
    technologies: ['C#', 'Windows Forms'],
    github: 'https://github.com/AdnanAlnashef/WareHouse',
    experiment: {
      ar: {
        question: 'هل يكفي المخزون لتلبية الطلب؟',
        metric: 'القطع المتاحة',
        initial: '٤',
        instruction: 'على الرفّ أربع قطع. اختر الكمية المطلوبة.',
        examples: [
          { label: 'طلب قطعتين', previous: '٤', value: '٢', result: 'صُرفت قطعتان من المخزون.' },
          { label: 'طلب ستّ قطع', value: '٤', result: 'الكمية المطلوبة تتجاوز المتاح. بقيت القطع الأربع على الرفّ.' },
        ],
      },
      en: {
        question: 'Is there enough stock for the order?',
        metric: 'Units in stock',
        initial: '4',
        instruction: 'There are four units on the shelf. Choose an order quantity.',
        examples: [
          { label: 'Order two', previous: '4', value: '2', result: 'Two units were taken from stock.' },
          { label: 'Order six', value: '4', result: 'The order exceeds available stock. All four units stay on the shelf.' },
        ],
      },
    },
  },
];

export const projectLabels = {
  ar: {
    title: 'المشاريع', previous: 'المشروع السابق', next: 'المشروع التالي',
    select: 'اختيار المشروع',
    details: 'تفاصيل المشروع', demo: 'تجربة تفاعلية', becomes: 'أصبح',
  },
  en: {
    title: 'Projects', previous: 'Previous project', next: 'Next project',
    select: 'Choose a project',
    details: 'Project details', demo: 'Interactive example', becomes: 'becomes',
  },
} as const;
