const email = 'adnanalnachef@gmail.com';
export const githubUsername = 'AdnanAlnashef';
const linkedin = 'adnan-alnashef';
const telegram = 'Adnan_Alnashef';

export const contactLinks = [
  {
    id: 'email',
    label: { ar: 'البريد الإلكتروني', en: 'Email' },
    href: `mailto:${email}`,
    display: email,
  },
  {
    id: 'github',
    label: { ar: 'GitHub', en: 'GitHub' },
    href: `https://github.com/${githubUsername}`,
    display: `@${githubUsername}`,
  },
  {
    id: 'linkedin',
    label: { ar: 'LinkedIn', en: 'LinkedIn' },
    href: `https://www.linkedin.com/in/${linkedin}/`,
    display: `in/${linkedin}`,
  },
  {
    id: 'telegram',
    label: { ar: 'تيليغرام', en: 'Telegram' },
    href: `https://t.me/${telegram}`,
    display: `@${telegram}`,
  },
] as const;

export const contactCopy = {
  ar: {
    opening: 'ما الذي',
    invitation: 'سنبنيه معًا؟',
    links: 'طرق التواصل',
  },
  en: {
    opening: 'What will we',
    invitation: 'build together?',
    links: 'Contact links',
  },
} as const;
