export const educationLabels = {
  ar: {
    title: 'التعليم',
    graduate: 'متخرّج',
    student: 'طالب',
    photoAlt: 'واجهة مبنى وزارة التعليم العالي في دمشق، واسم الوزارة مكتوب على برجها الحجري.',
  },
  en: {
    title: 'Education',
    graduate: 'Graduate',
    student: 'Student',
    photoAlt: 'The stone tower of the Ministry of Higher Education in Damascus, with the ministry’s Arabic name on its façade.',
  },
} as const;

// The records are in reading order from the right edge of the desktop band.
export const educationRecords = [
  {
    logo: 'damascus',
    status: 'graduate',
    ar: {
      institution: 'جامعة دمشق',
      program: 'هندسة البرمجيات',
      detail: 'المعهد التقاني للحاسوب',
    },
    en: {
      institution: 'Damascus University',
      program: 'Software Engineering',
      detail: 'Computer Technical Institute',
    },
  },
  {
    logo: 'damascus',
    status: 'student',
    ar: {
      institution: 'الكلية التطبيقية',
      program: 'تقنيات الحاسوب',
      detail: 'جامعة دمشق',
    },
    en: {
      institution: 'Faculty of Applied Sciences',
      program: 'Computer Technologies',
      detail: 'Damascus University',
    },
  },
  {
    logo: 'svu',
    status: 'student',
    ar: {
      institution: 'الجامعة الافتراضية السورية',
      program: 'تقانة المعلومات (BAIT)',
      detail: 'نظم المعلومات وشبكات المعطيات (ISDN)',
    },
    en: {
      institution: 'Syrian Virtual University',
      program: 'Information Technology (BAIT)',
      detail: 'Information Systems and Data Networks (ISDN)',
    },
  },
] as const;
