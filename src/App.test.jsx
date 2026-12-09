import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('aws-amplify/auth', () => ({
  getCurrentUser: vi.fn(),
  signOut: vi.fn(),
  signIn: vi.fn(),
  signUp: vi.fn(),
  confirmSignUp: vi.fn(),
}));
vi.mock('./libs/api.js', () => ({ listNotes: vi.fn() }));

const { getCurrentUser, signIn } = await import('aws-amplify/auth');
const { listNotes } = await import('./libs/api.js');
const { default: App } = await import('./App.jsx');

const renderApp = (path = '/') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  vi.resetAllMocks();
});

describe('App', () => {
  it('shows the lander with log in and sign up to a visitor', async () => {
    getCurrentUser.mockRejectedValue(
      Object.assign(new Error('no user'), {
        name: 'UserUnAuthenticatedException',
      }),
    );
    renderApp();

    expect(
      await screen.findByText('A simple note taking app'),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: 'Log In' }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole('link', { name: 'Sign Up' }).length,
    ).toBeGreaterThan(0);
  });

  it('lists the notes of a signed-in user', async () => {
    getCurrentUser.mockResolvedValue({ userId: 'u1' });
    listNotes.mockResolvedValue([
      { noteId: 'n1', content: 'First line\nsecond', createdAt: 1700000000000 },
    ]);
    renderApp();

    expect(await screen.findByText('First line')).toBeInTheDocument();
    expect(screen.getByText(/Create a new note/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Log Out' })).toBeInTheDocument();
  });

  it('sends a visitor who opens a private page to the login, and signs them in', async () => {
    getCurrentUser.mockRejectedValue(
      Object.assign(new Error('no user'), {
        name: 'UserUnAuthenticatedException',
      }),
    );
    signIn.mockResolvedValue({ isSignedIn: true });
    const user = userEvent.setup();
    renderApp('/settings');

    const email = await screen.findByLabelText('Email');
    expect(screen.getByRole('button', { name: 'Login' })).toBeDisabled();
    await user.type(email, 'me@example.test');
    await user.type(screen.getByLabelText('Password'), 'secret-password');
    await user.click(screen.getByRole('button', { name: 'Login' }));

    expect(signIn).toHaveBeenCalledWith({
      username: 'me@example.test',
      password: 'secret-password',
    });
  });

  it('shows the not-found page for an unknown route', async () => {
    getCurrentUser.mockRejectedValue(
      Object.assign(new Error('no user'), {
        name: 'UserUnAuthenticatedException',
      }),
    );
    renderApp('/nowhere');
    expect(
      await screen.findByText('Sorry, page not found!'),
    ).toBeInTheDocument();
  });
});
