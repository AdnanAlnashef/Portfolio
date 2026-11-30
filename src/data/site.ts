export const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const localePaths = {
  ar: basePath,
  en: `${basePath}en/`,
} as const;
