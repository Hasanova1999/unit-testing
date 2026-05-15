/**
 * ===== LOGIN FORM KOMPONENTİ TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - vi.fn() — mock funksiya yaratmaq (Jest-də jest.fn())
 * - userEvent.type() — input sahəsinə mətn yazmaq
 * - getByLabelText() — label ilə input tapmaq (form elementləri üçün ideal)
 * - getByRole('alert') — xəta mesajlarını tapmaq
 * - toHaveBeenCalled() — mock funksiyanın çağırıldığını yoxlama
 * - toHaveBeenCalledWith() — mock funksiyanın hansı arqumentlərlə çağırıldığını yoxlama
 * - not.toHaveBeenCalled() — mock funksiyanın çağırılMADIĞINI yoxlama
 * - toHaveValue() — input-un dəyərini yoxlama
 * - toBeDisabled() / toBeEnabled() — düymənin disabled/enabled olmasını yoxlama
 * - beforeEach() ilə təkrarlanan setup
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginForm komponenti', () => {

  // vi.fn() — saxta (mock) funksiya yaradır
  // Bu funksiyanın çağırılıb-çağırılmadığını və hansı arqumentlərlə çağırıldığını izləyə bilərik
  const mockSubmit = vi.fn();
  const user = userEvent.setup();

  // beforeEach() — hər testdən əvvəl çalışır
  beforeEach(() => {
    // Mock-u təmizlə — əvvəlki testlərin təsirini aradan qaldır
    mockSubmit.mockClear();
    render(<LoginForm onSubmit={mockSubmit} />);
  });

  // ===== RENDER TESTLƏRİ =====
  describe('form render yoxlamaları', () => {

    test('başlıq göstərilir', () => {
      expect(screen.getByRole('heading', { name: 'Daxil ol' })).toBeInTheDocument();
    });

    test('email sahəsi render olur', () => {
      // getByLabelText() — label mətni ilə input tapır (accessibility üçün ən yaxşı yol)
      const emailInput = screen.getByLabelText('Email');
      expect(emailInput).toBeInTheDocument();
    });

    test('şifrə sahəsi render olur', () => {
      const passwordInput = screen.getByLabelText('Şifrə');
      expect(passwordInput).toBeInTheDocument();
    });

    test('göndər düyməsi render olur', () => {
      expect(screen.getByRole('button', { name: 'Daxil ol' })).toBeInTheDocument();
    });

    test('başlanğıcda xəta mesajı göstərilmir', () => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    // toBeDisabled() — düymənin disabled olmasını yoxlayır
    test('hər iki sahə boş olduqda düymə disabled olur', () => {
      const button = screen.getByRole('button', { name: 'Daxil ol' });
      expect(button).toBeDisabled();
    });
  });

  // ===== VALİDASİYA TESTLƏRİ =====
  describe('form validasiyası', () => {

    test('email doldurulub şifrə boş olduqda xəta göstərilir', async () => {
      // userEvent.type() — input sahəsinə mətn yazır (real istifadəçi kimi)
      await user.type(screen.getByLabelText('Email'), 'test@mail.com');
      await user.click(screen.getByRole('button', { name: 'Daxil ol' }));

      // role="alert" — xəta mesajını tapır
      expect(screen.getByRole('alert')).toHaveTextContent('Bütün sahələri doldurun!');

      // not.toHaveBeenCalled() — onSubmit mock funksiyası çağırılMAMALIDIR
      expect(mockSubmit).not.toHaveBeenCalled();
    });

    test('qısa şifrə ilə göndərdikdə xəta göstərilir', async () => {
      await user.type(screen.getByLabelText('Email'), 'test@mail.com');
      await user.type(screen.getByLabelText('Şifrə'), '123');
      await user.click(screen.getByRole('button', { name: 'Daxil ol' }));

      expect(screen.getByRole('alert')).toHaveTextContent('Şifrə minimum 6 simvol olmalıdır!');
      expect(mockSubmit).not.toHaveBeenCalled();
    });
  });

  // ===== UĞURLU GÖNDƏRMƏ TESTLƏRİ =====
  describe('uğurlu form göndərmə', () => {

    test('düzgün məlumatlarla onSubmit çağırılır', async () => {
      // ARRANGE — sahələri doldur
      await user.type(screen.getByLabelText('Email'), 'user@test.com');
      await user.type(screen.getByLabelText('Şifrə'), 'password123');

      // ACT — formu göndər
      await user.click(screen.getByRole('button', { name: 'Daxil ol' }));

      // ASSERT — mock funksiyanın düzgün arqumentlərlə çağırıldığını yoxla
      // toHaveBeenCalledWith() — funksiyanın hansı obyektlə çağırıldığını yoxlayır
      expect(mockSubmit).toHaveBeenCalledWith({
        email: 'user@test.com',
        password: 'password123',
      });
    });

    test('uğurlu göndərmədə onSubmit tam 1 dəfə çağırılır', async () => {
      await user.type(screen.getByLabelText('Email'), 'user@test.com');
      await user.type(screen.getByLabelText('Şifrə'), 'password123');
      await user.click(screen.getByRole('button', { name: 'Daxil ol' }));

      // toHaveBeenCalledTimes() — funksiyanın neçə dəfə çağırıldığını yoxlayır
      expect(mockSubmit).toHaveBeenCalledTimes(1);
    });

    test('uğurlu göndərmədə xəta mesajı göstərilmir', async () => {
      await user.type(screen.getByLabelText('Email'), 'user@test.com');
      await user.type(screen.getByLabelText('Şifrə'), 'password123');
      await user.click(screen.getByRole('button', { name: 'Daxil ol' }));

      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  // ===== INPUT DƏYƏRLƏRİ TESTLƏRİ =====
  describe('input dəyər yoxlamaları', () => {

    // toHaveValue() — input-un cari dəyərini yoxlayır
    test('yazılan mətn input-da görünür', async () => {
      const emailInput = screen.getByLabelText('Email');
      await user.type(emailInput, 'test@mail.com');

      expect(emailInput).toHaveValue('test@mail.com');
    });

    // toBeEnabled() — düymənin aktiv olmasını yoxlayır
    test('ən azı bir sahə doldurulduqda düymə enabled olur', async () => {
      await user.type(screen.getByLabelText('Email'), 't');

      expect(screen.getByRole('button', { name: 'Daxil ol' })).toBeEnabled();
    });
  });
});
