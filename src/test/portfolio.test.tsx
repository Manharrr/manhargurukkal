import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { CASE_STUDIES, PROJECTS_LIST } from '../data/projects';
import * as emailService from '../services/emailService';

describe('Portfolio App integration', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('renders core personal details, experience, projects, skills, and education', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /Manhar Gurukkal CK\./i })).toBeInTheDocument();
    expect(screen.getByText(/FULL-STACK DEVELOPER · INDIA/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Al Biruni Technologies/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Bridgeon Solutions, Calicut/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: /TrackFlow AI/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'FORME' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'V-Perfume' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Gawdee' })).toBeInTheDocument();
    expect(screen.getByText(/Majlis Arts and Science College, Valanchery/i)).toBeInTheDocument();

    const resumeDownloadLink = screen.getByRole('link', { name: /Download Resume/i });
    expect(resumeDownloadLink).toHaveAttribute('href', '/Manhar-Gurukkal-CK-Resume.pdf');
    expect(resumeDownloadLink).toHaveAttribute('download', 'Manhar-Gurukkal-CK-Resume.pdf');
  });

  it('toggles dark and light theme and persists selection', () => {
    render(<App />);
    const toggleBtn = screen.getAllByRole('button', { name: /Switch to light theme/i })[0];
    fireEvent.click(toggleBtn);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('manhar_portfolio_theme')).toBe('light');
  });

  it('opens and closes mobile navigation drawer cleanly', () => {
    render(<App />);
    const menuToggle = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(menuToggle);
    expect(screen.getByRole('button', { name: /Close navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByRole('button', { name: /Open navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  it('renders TrackFlow AI case study route cleanly', () => {
    window.history.pushState({}, '', '/projects/trackflow-ai');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'TrackFlow AI' })).toBeInTheDocument();
    expect(screen.getByText(/Multi-Tenant & Cloud Deployment Architecture/i)).toBeInTheDocument();
  });

  it('renders FORME case study route with frontend vs planned separation', () => {
    window.history.pushState({}, '', '/projects/forme');
    render(<App />);
    expect(screen.getByText(/Implemented Frontend Scope/i)).toBeInTheDocument();
    expect(screen.getByText(/Planned Backend & Production Scope/i)).toBeInTheDocument();
  });

  it('verifies all case study routes referenced in projects exist', () => {
    for (const project of PROJECTS_LIST) {
      if (project.hasCaseStudy && project.caseStudyPath) {
        const slug = project.caseStudyPath.replace('/projects/', '');
        expect(CASE_STUDIES[slug]).toBeDefined();
      }
    }
  });

  it('preserves legitimate query parameters and handles malformed legacy URLs without redirecting', () => {
    window.history.pushState({}, '', '/?utm_source=linkedin&ref=portfolio');
    render(<App />);
    expect(window.location.search).toBe('?utm_source=linkedin&ref=portfolio');
    expect(screen.getByRole('heading', { name: /Manhar Gurukkal CK\./i })).toBeInTheDocument();

    window.history.pushState({}, '', '/?/projects/trackflow-ai&~and~/');
    expect(window.location.search).toBe('?/projects/trackflow-ai&~and~/');
  });

  it('validates contact form, prevents duplicate in-flight submits, preserves values on failure, and clears on success', async () => {
    render(<App />);

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Full name must be at least/i)).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/^Full Name/i, { selector: 'input' }) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/^Email Address/i, { selector: 'input' }) as HTMLInputElement;
    const subjectInput = screen.getByLabelText(/^Subject/i, { selector: 'input' }) as HTMLInputElement;
    const messageInput = screen.getByLabelText(/^Message/i, { selector: 'textarea' }) as HTMLTextAreaElement;

    fireEvent.change(nameInput, { target: { value: 'Rohan Das' } });
    fireEvent.change(emailInput, { target: { value: 'rohan@example.com' } });
    fireEvent.change(subjectInput, { target: { value: 'Full-Stack Role Inquiry' } });
    fireEvent.change(messageInput, {
      target: { value: 'Hello Manhar, we would like to schedule an engineering interview.' },
    });

    vi.spyOn(emailService, 'sendContactEmail').mockRejectedValueOnce(
      new emailService.ContactDeliveryError('Temporary provider outage', 'PROVIDER_FAILED'),
    );

    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Temporary provider outage/i)).toBeInTheDocument();
    expect(nameInput.value).toBe('Rohan Das');
    expect(messageInput.value).toContain('engineering interview');

    let resolveSend: ((value: { submittedAt: string }) => void) | undefined;
    const sendSpy = vi.spyOn(emailService, 'sendContactEmail').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveSend = resolve;
        }),
    );

    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(submitBtn).toBeDisabled();
    });
    // Attempt duplicate click while request is in flight
    fireEvent.click(submitBtn);
    expect(sendSpy).toHaveBeenCalledTimes(1);

    resolveSend?.({ submittedAt: '14 Dec 2026, 4:40 pm IST' });

    await waitFor(() => {
      expect(screen.getByText(/Your message has been delivered successfully/i)).toBeInTheDocument();
    });
    expect(nameInput.value).toBe('');
    expect(emailInput.value).toBe('');
    expect(subjectInput.value).toBe('');
    expect(messageInput.value).toBe('');
  });
});
