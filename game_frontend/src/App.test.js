import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders Tic Tac Toe title and restart button', () => {
  render(<App />);
  expect(screen.getByText(/Tic Tac Toe/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /restart/i })).toBeInTheDocument();
});

test('allows placing X on an empty square', () => {
  render(<App />);
  const squares = screen.getAllByRole('button', { name: /square/i });
  // pick the first empty square using its aria-label
  const firstEmpty = screen.getAllByRole('button', { name: /empty square/i })[0];
  fireEvent.click(firstEmpty);
  // After click, it should contain X
  expect(squares[0]).toHaveTextContent(/x/i);
});
