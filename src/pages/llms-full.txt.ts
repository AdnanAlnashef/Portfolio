import type { APIRoute } from 'astro';
import { activityCopy } from '../data/activities';
import { aboutCopy } from '../data/answers';
import { contactCopy } from '../data/contact';
import { educationLabels } from '../data/education';
import { employment, introduction, type Language } from '../data/profile';
import { projectLabels } from '../data/projects';
import { languages } from '../data/site';
import { skillsHeading } from '../data/skills';
import { publicProfile } from '../lib/portfolio';

function transcript(language: Language, site: URL) {
  const data = publicProfile(language, site);
  const ar = language === 'ar';
  const join = ar ? '، ' : ', ';
  const copy = aboutCopy[language];
  const link = (label: string, href: string) => `[${label}](${href})`;
  return [
    `# ${link(data.name, data.home)} — ${data.role}`, '', data.bio, '',
    '## ' + employment[language].section, '',
    link(data.employment.organization, data.employment.website) + ' · ' + data.employment.start + ' – ' + data.employment.status,
    link(introduction[language].workflow, data.home + '#workflow') + ' — ' + data.workflow.join(join), '',
    '## ' + projectLabels[language].title, '',
    ...data.projects.flatMap(project => [
      '### ' + link(project.name, project.url), '', project.description, project.technologies.join(join),
      project.context, '', project.question, project.explanation, '',
      `**${copy.examples}** — ${project.demonstration.question}`,
      `${project.demonstration.metric} · ${project.demonstration.initial}. ${project.demonstration.instruction}`,
      ...project.demonstration.examples.map(example =>
        `- ${example.label} — ${example.result} (${project.demonstration.metric} · ${example.value})`),
      '', [link('GitHub', project.repository), ...project.sources.map(s => link(s.label, s.href))].join(' · '), '',
    ]),
    '## ' + skillsHeading[language], '',
    ...data.skills.flatMap(skill => ['### ' + link(skill.area, skill.url), skill.practice, skill.technologies.join(join), '']),
    '## ' + link(educationLabels[language].title, data.home + '#education'), '',
    ...data.education.map(record => `- ${record.label} — ${record.program} · ${record.institution} · ${record.detail}`), '',
    '## ' + link(copy.records, data.about + '#credentials'), '',
    ...data.credentials.map(item => `- ${link(item.title, item.url)} · ${item.category} · ${item.issuer} · ${item.date} · ${link(copy.open, item.document)}`), '',
    '## ' + activityCopy[language].heading, '',
    ...data.activities.flatMap(event => [
      '### ' + link(event.title, event.url), [event.month, event.place].filter(Boolean).join(' · '),
      event.description, link(event.source.label, event.source.href),
      ...event.photos.map(photo => '- ' + link(photo.caption, photo.url) + ' — ' + photo.alt), '',
    ]),
    '## ' + link(contactCopy[language].links, data.home + '#contact'), '',
    ...data.contact.map(item => `- ${item.label} — ${link(item.display, item.href)}`), '',
    '## ' + link(introduction[language].answers, data.about), '',
    ...data.answers.flatMap(item => ['### ' + link(item.question, item.url), '', item.answer, '']),
  ].join('\n');
}

export const GET: APIRoute = ({ site }) => new Response(
  languages.map(language => transcript(language, site!)).join('\n---\n\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
