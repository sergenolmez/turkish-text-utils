import { describe, it, expect } from 'vitest';
import { includesInsensitive } from '../src/includesInsensitive';

describe('includesInsensitive', () => {
  it('should match exact string ignoring case', () => {
    expect(includesInsensitive('hello world', 'HELLO')).toBe(true);
  });

  it('should correctly handle Turkish characters', () => {
    const text = 'İstanbul BÜYÜKŞEHİR Belediyesi';
    expect(includesInsensitive(text, 'istanbul')).toBe(true);
    expect(includesInsensitive(text, 'BÜYÜK')).toBe(true);
    expect(includesInsensitive(text, 'sehir')).toBe(true);
  });

  it('should return false if substring is not found', () => {
    expect(includesInsensitive('hello world', 'test')).toBe(false);
    expect(includesInsensitive('İstanbul', 'Ankara')).toBe(false);
  });
});
