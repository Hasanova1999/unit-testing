/**
 * ===== STRING UTILS TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - toEqual() — object/array dərin müqayisəsi
 * - toContain() — string/array daxilində element yoxlama
 * - toHaveLength() — uzunluq yoxlaması
 * - .not — əksi yoxlama (not.toBe, not.toContain)
 * - Edge case testing (boş string, null, undefined)
 */

import { capitalize, truncate, slugify, reverseString, countWords } from './string';

describe('String Utils', () => {

  // ===== CAPITALIZE testləri =====
  describe('capitalize() funksiyası', () => {

    test('ilk hərfi böyük edir: "hello" → "Hello"', () => {
      expect(capitalize('hello')).toBe('Hello');
    });

    test('artıq böyük olan hərfi dəyişmir: "Hello" → "Hello"', () => {
      expect(capitalize('Hello')).toBe('Hello');
    });

    // Edge case-lər: boş, null, undefined
    test('boş string üçün boş string qaytarır', () => {
      expect(capitalize('')).toBe('');
    });

    test('null üçün boş string qaytarır', () => {
      expect(capitalize(null)).toBe('');
    });

    test('undefined üçün boş string qaytarır', () => {
      expect(capitalize(undefined)).toBe('');
    });
  });

  // ===== TRUNCATE testləri =====
  describe('truncate() funksiyası', () => {

    test('uzun stringi kəsib "..." əlavə edir', () => {
      const nəticə = truncate('Salam Dünya!', 5);
      expect(nəticə).toBe('Salam...');
    });

    test('qısa stringi dəyişmədən qaytarır', () => {
      const nəticə = truncate('Hi', 10);
      expect(nəticə).toBe('Hi');
    });

    // toHaveLength() — stringin uzunluğunu yoxlayır
    test('kəsilmiş stringin uzunluğu maxLength + 3 olur', () => {
      const nəticə = truncate('Uzun bir cümlə', 4);
      expect(nəticə).toHaveLength(7); // 4 + "..." (3)
    });

    // toContain() — string daxilində "..." olduğunu yoxlayır
    test('kəsilmiş string "..." ilə bitir', () => {
      const nəticə = truncate('Uzun bir cümlə', 4);
      expect(nəticə).toContain('...');
    });

    // .not — uzun olmayan stringdə "..." olmamalıdır
    test('qısa stringdə "..." olmur', () => {
      const nəticə = truncate('Qısa', 10);
      expect(nəticə).not.toContain('...');
    });
  });

  // ===== SLUGIFY testləri =====
  describe('slugify() funksiyası', () => {

    test('boşluqları tire ilə əvəz edir', () => {
      expect(slugify('Hello World')).toBe('hello-world');
    });

    test('böyük hərfləri kiçik edir', () => {
      const nəticə = slugify('BÖYÜK HƏRF');
      // .not.toContain — böyük hərf olmamalıdır
      expect(nəticə).not.toContain('B');
    });

    test('xüsusi simvolları silir', () => {
      expect(slugify('Hello, World!')).toBe('hello-world');
    });

    test('baş və sondakı boşluqları silir', () => {
      expect(slugify('  hello world  ')).toBe('hello-world');
    });
  });

  // ===== REVERSE STRING testləri =====
  describe('reverseString() funksiyası', () => {

    test('stringi tərsinə çevirir: "abc" → "cba"', () => {
      expect(reverseString('abc')).toBe('cba');
    });

    test('palindrom eyni qalır', () => {
      const palindrom = 'aba';
      // toEqual() — dəyər müqayisəsi (stringlər üçün toBe ilə eyni)
      expect(reverseString(palindrom)).toEqual(palindrom);
    });

    test('boş string boş qalır', () => {
      expect(reverseString('')).toBe('');
    });
  });

  // ===== COUNT WORDS testləri =====
  describe('countWords() funksiyası', () => {

    test('söz sayını düzgün hesablayır', () => {
      expect(countWords('Salam dünya necəsən')).toBe(3);
    });

    test('boş string üçün 0 qaytarır', () => {
      expect(countWords('')).toBe(0);
    });

    test('yalnız boşluqlar üçün 0 qaytarır', () => {
      expect(countWords('   ')).toBe(0);
    });

    test('artıq boşluqları ignore edir', () => {
      expect(countWords('  Salam   dünya  ')).toBe(2);
    });
  });
});
