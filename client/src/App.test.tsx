import { render, screen } from '@testing-library/react';
import App from './App';

test('renders search query and email inputs', () => {
  render(<App />);
  expect(screen.getByPlaceholderText(/search query/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
});
