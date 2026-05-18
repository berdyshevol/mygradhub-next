'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/client';
import { Wordmark } from '@/components/ui/wordmark';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [form, setForm] = useState({ password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.onAuthStateChange(event => {
      if (event === 'PASSWORD_RECOVERY') setReady(true);
    });
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const supabase = createClient();
    const { error: updateError } = await supabase.auth.updateUser({ password: form.password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    router.push('/dashboard');
  }

  if (!ready) {
    return (
      <main className="mg-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh' }}>
        <div style={{ textAlign: 'center', padding: 32 }}>
          <span className="mg-spinner" style={{ borderTopColor: 'var(--terracotta)', borderColor: 'var(--line)' }} />
          <p style={{ marginTop: 16, color: 'var(--ink-mute)', fontSize: 14 }}>Verifying your link…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto' }}>
      <div style={{ padding: '16px 20px' }}>
        <Wordmark />
      </div>
      <div style={{ padding: '32px 22px 0' }}>
        <p className="mg-eyebrow">Set new password</p>
        <h1 className="mg-display" style={{ fontSize: 34, margin: '10px 0 28px' }}>
          Choose a new<br /><em>password.</em>
        </h1>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 16px', marginBottom: 16, fontSize: 14, color: '#dc2626' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mg-field">
            <label className="mg-field-label" htmlFor="password">New password</label>
            <input
              id="password"
              className="mg-input"
              type="password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              autoComplete="new-password"
            />
          </div>
          <div className="mg-field">
            <label className="mg-field-label" htmlFor="confirm">Confirm password</label>
            <input
              id="confirm"
              className="mg-input"
              type="password"
              placeholder="Repeat your password"
              value={form.confirm}
              onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
              autoComplete="new-password"
            />
          </div>
          <button className="mg-btn mg-btn--primary mg-btn--block" type="submit" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? <span className="mg-spinner" /> : 'Set password'}
          </button>
        </form>
      </div>
    </main>
  );
}
