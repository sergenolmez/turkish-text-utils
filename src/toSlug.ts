import { normalizeTr } from './normalizeTr.js';

export function toSlug(text: string): string {
  return normalizeTr(text)
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
