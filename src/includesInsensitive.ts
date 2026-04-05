import { normalizeTr } from './normalizeTr.js';

export function includesInsensitive(text: string, search: string): boolean {
  return normalizeTr(text).includes(normalizeTr(search));
}
