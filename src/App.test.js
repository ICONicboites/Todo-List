import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('adds a todo item', () => {
  render(<App />);
  const input = screen.getByRole('textbox');
  const addButton = screen.getByRole('button', { name: /add todo/i });

  fireEvent.change(input, { target: { value: 'Buy milk' } });
  fireEvent.click(addButton);

  expect(screen.getByText('Buy milk')).toBeInTheDocument();
});

test('toggles a todo item as complete and incomplete', () => {
  render(<App />);
  const input = screen.getByRole('textbox');
  const addButton = screen.getByRole('button', { name: /add todo/i });

  fireEvent.change(input, { target: { value: 'Read book' } });
  fireEvent.click(addButton);

  const toggleButton = screen.getByRole('button', { name: /mark as complete/i });
  fireEvent.click(toggleButton);

  expect(screen.getByRole('button', { name: /mark as incomplete/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /mark as incomplete/i }));
  expect(screen.getByRole('button', { name: /mark as complete/i })).toBeInTheDocument();
});

test('deletes a todo item', () => {
  render(<App />);
  const input = screen.getByRole('textbox');
  const addButton = screen.getByRole('button', { name: /add todo/i });

  fireEvent.change(input, { target: { value: 'Walk dog' } });
  fireEvent.click(addButton);

  fireEvent.click(screen.getByRole('button', { name: /delete walk dog/i }));

  expect(screen.queryByText('Walk dog')).not.toBeInTheDocument();
});
