import { SITE } from '../config/site';

export function withBase(path: string): string {
  const clean = path.replace(/^\//, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function absoluteUrl(path: string): string {
  const clean = path.replace(/^\//, '');
  return new URL(clean, SITE.siteUrl).toString();
}
