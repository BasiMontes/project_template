import { render } from '@testing-library/react';
import { describe, expect, test } from 'bun:test';
import HomePage from './page';

describe('home page', () => {
  test('shows one main heading and the two ways in', () => {
    const view = render(<HomePage />);

    expect(view.getByRole('heading', { level: 1 })).toHaveTextContent('App');
    expect(view.getByRole('link', { name: 'Create account' })).toHaveAttribute('href', '/signup');
    expect(view.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login');
  });
});
