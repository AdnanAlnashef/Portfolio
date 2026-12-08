import type { Language } from './profile';
import ceremony from '../assets/activities/techathon-2026/ceremony.jpg';
import portrait from '../assets/activities/techathon-2026/certificate-portrait.jpg';
import conversation from '../assets/activities/techathon-2026/conversation.jpg';
import texpoPortrait from '../assets/activities/texpo/damascus-visit.png';
import hitechPortrait from '../assets/activities/hitech/damascus-visit.png';

type Localized = Record<Language, string>;

interface Activity {
  id: string;
  month?: string;
  title: Localized;
  place: Localized;
  description: Localized;
  source: Record<Language, { href: string; label: string }>;
  photos: { image: ImageMetadata; caption: Localized; alt: Localized }[];
}

const techathonProgram = 'https://techtown.sy/events/securetown-hackathon';

export const activities: Activity[] = [
  {
    id: 'techathon-2026',
    month: '2026-10',
    title: { ar: 'تيكاثون ٢٠٢٦', en: 'Techathon 2026' },
    place: { ar: 'كفرسوسة، دمشق', en: 'Kafr Sousa, Damascus' },
    description: {
      ar: 'عملتُ مع فريقي على مشروع CERA في هاكاثون نظّمته تيك تاون. خُصّصت خمسة أيام لبناء نماذج أولية في الأمن السيبراني والسلامة واستمرارية العمل، ضمن تحديات شملت كشف رسائل التصيّد بالعربية وإيصال الإنذارات المبكرة عند ضعف الاتصال.',
      en: 'I worked with my team on CERA at TechTown’s hackathon. Teams had five days to prototype solutions for cybersecurity, safety and business continuity. The challenges ranged from spotting phishing messages in Arabic to delivering early warnings over unreliable networks.',
    },
    source: {
      ar: { href: techathonProgram, label: 'برنامج الفعالية' },
      en: { href: techathonProgram, label: 'Event program' },
    },
    photos: [
      {
        image: ceremony,
        caption: { ar: 'تسليم شهادات المشاركة', en: 'Receiving our certificates' },
        alt: { ar: 'صورة جماعية أمام شعار تيكاثون، يحمل فيها المشاركون شهاداتهم.', en: 'A group photo in front of the Techathon logo, with participants holding their certificates.' },
      },
      {
        image: portrait,
        caption: { ar: 'شهادة المشاركة عن مشروع CERA', en: 'My certificate for CERA' },
        alt: { ar: 'أحمل شهادة المشاركة بجانب لوحة تيك تاون في دمشق.', en: 'Holding my participation certificate beside the TechTown plaque in Damascus.' },
      },
      {
        image: conversation,
        caption: { ar: 'لقاء على هامش تيكاثون', en: 'A moment at Techathon' },
        alt: { ar: 'صورة تجمعني بأحد الحاضرين على هامش الهاكاثون.', en: 'Standing beside a fellow attendee at Techathon.' },
      },
    ],
  },
  {
    id: 'texpo',
    title: { ar: 'معرض TEXPO للتكنولوجيا والابتكار', en: 'TEXPO Technology & Innovation Exhibition' },
    place: { ar: 'مدينة المعارض، دمشق', en: 'Damascus Fairgrounds' },
    description: {
      ar: 'زرتُ معرض TEXPO في مدينة المعارض بدمشق، حيث عرضت شركات محلية ودولية حلولها في الاتصالات والتحوّل الرقمي.',
      en: 'I visited TEXPO at the Damascus Fairgrounds, where local and international companies showcased their work in telecommunications and digital transformation.',
    },
    source: {
      ar: { href: 'https://sana.sy/economy/syrian-economy/2600753/', label: 'عن المعرض لدى سانا' },
      en: { href: 'https://sana.sy/en/economic/2349210/', label: 'About TEXPO on SANA' },
    },
    photos: [
      {
        image: texpoPortrait,
        caption: { ar: 'من زيارتي لمعرض TEXPO', en: 'My visit to TEXPO' },
        alt: { ar: 'أرتدي بطاقة زائر وحقيبة ظهر أمام لوحة الشركات المشاركة في معرض TEXPO بدمشق.', en: 'Wearing my visitor badge and backpack in front of the sponsor wall at TEXPO in Damascus.' },
      },
    ],
  },
  {
    id: 'hitech',
    title: { ar: 'معرض سيريا هايتك', en: 'Syria HiTech Exhibition' },
    place: { ar: 'مدينة المعارض، دمشق', en: 'Damascus Fairgrounds' },
    description: {
      ar: 'من زيارتي لمعرض «سيريا هايتك» لتكنولوجيا المعلومات والاتصالات في مدينة المعارض بدمشق، حيث عرضت الشركات تطبيقات عملية في الحوسبة السحابية وإدارة الشبكات وأمن المعلومات.',
      en: 'I visited Syria HiTech, an information and communications technology exhibition at the Damascus Fairgrounds, where companies demonstrated practical applications in cloud computing, network management and information security.',
    },
    source: {
      ar: { href: 'https://sana.sy/locals/2464841/', label: 'عن المعرض لدى سانا' },
      en: { href: 'https://sana.sy/en/syria/2313413/', label: 'About Syria HiTech on SANA' },
    },
    photos: [
      {
        image: hitechPortrait,
        caption: { ar: 'من زيارتي لمعرض سيريا هايتك', en: 'My visit to Syria HiTech' },
        alt: { ar: 'أقف مرتديًا بطاقة الزائر تحت شعار هواوي في معرض سيريا هايتك بدمشق.', en: 'Wearing my visitor badge beneath the Huawei logo at Syria HiTech in Damascus.' },
      },
    ],
  },
];

export const activityCopy = {
  ar: {
    heading: 'الأنشطة والفعاليات', photo: 'عرض الصورة', photos: 'عرض الصور',
    gallery: 'ألبوم الصور', index: 'اختيار صورة', close: 'إغلاق الألبوم',
    previous: 'الصورة السابقة', next: 'الصورة التالية', of: 'من',
    zoomIn: 'تكبير', zoomOut: 'تصغير', fit: 'ملاءمة الصورة للإطار',
    document: 'فتح الصورة بالحجم الكامل', viewport: 'مساحة عرض الصورة',
    unavailable: 'تعذّر تحميل الصورة الكاملة. يمكنك فتح ملف الصورة.',
  },
  en: {
    heading: 'Activities & Events', photo: 'View photo', photos: 'View photos',
    gallery: 'Photo album', index: 'Choose a photo', close: 'Close album',
    previous: 'Previous photo', next: 'Next photo', of: 'of',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit photo to view',
    document: 'Open full-size photo', viewport: 'Photo viewing area',
    unavailable: 'The full image could not load. You can open the photo file.',
  },
} as const;
