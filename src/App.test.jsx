import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  it('renders the custom CRESCENT sign-in header once auth state resolves', async () => {
    render(<App />);
    expect(
      await screen.findByRole(
        'heading',
        { name: /welcome to the crescent platform/i },
        { timeout: 5000 }
      )
    ).toBeInTheDocument();
  });

  it('explains manual review and provides follow-up contacts on the form and in the receipt', async () => {
    render(<App />);
    expect(await screen.findByLabelText('Full name')).toBeRequired();
    expect(screen.getByLabelText('Email address')).toBeRequired();
    expect(screen.getByLabelText('Affiliation (optional)')).not.toBeRequired();
    expect(screen.getByText(/cyberinfrastructure team reviews each request/i)).toHaveTextContent(/team will create your account and email you/i);
    const contactsLink = screen.getByRole('link', { name: 'project contacts' });
    expect(contactsLink).toHaveAttribute('href', '#project-contacts');
    expect(contactsLink.closest('p')).toHaveTextContent(/within 7 days of submitting your request/i);
    const form = screen.getByRole('button', { name: /request access/i }).form;
    const receipt = new FormData(form).get('_autoresponse');
    expect(receipt).toMatch(/within 7 days/i);
    for (const email of ['amthom@ucdavis.edu', 'wmarfo@ucdavis.edu', 'lbachelo@uoregon.edu']) {
      expect(screen.getByRole('link', { name: email })).toHaveAttribute('href', 'mailto:' + email);
      expect(receipt).toContain(email);
    }
  });

  it('opens password recovery and returns to the landing page', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(await screen.findByRole('button', { name: /forgot your password/i }));
    expect(await screen.findByRole('button', { name: /send code/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /back to sign in/i }));
    expect(await screen.findByLabelText('Full name')).toBeInTheDocument();
  });
});
