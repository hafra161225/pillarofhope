import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ApiError, api, type AdminUser } from './api';
import { ContentPanel } from './ContentPanel';
import { MessagesPanel } from './MessagesPanel';
import { PasswordPanel } from './PasswordPanel';
import './AdminApp.css';

type Section = 'stories' | 'programs' | 'messages' | 'password';

const sections: { id: Section; label: string }[] = [
  { id: 'stories', label: 'Stories' },
  { id: 'programs', label: 'Programs' },
  { id: 'messages', label: 'Messages' },
  { id: 'password', label: 'Password' },
];

export function AdminApp() {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [ready, setReady] = useState(false);
  const [bootError, setBootError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [section, setSection] = useState<Section>('stories');

  useEffect(() => {
    const previous = document.title;
    document.title = 'Admin | Pillars of Hope';
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    api<{ admin: AdminUser }>('/api/auth/me')
      .then((data) => setAdmin(data.admin))
      .catch((caught) => {
        if (caught instanceof ApiError && caught.status === 401) return;
        setBootError(caught instanceof Error ? caught.message : 'The admin service is not available.');
      })
      .finally(() => setReady(true));
  }, []);

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setBootError('');
    try {
      const data = await api<{ admin: AdminUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setAdmin(data.admin);
      setPassword('');
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const signOut = async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => undefined);
    setAdmin(null);
    setSection('stories');
  };

  if (!ready) {
    return (
      <main className="admin-gate">
        <p>Loading admin…</p>
      </main>
    );
  }

  if (!admin) {
    return (
      <main className="admin-gate">
        <form className="admin-login" onSubmit={signIn}>
          <img src="/assets/logo.png" alt="Pillars of Hope" />
          <p className="kicker">Staff</p>
          <h1>Admin</h1>
          <p>Sign in to manage stories, programs, and contact messages.</p>
          {bootError ? <p className="admin-banner admin-banner-error">{bootError}</p> : null}
          {error ? <p className="admin-banner admin-banner-error">{error}</p> : null}
          <label>
            Email
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
          <Link to="/">Back to the site</Link>
        </form>
      </main>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-bar">
        <Link to="/" className="admin-brand">
          <img src="/assets/logo.png" alt="Pillars of Hope" />
        </Link>
        <nav>
          {sections.map((item) => (
            <button
              key={item.id}
              type="button"
              className={section === item.id ? 'is-active' : undefined}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="admin-bar-side">
          <span>{admin.email}</span>
          <button type="button" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </header>
      <main>
        {section === 'stories' ? <ContentPanel key="stories" kind="stories" onUnauthorized={() => setAdmin(null)} /> : null}
        {section === 'programs' ? <ContentPanel key="programs" kind="programs" onUnauthorized={() => setAdmin(null)} /> : null}
        {section === 'messages' ? <MessagesPanel onUnauthorized={() => setAdmin(null)} /> : null}
        {section === 'password' ? <PasswordPanel onUnauthorized={() => setAdmin(null)} /> : null}
      </main>
    </div>
  );
}
