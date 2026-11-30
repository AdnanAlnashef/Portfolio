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
  experiment: Localized<Experiment>;
}

export const featuredProjects: PortfolioProject[] = [
  {
    id: 'ride-above-clouds',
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
    demo: 'تجربة تفاعلية', becomes: 'أصبح',
  },
  en: {
    title: 'Projects', previous: 'Previous project', next: 'Next project',
    select: 'Choose a project',
    demo: 'Interactive example', becomes: 'becomes',
  },
} as const;
