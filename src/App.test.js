import { render, screen } from '@testing-library/react';
import './i18n';
import App from './App';

beforeAll(() => {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('renders Nexus AI landing page', () => {
  render(<App />);
  const heading = screen.getByText(/Design websites in/i);
  expect(heading).toBeInTheDocument();
});
