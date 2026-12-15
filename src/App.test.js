import { render, screen, fireEvent, within } from '@testing-library/react';
import './i18n';
import App from './App';

beforeAll(() => {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');
});

test('renders Nexus AI landing page', () => {
  render(<App />);
  const heading = screen.getByText(/Design websites in/i);
  expect(heading).toBeInTheDocument();
});

test('toggles light and dark mode with the bulb button', () => {
  render(<App />);
  expect(document.documentElement.classList.contains('dark')).toBe(true);

  const bulbBtn = screen.getByRole('button', { name: /switch to light mode/i });
  fireEvent.click(bulbBtn);
  expect(document.documentElement.classList.contains('dark')).toBe(false);

  const darkBtn = screen.getByRole('button', { name: /switch to dark mode/i });
  fireEvent.click(darkBtn);
  expect(document.documentElement.classList.contains('dark')).toBe(true);
});

test('allows signing in and signing out', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));

  const dialog = screen.getByRole('dialog');
  fireEvent.change(within(dialog).getByLabelText(/name/i), { target: { value: 'Alex' } });
  fireEvent.change(within(dialog).getByLabelText(/email/i), { target: { value: 'alex@example.com' } });
  fireEvent.click(within(dialog).getByRole('button', { name: /^sign in$/i }));

  expect(screen.getByText('Alex')).toBeInTheDocument();
  const signOutBtn = screen.getByRole('button', { name: /sign out/i });
  expect(signOutBtn).toBeInTheDocument();

  fireEvent.click(signOutBtn);
  expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
});
