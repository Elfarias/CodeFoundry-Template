import { describe, it, expect } from 'vitest';
import { hello } from './index.js';

describe('hello', () => {
  it('returns default greeting when called without arguments', () => {
    expect(hello()).toBe('Hello, World!');
  });

  it('returns personalized greeting when name is provided', () => {
    expect(hello('World')).toBe('Hello, World!');
  });

  it('returns default greeting when empty string is provided', () => {
    expect(hello('')).toBe('Hello, World!');
  });

  it('returns default greeting when whitespace-only string is provided', () => {
    expect(hello('   ')).toBe('Hello, World!');
  });

  it('trims whitespace from name', () => {
    expect(hello('  Alice  ')).toBe('Hello, Alice!');
  });
});
