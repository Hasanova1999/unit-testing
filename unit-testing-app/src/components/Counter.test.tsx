/**
 * ===== COUNTER KOMPONENTİ TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - userEvent.setup() — user event instance yaratmaq
 * - userEvent.click() — düyməyə klik simulyasiyası
 * - getByRole('button', { name: ... }) — düyməni adı ilə tapmaq
 * - State dəyişiklik testləri — klik sonrası UI yenilənməsi
 * - Conditional rendering — mənfi dəyərdə xəbərdarlıq göstərilməsi
 * - Props testing — initialCount və step props ilə test
 * - AAA Pattern (Arrange, Act, Assert)
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

describe('Counter komponenti', () => {

  // userEvent.setup() — hər test üçün yeni user instance
  const user = userEvent.setup();

  // ===== BAŞLANĞIC RENDER TESTLƏRİ =====
  describe('başlanğıc render', () => {

    test('sayğac 0 ilə başlayır (default props)', () => {
      // ARRANGE — komponenti render et
      render(<Counter />);

      // ASSERT — başlanğıc dəyəri yoxla
      expect(screen.getByText('Dəyər:')).toBeInTheDocument();
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    test('başlıq "Sayğac" göstərilir', () => {
      render(<Counter />);

      expect(screen.getByRole('heading', { name: 'Sayğac' })).toBeInTheDocument();
    });

    test('üç düymə render olur: Azalt, Sıfırla, Artır', () => {
      render(<Counter />);

      expect(screen.getByRole('button', { name: 'Azalt' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Sıfırla' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Artır' })).toBeInTheDocument();
    });

    test('başlanğıcda xəbərdarlıq mesajı göstərilmir', () => {
      render(<Counter />);

      // queryByRole() — element yoxdursa null qaytarır
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  // ===== ARTIR DÜYMƏ TESTLƏRİ =====
  describe('Artır düyməsi', () => {

    test('bir klikdə dəyər 1 artır', async () => {
      // ARRANGE
      render(<Counter />);
      const artırBtn = screen.getByRole('button', { name: 'Artır' });

      // ACT — düyməyə klik et
      await user.click(artırBtn);

      // ASSERT — dəyərin artdığını yoxla
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    test('üç klikdə dəyər 3 olur', async () => {
      render(<Counter />);
      const artırBtn = screen.getByRole('button', { name: 'Artır' });

      // Ardıcıl kliklər
      await user.click(artırBtn);
      await user.click(artırBtn);
      await user.click(artırBtn);

      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  // ===== AZALT DÜYMƏ TESTLƏRİ =====
  describe('Azalt düyməsi', () => {

    test('bir klikdə dəyər -1 olur', async () => {
      render(<Counter />);
      const azaltBtn = screen.getByRole('button', { name: 'Azalt' });

      await user.click(azaltBtn);

      expect(screen.getByText('-1')).toBeInTheDocument();
    });

    // Conditional rendering — mənfi dəyərdə xəbərdarlıq göstərilir
    test('mənfi dəyərdə xəbərdarlıq mesajı göstərilir', async () => {
      render(<Counter />);
      const azaltBtn = screen.getByRole('button', { name: 'Azalt' });

      await user.click(azaltBtn);

      // role="alert" — accessibility üçün vacib, xəbərdarlıq mesajını tapır
      const alert = screen.getByRole('alert');
      expect(alert).toBeInTheDocument();
      expect(alert).toHaveTextContent('Dəyər mənfidir!');
    });
  });

  // ===== SIFIRLA DÜYMƏ TESTLƏRİ =====
  describe('Sıfırla düyməsi', () => {

    test('artırılmış dəyəri sıfırlayır', async () => {
      render(<Counter />);

      // Əvvəlcə artır
      await user.click(screen.getByRole('button', { name: 'Artır' }));
      await user.click(screen.getByRole('button', { name: 'Artır' }));
      expect(screen.getByText('2')).toBeInTheDocument();

      // Sonra sıfırla
      await user.click(screen.getByRole('button', { name: 'Sıfırla' }));
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    test('mənfi dəyəri sıfırladıqda xəbərdarlıq yox olur', async () => {
      render(<Counter />);

      // Mənfi dəyərə gətir
      await user.click(screen.getByRole('button', { name: 'Azalt' }));
      expect(screen.getByRole('alert')).toBeInTheDocument();

      // Sıfırla — xəbərdarlıq yox olmalıdır
      await user.click(screen.getByRole('button', { name: 'Sıfırla' }));
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });

  // ===== CUSTOM PROPS TESTLƏRİ =====
  describe('custom props ilə davranış', () => {

    test('initialCount prop ilə fərqli başlanğıc dəyəri', () => {
      render(<Counter initialCount={10} />);

      expect(screen.getByText('10')).toBeInTheDocument();
    });

    test('step prop ilə fərqli addım ölçüsü', async () => {
      render(<Counter step={5} />);

      await user.click(screen.getByRole('button', { name: 'Artır' }));
      expect(screen.getByText('5')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Artır' }));
      expect(screen.getByText('10')).toBeInTheDocument();
    });

    test('sıfırla initialCount dəyərinə qaytarır (10)', async () => {
      render(<Counter initialCount={10} />);

      await user.click(screen.getByRole('button', { name: 'Artır' }));
      expect(screen.getByText('11')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Sıfırla' }));
      expect(screen.getByText('10')).toBeInTheDocument();
    });
  });
});
