import { featuredProjects, type ProjectId } from './projects';
import type { Language } from './profile';

export const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const localePaths = {
  ar: basePath,
  en: `${basePath}en/`,
} as const;

export const languages = Object.keys(localePaths) as Language[];
export type PageId = 'home' | 'about' | ProjectId;
export const pageIds: PageId[] = ['home', 'about', ...featuredProjects.map(project => project.id)];

export function pagePath(language: Language, page: PageId = 'home') {
  const suffix = page === 'home' ? '' : page === 'about' ? 'about/' : `projects/${page}/`;
  return localePaths[language] + suffix;
}
