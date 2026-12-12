import type { Lang } from '../content/site';

/** Site URLs per language. `page` is a path below the language root, e.g. "cv/". */
export const pagePath = (lang: Lang, page = '') => (lang === 'ar' ? `/ar/${page}` : `/${page}`);

export const cvPath = (lang: Lang) => pagePath(lang, 'cv/');
