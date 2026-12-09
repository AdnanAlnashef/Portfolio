import { aboutCopy } from '../data/answers';
import { githubUsername } from '../data/contact';
import { introduction, profile, type Language } from '../data/profile';
import { projectLabels } from '../data/projects';
import { languages, pagePath, type PageId } from '../data/site';
import { publicProfile } from './portfolio';

export function structuredData(site: URL, language: Language, page: PageId, title: string, description: string, image: string) {
  const data = publicProfile(language, site);
  const root = new URL(pagePath('ar'), site).href;
  const url = new URL(pagePath(language, page), site).href;
  const personId = root + '#person-name';
  const personRef = { '@id': personId };
  const website = {
    '@type': 'WebSite', '@id': root + '#website', url: root,
    name: profile.name.ar, alternateName: profile.name.en, inLanguage: languages, author: personRef,
  };
  const identity = {
    '@type': 'Person', ...personRef, name: data.name, alternateName: [data.alternateName, githubUsername],
    url: root, image, jobTitle: data.role, description: data.bio,
    sameAs: data.contact.filter(link => link.href.startsWith('https:')).map(link => link.href),
  };
  const person = {
    ...identity,
    homeLocation: {
      '@type': 'City', name: profile.city[language],
      containedInPlace: { '@type': 'Country', name: profile.country[language] },
    },
    email: data.contact.find(link => link.href.startsWith('mailto:'))?.display,
    worksFor: { '@type': 'GovernmentOrganization', name: data.employment.organization, url: data.employment.website },
    alumniOf: data.education.filter(record => record.status === 'graduate')
      .map(record => ({ '@type': 'CollegeOrUniversity', name: record.institution })),
    knowsAbout: [...new Set(['.NET', ...data.skills.flatMap(group => group.technologies)])],
    hasCredential: data.credentials.map(item => ({
      '@type': 'EducationalOccupationalCredential', '@id': new URL(pagePath('ar', 'about'), site).href + '#credential-' + item.id,
      name: item.title, credentialCategory: item.category, creator: { '@type': 'Organization', name: item.issuer },
      dateCreated: item.date, url: item.url, associatedMedia: { '@type': 'MediaObject', contentUrl: item.document },
    })),
  };
  const webPage = {
    '@id': url + '#webpage', url, name: title, description, inLanguage: language,
    isPartOf: { '@id': website['@id'] }, author: personRef,
  };
  const software = (project: typeof data.projects[number]) => ({
    '@type': 'SoftwareSourceCode', '@id': new URL(pagePath('ar', project.id), site).href + '#source',
    name: project.name, description: project.description, url: project.url, codeRepository: project.repository,
    programmingLanguage: 'C#', keywords: project.technologies, author: personRef,
  });
  const graph: object[] = [website];
  if (page === 'home') {
    const projects = {
      '@type': 'ItemList', '@id': url + '#projects', name: projectLabels[language].title,
      numberOfItems: data.projects.length,
      itemListElement: data.projects.map((project, index) => ({
        '@type': 'ListItem', position: index + 1, item: software(project),
      })),
    };
    graph.push({
      ...webPage, '@type': 'ProfilePage', mainEntity: person, image, mentions: { '@id': projects['@id'] },
      relatedLink: data.about,
      hasPart: data.activities.map(event => ({
        '@type': 'WebPageElement', '@id': event.url, name: event.title, description: event.description,
        url: event.url, citation: event.source.href, image: event.photos.map(photo => ({
          '@type': 'ImageObject', caption: photo.caption, contentUrl: photo.url, description: photo.alt,
        })),
      })),
    }, projects);
  } else {
    const project = data.projects.find(entry => entry.id === page);
    const crumbs = [
      { name: introduction[language].home, item: data.home },
      ...(project ? [{ name: projectLabels[language].title, item: data.home + '#projects' }] : []),
      { name: project?.name ?? aboutCopy[language].heading, item: url },
    ];
    const breadcrumb = {
      '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, ...crumb,
      })),
    };
    graph.push(identity);
    if (page === 'about') {
      graph.push({
        ...webPage, '@type': 'FAQPage', breadcrumb, about: personRef,
        mainEntity: data.answers.map(entry => ({
          '@type': 'Question', '@id': entry.url, name: entry.question,
          acceptedAnswer: { '@type': 'Answer', text: entry.answer, author: personRef },
        })),
      });
    } else if (project) {
      graph.push({
        ...webPage, '@type': 'WebPage', breadcrumb, mainEntity: software(project),
        citation: project.sources.map(source => source.href),
      });
    }
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
