import type { APIRoute } from 'astro';
import { aboutCopy } from '../data/answers';
import { profile, introduction } from '../data/profile';
import { featuredProjects } from '../data/projects';
import { basePath, languages, pagePath } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const lines = [
    `# ${profile.name.en} | ${profile.name.ar}`, '',
    `> ${introduction.en.description}`, `> ${introduction.ar.description}`, '',
    ...languages.flatMap(lang => [
      lang === 'ar' ? '## العربية' : '## English', '',
      `- [${introduction[lang].title}](${absolute(pagePath(lang))})`,
      `- [${aboutCopy[lang].title}](${absolute(pagePath(lang, 'about'))})`,
      ...featuredProjects.map(project =>
        `- [${project.name[lang]}](${absolute(pagePath(lang, project.id))}) — ${project.description[lang]}`),
      '',
    ]),
    '## Full profile | الملف الكامل', '',
    `- [Bilingual text | النص بالعربية والإنجليزية](${absolute(basePath + 'llms-full.txt')})`,
    `- [Public portfolio data | بيانات الملف العام](${absolute(basePath + 'profile.json')})`, '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
