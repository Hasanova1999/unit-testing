/**
 * ===== MATH UTILS TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - describe() ilə testləri qruplaşdırma
 * - test() ilə tək davranış yoxlama
 * - toBe() — primitiv dəyər müqayisəsi (===)
 * - toThrow() — error atılmasını yoxlama
 * - beforeEach() — hər testdən əvvəl setup
 */

import { add, multiply, divide, factorial } from './math';

// describe() ilə əlaqəli testləri bir qrup altında toplayırıq
describe('Math Utils', () => {

  // ===== ADD funksiyası testləri =====
  describe('add() funksiyası', () => {

    // toBe() — primitiv dəyərləri müqayisə edir (===)
    test('iki müsbət ədədi toplayır: 2 + 3 = 5', () => {
      const nəticə = add(2, 3);
      expect(nəticə).toBe(5);
    });

    test('mənfi ədədlərlə işləyir: -1 + -2 = -3', () => {
      expect(add(-1, -2)).toBe(-3);
    });

    test('sıfır ilə topladıqda ədəd dəyişmir: 5 + 0 = 5', () => {
      expect(add(5, 0)).toBe(5);
    });

    test('onluq ədədləri toplayır: 0.1 + 0.2 ≈ 0.3', () => {
      // toBeCloseTo() — float ədədlər üçün yaxınlıq yoxlaması
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  // ===== MULTIPLY funksiyası testləri =====
  describe('multiply() funksiyası', () => {

    test('iki ədədi vurur: 4 × 5 = 20', () => {
      expect(multiply(4, 5)).toBe(20);
    });

    test('sıfır ilə vurmaq sıfır qaytarır: 100 × 0 = 0', () => {
      expect(multiply(100, 0)).toBe(0);
    });

    test('mənfi ədədlərlə vurma: -3 × 4 = -12', () => {
      expect(multiply(-3, 4)).toBe(-12);
    });
  });

  // ===== DIVIDE funksiyası testləri =====
  describe('divide() funksiyası', () => {

    test('iki ədədi bölür: 10 ÷ 2 = 5', () => {
      expect(divide(10, 2)).toBe(5);
    });

    test('nəticə onluq ola bilər: 7 ÷ 2 = 3.5', () => {
      expect(divide(7, 2)).toBe(3.5);
    });

    // toThrow() — funksiya error atmalıdır
    test('sıfıra bölmək error atır', () => {
      expect(() => divide(10, 0)).toThrow('Sıfıra bölmək olmaz!');
    });

    test('sıfıra bölmək Error tipi atır', () => {
      expect(() => divide(5, 0)).toThrow(Error);
    });
  });

  // ===== FACTORIAL funksiyası testləri =====
  describe('factorial() funksiyası', () => {

    // beforeEach() — hər testdən əvvəl çalışan setup
    let nəticələr: Record<number, number>;

    beforeEach(() => {
      // Hər test üçün gözlənilən nəticələr cədvəli
      nəticələr = { 0: 1, 1: 1, 5: 120, 10: 3628800 };
    });

    test('0! = 1 qaytarır (base case)', () => {
      expect(factorial(0)).toBe(nəticələr[0]);
    });

    test('1! = 1 qaytarır', () => {
      expect(factorial(1)).toBe(nəticələr[1]);
    });

    test('5! = 120 qaytarır', () => {
      expect(factorial(5)).toBe(nəticələr[5]);
    });

    test('10! = 3628800 qaytarır', () => {
      expect(factorial(10)).toBe(nəticələr[10]);
    });

    // .not — əksi yoxlama
    test('mənfi ədəd üçün error atır', () => {
      expect(() => factorial(-1)).toThrow('Mənfi ədədin faktorialı yoxdur!');
    });
  });
});
