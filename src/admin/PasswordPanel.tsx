import { FormEvent, useState } from 'react';
import { ApiError, api } from './api';

type Props = {
  onUnauthorized: () => void;
};

export function PasswordPanel({ onUnauthorized }: Props) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await api('/api/auth/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setNotice('Password updated.');
    } catch (caught) {
      if (caught instanceof ApiError && caught.status === 401 && caught.message === 'Sign in required.') {
        onUnauthorized();
        return;
      }
      setError(caught instanceof Error ? caught.message : 'The password could not be changed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <div>
          <h1>Password</h1>
          <p>Change the password for this staff sign-in.</p>
        </div>
      </div>
      {error ? <p className="admin-banner admin-banner-error">{error}</p> : null}
      {notice ? <p className="admin-banner">{notice}</p> : null}
      <form className="admin-form" onSubmit={save}>
        <label>
          Current password
          <input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required />
        </label>
        <label>
          New password
          <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required minLength={8} />
        </label>
        <label>
          Confirm new password
          <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={8} />
        </label>
        <div className="admin-form-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Saving…' : 'Update password'}
          </button>
        </div>
      </form>
    </div>
  );
}
