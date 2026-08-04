import { describe, it, expect } from 'vitest';
import { sanitizeSearchInput } from './sanitize-search-input.util';

describe('sanitizeSearchInput', () => {
  it('trims whitespace', () => {
    expect(sanitizeSearchInput('  delivered  ')).toBe('delivered');
  })
  it('removes angle brackets to prevent basic XSS', () => {
    expect(sanitizeSearchInput('<script>alert(1)</script>')).toBe('scriptalert(1)/script');
  })
  it('caps length at 50 characters', () => {
    const longInput = 'a'.repeat(100);
    expect(sanitizeSearchInput(longInput).length).toBe(50);
  });

  it('returns empty string when input is empty', () => {
    expect(sanitizeSearchInput('')).toBe('');
  });
  
});