/**
 * ===== VALIDATORS TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - toBeTruthy() / toBeFalsy() — truthy/falsy yoxlama
 * - toBeNull() — null yoxlaması
 * - toEqual() — object dərin müqayisəsi
 * - toHaveLength() — array uzunluğu
 * - toContain() — array-da element yoxlaması
 * - Nested describe() ilə mürəkkəb qruplaşdırma
 */

import { isEmail, isStrongPassword, isInRange, isEmpty } from './validators';

describe('Validators', () => {

  // ===== EMAIL VALIDATOR testləri =====
  describe('isEmail() funksiyası', () => {

    // toBeTruthy() — nəticə truthy olmalıdır (true, non-empty, etc.)
    test('düzgün email formatını qəbul edir', () => {
      expect(isEmail('test@mail.com')).toBeTruthy();
    });

    test('subdomain olan emaili qəbul edir', () => {
      expect(isEmail('user@sub.domain.com')).toBeTruthy();
    });

    // toBeFalsy() — nəticə falsy olmalıdır (false, 0, "", null, undefined)
    test('@ olmayan stringi rədd edir', () => {
      expect(isEmail('invalid-email')).toBeFalsy();
    });

    test('domain olmayan emaili rədd edir', () => {
      expect(isEmail('user@')).toBeFalsy();
    });

    test('boşluq olan emaili rədd edir', () => {
      expect(isEmail('user @mail.com')).toBeFalsy();
    });

    test('boş stringi rədd edir', () => {
      expect(isEmail('')).toBeFalsy();
    });
  });

  // ===== PASSWORD VALIDATOR testləri =====
  describe('isStrongPassword() funksiyası', () => {

    test('güclü şifrəni qəbul edir', () => {
      const nəticə = isStrongPassword('Sifre1');
      // toEqual() — object-in dərin müqayisəsi
      expect(nəticə).toEqual({
        valid: true,
        errors: [],
      });
    });

    test('güclü şifrə üçün valid = true olur', () => {
      const nəticə = isStrongPassword('Test123');
      expect(nəticə.valid).toBeTruthy();
    });

    test('qısa şifrədə errors massivi boş olmur', () => {
      const nəticə = isStrongPassword('Ab1');
      expect(nəticə.valid).toBeFalsy();
      // toContain() — array-da müəyyən element var mı?
      expect(nəticə.errors).toContain('Minimum 6 simvol olmalıdır');
    });

    test('böyük hərf olmayan şifrəni rədd edir', () => {
      const nəticə = isStrongPassword('sifre123');
      expect(nəticə.errors).toContain('Ən azı 1 böyük hərf olmalıdır');
    });

    test('rəqəm olmayan şifrəni rədd edir', () => {
      const nəticə = isStrongPassword('SifreSiz');
      expect(nəticə.errors).toContain('Ən azı 1 rəqəm olmalıdır');
    });

    test('çox zəif şifrədə birdən çox xəta olur', () => {
      const nəticə = isStrongPassword('ab');
      // toHaveLength() — errors massivinin uzunluğunu yoxla
      expect(nəticə.errors).toHaveLength(3);
    });
  });

  // ===== RANGE VALIDATOR testləri =====
  describe('isInRange() funksiyası', () => {

    test('aralıqdakı dəyər true qaytarır', () => {
      expect(isInRange(5, 1, 10)).toBe(true);
    });

    test('minimum sərhəd daxildir', () => {
      expect(isInRange(1, 1, 10)).toBeTruthy();
    });

    test('maximum sərhəd daxildir', () => {
      expect(isInRange(10, 1, 10)).toBeTruthy();
    });

    test('aralıqdan kənar dəyər false qaytarır', () => {
      expect(isInRange(11, 1, 10)).toBeFalsy();
    });

    test('mənfi aralıqda da işləyir', () => {
      expect(isInRange(-5, -10, 0)).toBeTruthy();
    });
  });

  // ===== EMPTY CHECK testləri =====
  describe('isEmpty() funksiyası', () => {

    // null və undefined xüsusi hallar
    test('null üçün true qaytarır', () => {
      expect(isEmpty(null)).toBe(true);
    });

    test('undefined üçün true qaytarır', () => {
      expect(isEmpty(undefined)).toBe(true);
    });

    test('boş string üçün true qaytarır', () => {
      expect(isEmpty('')).toBe(true);
    });

    test('yalnız boşluqlardan ibarət string üçün true qaytarır', () => {
      expect(isEmpty('   ')).toBe(true);
    });

    test('boş array üçün true qaytarır', () => {
      expect(isEmpty([])).toBe(true);
    });

    // .not — əksi yoxlama
    test('dolu string üçün false qaytarır', () => {
      expect(isEmpty('salam')).not.toBe(true);
    });

    test('elementli array üçün false qaytarır', () => {
      expect(isEmpty([1, 2, 3])).toBeFalsy();
    });
  });
});
