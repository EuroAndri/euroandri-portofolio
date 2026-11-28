import { render, screen } from '@testing-library/react';
import App from './App';

test('menampilkan identitas dan navigasi utama', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { level: 1, name: /euro andri setiawan/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('navigation', { name: /navigasi utama/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /lihat project/i })).toBeInTheDocument();
});
