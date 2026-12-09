import { activities } from '../data/activities';
import { getAnswers } from '../data/answers';
import { certificates, credentialTypes } from '../data/certificates';
import { contactLinks } from '../data/contact';
import { educationLabels, educationRecords } from '../data/education';
import { employment, introduction, profile, workflow, type Language } from '../data/profile';
import { featuredProjects, type PortfolioProject } from '../data/projects';
import { pagePath } from '../data/site';
import { skillGroups } from '../data/skills';

export function sourceLinks(project: PortfolioProject, language: Language) {
  return project.sources.map(source => ({
    label: source.label[language], href: project.github + '/' + source.path,
  }));
}

// Only fields already displayed in the public portfolio belong in the exports.
export function publicProfile(language: Language, site: URL) {
  const home = new URL(pagePath(language), site).href;
  const about = new URL(pagePath(language, 'about'), site).href;
  const job = employment[language];
  const intro = introduction[language];
  return {
    language, home, about,
    name: profile.name[language], alternateName: profile.name[language === 'ar' ? 'en' : 'ar'],
    role: intro.role, location: intro.location, bio: intro.description,
    employment: {
      organization: job.organization, start: employment.start, status: job.present,
      website: employment.website, url: home + '#experience',
    },
    workflow: workflow.map(step => step[language]),
    projects: featuredProjects.map(project => ({
      id: project.id, name: project.name[language], description: project.description[language],
      url: new URL(pagePath(language, project.id), site).href, repository: project.github,
      technologies: project.technologies, ...project.study[language],
      demonstration: project.experiment[language], sources: sourceLinks(project, language),
    })),
    skills: skillGroups.map(group => ({
      area: group.title[language], practice: group.practice[language], technologies: group.technologies,
      url: home + '#skill-' + group.id,
    })),
    education: educationRecords.map(record => ({
      ...record[language], status: record.status, label: educationLabels[language][record.status], url: home + '#education',
    })),
    credentials: certificates.map(item => ({
      id: item.id, category: credentialTypes[item.type][language], title: item.title[language], issuer: item.issuer[language], date: item.date,
      url: about + '#credential-' + item.id,
      document: new URL(item.pdf ?? item.image.src, site).href,
    })),
    activities: activities.map(event => ({
      title: event.title[language], place: event.place[language], month: event.month,
      description: event.description[language], url: home + '#' + event.id, source: event.source[language],
      photos: event.photos.map(photo => ({
        caption: photo.caption[language], alt: photo.alt[language], url: new URL(photo.image.src, site).href,
      })),
    })),
    contact: contactLinks.map(link => ({ label: link.label[language], href: link.href, display: link.display })),
    answers: getAnswers(language).map(({ id, question, answer, links }) => ({
      question, answer, url: about + '#' + id,
      links: links.map(link => ({ label: link.label, href: new URL(link.href, about).href })),
    })),
  };
}
