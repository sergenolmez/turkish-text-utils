import { describe, it, expect } from 'vitest';
import { normalizeTr } from '../src/normalizeTr';

describe('normalizeTr', () => {
  it('should normalize Turkish characters correctly', () => {
    expect(normalizeTr('çğıöşü')).toBe('cgiosu');
    expect(normalizeTr('ÇĞİÖŞÜ')).toBe('cgiosu');
  });

  it('should convert I to i', () => {
    expect(normalizeTr('I')).toBe('i');
    expect(normalizeTr('ı')).toBe('i');
  });

  it('should convert mixed text to lowercase and remove Turkish characters', () => {
    expect(normalizeTr('Fıstıkçı Şahap')).toBe('fistikci sahap');
    expect(normalizeTr('KAPI')).toBe('kapi');
  });
});
