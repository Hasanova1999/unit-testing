/**
 * ===== TODO APP KOMPONENTİ TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - Full CRUD (Create, Read, Update, Delete) user flow testləri
 * - userEvent.type() + {enter} — klaviatura ilə əlavə etmə
 * - getByLabelText() — aria-label ilə element tapma
 * - getAllByRole() — eyni tipdə birdən çox element tapma
 * - queryByText() — element silindikdən sonra yoxluğunu yoxlama
 * - toBeChecked() — checkbox-un checked olmasını yoxlama
 * - beforeEach() — hər testdən əvvəl komponent render
 * - Tam istifadəçi ssenarisi testləri
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoApp from './TodoApp';

describe('TodoApp komponenti', () => {

  const user = userEvent.setup();

  // beforeEach() — hər testdən əvvəl təmiz TodoApp render edirik
  beforeEach(() => {
    render(<TodoApp />);
  });

  // ===== BAŞLANĞIC RENDER =====
  describe('başlanğıc render', () => {

    test('başlıq göstərilir', () => {
      expect(screen.getByRole('heading', { name: 'Tapşırıqlar' })).toBeInTheDocument();
    });

    test('input sahəsi boş başlayır', () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      expect(input).toHaveValue('');
    });

    test('əlavə et düyməsi render olur', () => {
      expect(screen.getByRole('button', { name: 'Əlavə et' })).toBeInTheDocument();
    });

    test('başlanğıcda siyahı boşdur', () => {
      // queryByRole('listitem') — li elementi yoxdursa null qaytarır
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    test('başlanğıcda 0 tapşırıq qalıb göstərilir', () => {
      expect(screen.getByText('0 tapşırıq qalıb')).toBeInTheDocument();
    });
  });

  // ===== TODO ƏLAVƏ ETMƏ TESTLƏRİ =====
  describe('tapşırıq əlavə etmə', () => {

    test('düymə ilə yeni tapşırıq əlavə edir', async () => {
      // ARRANGE — input-a mətn yaz
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Jest öyrən');

      // ACT — düyməyə klik et
      await user.click(screen.getByRole('button', { name: 'Əlavə et' }));

      // ASSERT — tapşırıq siyahıda görünür
      expect(screen.getByText('Jest öyrən')).toBeInTheDocument();
    });

    test('əlavə etdikdən sonra input təmizlənir', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Test yaz');
      await user.click(screen.getByRole('button', { name: 'Əlavə et' }));

      // toHaveValue('') — input təmizlənib mi?
      expect(input).toHaveValue('');
    });

    // userEvent.type() — {enter} xüsusi key ilə göndərmə
    test('Enter düyməsi ilə tapşırıq əlavə edir', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');

      // {enter} — Enter düyməsini simulyasiya edir
      await user.type(input, 'RTL öyrən{enter}');

      expect(screen.getByText('RTL öyrən')).toBeInTheDocument();
    });

    test('boş input ilə tapşırıq əlavə olunmur', async () => {
      await user.click(screen.getByRole('button', { name: 'Əlavə et' }));

      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
      expect(screen.getByText('0 tapşırıq qalıb')).toBeInTheDocument();
    });

    test('yalnız boşluqlardan ibarət input ilə tapşırıq əlavə olunmur', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, '   {enter}');

      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    // getAllByRole() — birdən çox eyni tipli element tapmaq
    test('bir neçə tapşırıq əlavə etmək mümkündür', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');

      await user.type(input, 'Birinci{enter}');
      await user.type(input, 'İkinci{enter}');
      await user.type(input, 'Üçüncü{enter}');

      // getAllByRole('listitem') — bütün li elementlərini tapır
      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(3);

      expect(screen.getByText('3 tapşırıq qalıb')).toBeInTheDocument();
    });
  });

  // ===== TODO TOGGLE (TAMAMLAMA) TESTLƏRİ =====
  describe('tapşırıq tamamlama (toggle)', () => {

    test('checkbox ilə tapşırığı tamamlamaq olur', async () => {
      // Əvvəlcə tapşırıq əlavə et
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Test yaz{enter}');

      // aria-label ilə checkbox-u tap
      const checkbox = screen.getByRole('checkbox', { name: 'Test yaz tamamla' });
      expect(checkbox).not.toBeChecked();

      // Checkbox-a klik et
      await user.click(checkbox);

      // toBeChecked() — checkbox-un checked olmasını yoxlayır
      expect(checkbox).toBeChecked();
    });

    test('tamamlanan tapşırıq sayğacı azalır', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Tapşırıq 1{enter}');
      await user.type(input, 'Tapşırıq 2{enter}');

      expect(screen.getByText('2 tapşırıq qalıb')).toBeInTheDocument();

      // Birini tamamla
      await user.click(screen.getByRole('checkbox', { name: 'Tapşırıq 1 tamamla' }));

      expect(screen.getByText('1 tapşırıq qalıb')).toBeInTheDocument();
    });

    test('tamamlanmış tapşırığı geri qaytarmaq olur (un-toggle)', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Geri qaytar{enter}');

      const checkbox = screen.getByRole('checkbox', { name: 'Geri qaytar tamamla' });

      // Tamamla
      await user.click(checkbox);
      expect(checkbox).toBeChecked();

      // Geri qaytar
      await user.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });
  });

  // ===== TODO SİLMƏ TESTLƏRİ =====
  describe('tapşırıq silmə', () => {

    test('sil düyməsi ilə tapşırıq silinir', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Silinəcək{enter}');

      expect(screen.getByText('Silinəcək')).toBeInTheDocument();

      // aria-label ilə sil düyməsini tap
      await user.click(screen.getByRole('button', { name: 'Silinəcək sil' }));

      // queryByText() — silinmiş element artıq olmamalıdır
      expect(screen.queryByText('Silinəcək')).not.toBeInTheDocument();
    });

    test('silmə sayğacı yeniləyir', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');
      await user.type(input, 'Silinəcək{enter}');
      await user.type(input, 'Qalacaq{enter}');

      expect(screen.getByText('2 tapşırıq qalıb')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Silinəcək sil' }));

      expect(screen.getByText('1 tapşırıq qalıb')).toBeInTheDocument();
    });
  });

  // ===== TAM İSTİFADƏÇİ SSENARİSİ =====
  describe('tam istifadəçi ssenarisi', () => {

    test('əlavə et → tamamla → sil — tam axın', async () => {
      const input = screen.getByLabelText('Yeni tapşırıq');

      // 1. İki tapşırıq əlavə et
      await user.type(input, 'Alış-veriş{enter}');
      await user.type(input, 'Dərs oxu{enter}');
      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      expect(screen.getByText('2 tapşırıq qalıb')).toBeInTheDocument();

      // 2. Birini tamamla
      await user.click(screen.getByRole('checkbox', { name: 'Alış-veriş tamamla' }));
      expect(screen.getByText('1 tapşırıq qalıb')).toBeInTheDocument();

      // 3. Tamamlananı sil
      await user.click(screen.getByRole('button', { name: 'Alış-veriş sil' }));
      expect(screen.queryByText('Alış-veriş')).not.toBeInTheDocument();
      expect(screen.getAllByRole('listitem')).toHaveLength(1);
      expect(screen.getByText('1 tapşırıq qalıb')).toBeInTheDocument();
    });
  });
});
