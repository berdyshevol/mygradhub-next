'use client';

import Link from 'next/link';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/client';
import { Wordmark } from '@/components/ui/wordmark';
import { IconBack, IconGoogle } from '@/components/ui/icons';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get('next') ?? '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please enter your email and password.');
      return;
    }
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });
    setLoading(false);
    if (authError) {
      setError('Incorrect email or password');
      setForm(f => ({ ...f, password: '' }));
      return;
    }
    router.push(next);
    router.refresh();
  }

  async function handleGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${next}` },
    });
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto' }}>
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '40px 22px 0' }}>
        <p className="mg-eyebrow">Welcome back</p>
        <h1 className="mg-display" style={{ fontSize: 36, margin: '10px 0 28px' }}>
          Log in to your<br /><em>account.</em>
        </h1>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 16px', marginBottom: 16, fontSize: 14, color: '#dc2626' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mg-field">
            <label className="mg-field-label" htmlFor="email">Email</label>
            <input
              id="email"
              className="mg-input"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              autoComplete="email"
            />
          </div>

          <div className="mg-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="mg-field-label" htmlFor="password">Password</label>
              <Link href="/forgot-password" style={{ fontSize: 12, color: 'var(--terracotta)' }}>Forgot?</Link>
            </div>
            <input
              id="password"
              className="mg-input"
              type="password"
              placeholder="Your password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              autoComplete="current-password"
            />
          </div>

          <button className="mg-btn mg-btn--primary mg-btn--block" type="submit" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? <span className="mg-spinner" /> : 'Log in'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0', color: 'var(--ink-mute)', fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />OR<div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button className="mg-btn mg-btn--ghost mg-btn--block" type="button" onClick={handleGoogle}>
          <IconGoogle /> Continue with Google
        </button>

        <div style={{ textAlign: 'center', margin: '32px 0 40px', fontSize: 14, color: 'var(--ink-soft)' }}>
          Don&apos;t have an account?{' '}
          <Link href="/signup" style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Sign up free</Link>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
