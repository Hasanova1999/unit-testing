/**
 * ===== GREETING KOMPONENTİ TESTLƏRİ =====
 *
 * Bu test faylı aşağıdakı konseptləri əhatə edir:
 * - render() — komponenti virtual DOM-da render etmək
 * - screen — render edilmiş elementləri tapmaq
 * - getByRole() — accessibility role ilə element tapma (ən yaxşı query)
 * - getByText() — mətn ilə element tapma
 * - queryByText() — element olmadığını yoxlama (null qaytarır, error atmır)
 * - toBeInTheDocument() — element DOM-da mövcuddur
 * - toHaveTextContent() — elementin mətn kontentini yoxlama
 * - toHaveAttribute() — HTML atributunu yoxlama
 * - toHaveClass() — CSS klassını yoxlama
 * - Conditional rendering test — props-a görə fərqli UI göstərilməsi
 */

import { render, screen } from '@testing-library/react';
import Greeting from './Greeting';

describe('Greeting komponenti', () => {

  // ===== RENDERİNG TESTLƏRİ =====
  describe('render yoxlamaları', () => {

    // render() — komponenti test üçün DOM-a əlavə edir
    // screen — render edilmiş elementlərə çatmaq üçün istifadə olunur
    test('komponent uğurla render olur', () => {
      render(<Greeting name="Ali" />);

      // getByRole('heading') — h1-h6 elementlərini tapır
      const heading = screen.getByRole('heading');
      expect(heading).toBeInTheDocument();
    });
  });

  // ===== DAXIL OLMAMIŞ İSTİFADƏÇİ (isLoggedIn = false) =====
  describe('istifadəçi daxil olmayıb (isLoggedIn=false)', () => {

    test('daxil olma mesajı göstərilir', () => {
      render(<Greeting name="Ali" />);

      // getByText() — tam və ya hissəvi mətn ilə element tapır
      expect(screen.getByText('Zəhmət olmasa daxil olun')).toBeInTheDocument();
    });

    test('xoş gəldiniz mesajı göstərilMİR', () => {
      render(<Greeting name="Ali" isLoggedIn={false} />);

      // queryByText() — element tapılmadıqda null qaytarır (error ATMIR)
      // getByText() istifadə etsəydik, element yoxdursa error atardı
      const welcomeMsg = screen.queryByText(/Hesabınıza uğurla/);
      expect(welcomeMsg).not.toBeInTheDocument();
    });

    test('çıxış düyməsi göstərilMİR', () => {
      render(<Greeting name="Ali" />);

      // queryByRole() — button yoxdursa null qaytarır
      const logoutBtn = screen.queryByRole('button', { name: 'Çıxış' });
      expect(logoutBtn).not.toBeInTheDocument();
    });

    // toHaveAttribute() — link-in href atributunu yoxlayır
    test('daxil ol linki düzgün href-ə malikdir', () => {
      render(<Greeting name="Ali" />);

      const link = screen.getByRole('link', { name: 'daxil olun' });
      expect(link).toHaveAttribute('href', '/login');
    });
  });

  // ===== DAXIL OLMUŞ İSTİFADƏÇİ (isLoggedIn = true) =====
  describe('istifadəçi daxil olub (isLoggedIn=true)', () => {

    test('istifadəçinin adı ilə xoş gəldiniz mesajı göstərilir', () => {
      render(<Greeting name="Nigar" isLoggedIn={true} />);

      // getByRole('heading') ilə başlığı tapıb, toHaveTextContent() ilə məzmununu yoxlayırıq
      const heading = screen.getByRole('heading');
      expect(heading).toHaveTextContent('Xoş gəldiniz, Nigar!');
    });

    test('uğurlu daxil olma mesajı göstərilir', () => {
      render(<Greeting name="Ali" isLoggedIn={true} />);

      expect(screen.getByText('Hesabınıza uğurla daxil oldunuz.')).toBeInTheDocument();
    });

    test('çıxış düyməsi göstərilir', () => {
      render(<Greeting name="Ali" isLoggedIn={true} />);

      // getByRole('button') — düymə elementini tapır
      const logoutBtn = screen.getByRole('button', { name: 'Çıxış' });
      expect(logoutBtn).toBeInTheDocument();
    });

    // toHaveClass() — elementin CSS klassını yoxlayır
    test('çıxış düyməsi logout-btn klasına malikdir', () => {
      render(<Greeting name="Ali" isLoggedIn={true} />);

      const logoutBtn = screen.getByRole('button', { name: 'Çıxış' });
      expect(logoutBtn).toHaveClass('logout-btn');
    });

    test('daxil ol linki göstərilMİR', () => {
      render(<Greeting name="Ali" isLoggedIn={true} />);

      // Daxil olmuş istifadəçiyə "daxil olun" linki göstərilməməlidir
      const loginLink = screen.queryByRole('link', { name: 'daxil olun' });
      expect(loginLink).not.toBeInTheDocument();
    });
  });

  // ===== FƏRQLI PROPLAR İLƏ TEST =====
  describe('müxtəlif adlarla render', () => {

    test('fərqli adlar düzgün göstərilir', () => {
      const { unmount } = render(<Greeting name="Əli" isLoggedIn={true} />);
      expect(screen.getByText('Xoş gəldiniz, Əli!')).toBeInTheDocument();
      unmount();

      render(<Greeting name="Vəli" isLoggedIn={true} />);
      expect(screen.getByText('Xoş gəldiniz, Vəli!')).toBeInTheDocument();
    });
  });
});
