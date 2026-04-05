import { describe, it, expect } from 'vitest';
import { toSlug } from '../src/toSlug';

describe('toSlug', () => {
  it('should convert string to simple slug', () => {
    expect(toSlug('Hello World')).toBe('hello-world');
  });

  it('should normalize Turkish characters', () => {
    expect(toSlug("Türkiye'nin En Güzel Şehirleri")).toBe('turkiyenin-en-guzel-sehirleri');
  });

  it('should remove non-alphanumeric characters but keep spaces/hyphens', () => {
    expect(toSlug('Test @#$ String %^&')).toBe('test-string');
  });

  it('should replace spaces and normalize multiple hyphens into single hyphen', () => {
    expect(toSlug('a     b---c')).toBe('a-b-c');
  });

  it('should trim whitespace', () => {
    expect(toSlug('  hello world  ')).toBe('hello-world');
  });
});
