import type { Language } from './profile';
import diploma from '../assets/certificates/damascus-diploma.webp';
import techathon from '../assets/certificates/techathon-2026.webp';
import modular from '../assets/certificates/modular-monoliths.webp';
import modularPdf from '../assets/certificates/modular-monoliths.pdf?url';
import structures from '../assets/certificates/python-data-structures.webp';
import structuresPdf from '../assets/certificates/python-data-structures.pdf?url';
import mvc from '../assets/certificates/aspnet-mvc.webp';
import mvcPdf from '../assets/certificates/aspnet-mvc.pdf?url';
import architecture from '../assets/certificates/clean-architecture.webp';
import architecturePdf from '../assets/certificates/clean-architecture.pdf?url';
import python from '../assets/certificates/python-for-everybody.webp';
import pythonPdf from '../assets/certificates/python-for-everybody.pdf?url';

type Localized = Record<Language, string>;

interface Certificate {
  id: string;
  type: 'diploma' | 'participation' | 'course';
  image: ImageMetadata;
  pdf?: string;
  title: Localized;
  label: Localized;
  issuer: Localized;
  date: string;
}

export const credentialTypes = {
  diploma: { ar: 'دبلوم تقاني', en: 'Technical diploma' },
  participation: { ar: 'شهادة مشاركة', en: 'Certificate of participation' },
  course: { ar: 'شهادة إتمام دورة', en: 'Course completion certificate' },
} as const;

const packt = { ar: 'Packt', en: 'Packt' };
const michigan = { ar: 'جامعة ميشيغان', en: 'University of Michigan' };

export const certificates: Certificate[] = [
  {
    id: 'damascus-diploma', type: 'diploma', image: diploma,
    title: { ar: 'الدبلوم التقاني في هندسة الكمبيوتر – هندسة البرمجيات', en: 'Technical Diploma in Computer Engineering – Software Engineering' },
    label: { ar: 'مصدقة التخرّج', en: 'Graduation Certificate' },
    issuer: { ar: 'جامعة دمشق', en: 'Damascus University' },
    date: '2026-10-19',
  },
  {
    id: 'techathon-cera', type: 'participation', image: techathon,
    title: { ar: 'شهادة مشاركة في Techathon 2026 عن مشروع CERA', en: 'Techathon 2026 Certificate of Participation – CERA' },
    label: { ar: 'مشاركة في Techathon 2026', en: 'Techathon 2026' },
    issuer: { ar: 'TechTown', en: 'TechTown' },
    date: '2026-10-21',
  },
  {
    id: 'modular-monoliths', type: 'course', image: modular, pdf: modularPdf,
    title: { ar: 'بناء تطبيقات أحادية معيارية باستخدام .NET 8', en: 'Building Modular Monoliths with .NET 8' },
    label: { ar: 'المعمارية الأحادية المعيارية', en: 'Modular Monoliths' },
    issuer: packt, date: '2026-07-31',
  },
  {
    id: 'python-data-structures', type: 'course', image: structures, pdf: structuresPdf,
    title: { ar: 'بنى البيانات في Python', en: 'Python Data Structures' },
    label: { ar: 'بنى البيانات في Python', en: 'Python Data Structures' },
    issuer: michigan, date: '2026-10-13',
  },
  {
    id: 'aspnet-mvc', type: 'course', image: mvc, pdf: mvcPdf,
    title: { ar: 'أساسيات ASP.NET Core MVC وعمليات CRUD', en: 'ASP.NET Core MVC Fundamentals & CRUD Operations' },
    label: { ar: 'أساسيات ASP.NET Core MVC', en: 'ASP.NET Core MVC' },
    issuer: packt, date: '2026-09-27',
  },
  {
    id: 'clean-architecture', type: 'course', image: architecture, pdf: architecturePdf,
    title: { ar: 'مبادئ SOLID والمعمارية النظيفة في ASP.NET Core (الإصدار .NET 5 فأحدث)', en: 'ASP.NET Core - SOLID and Clean Architecture (.NET 5 and Up)' },
    label: { ar: 'المعمارية النظيفة ومبادئ SOLID', en: 'SOLID & Clean Architecture' },
    issuer: packt, date: '2026-03-27',
  },
  {
    id: 'python-for-everybody', type: 'course', image: python, pdf: pythonPdf,
    title: { ar: 'البرمجة للجميع: البداية مع Python', en: 'Programming for Everybody (Getting Started with Python)' },
    label: { ar: 'مدخل إلى Python', en: 'Getting Started with Python' },
    issuer: michigan, date: '2026-09-22',
  },
];

export const certificateCopy = {
  ar: {
    heading: 'الشهادات', openAll: 'عرض المعرض', open: 'عرض الشهادة', index: 'اختيار الشهادة',
    gallery: 'معرض الشهادات', close: 'إغلاق المعرض', previous: 'الشهادة السابقة', next: 'الشهادة التالية', of: 'من',
    zoomIn: 'تكبير', zoomOut: 'تصغير', fit: 'ملاءمة الشهادة للإطار', document: 'فتح المستند',
    viewport: 'مساحة عرض الشهادة', unavailable: 'تعذّر تحميل الصورة الكاملة. يمكنك فتح المستند.',
  },
  en: {
    heading: 'Certificates', openAll: 'View gallery', open: 'View certificate', index: 'Choose a certificate',
    gallery: 'Certificate gallery', close: 'Close gallery', previous: 'Previous certificate', next: 'Next certificate', of: 'of',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit certificate to view', document: 'Open document',
    viewport: 'Certificate viewing area', unavailable: 'The full image could not load. You can open the document.',
  },
} as const;
