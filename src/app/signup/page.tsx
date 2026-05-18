'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/infrastructure/supabase/client';
import { Wordmark } from '@/components/ui/wordmark';
import { Confetti } from '@/components/ui/confetti';
import { IconBack, IconGoogle } from '@/components/ui/icons';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [globalError, setGlobalError] = useState('');

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setGlobalError('');
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { full_name: form.name } },
    });
    setLoading(false);
    if (error) {
      if (error.message.toLowerCase().includes('already')) {
        setErrors({ email: 'An account with this email already exists' });
      } else {
        setGlobalError(error.message);
      }
      return;
    }
    router.push('/dashboard');
  }

  async function handleGoogle() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback?next=/dashboard` },
    });
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto' }}>
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '40px 22px 0', position: 'relative' }}>
        <Confetti seed={9} count={9} />
        <p className="mg-eyebrow" style={{ position: 'relative' }}>Welcome in</p>
        <h1 className="mg-display" style={{ fontSize: 36, margin: '10px 0 8px', position: 'relative' }}>
          Start your<br /><em>celebration.</em>
        </h1>
        <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 28px', lineHeight: 1.5, maxWidth: 300 }}>
          Make a page for your graduate in under five minutes. Always free for families.
        </p>

        {globalError && (
          <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, padding: '12px 16px', marginBottom: 16, fontSize: 14, color: '#dc2626' }}>
            {globalError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="mg-field">
            <label className="mg-field-label" htmlFor="name">Your name</label>
            <input
              id="name"
              className={`mg-input ${errors.name ? 'mg-input--error' : ''}`}
              placeholder="Diana Chen"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              autoComplete="name"
            />
            {errors.name && <span className="mg-field-error">{errors.name}</span>}
          </div>

          <div className="mg-field">
            <label className="mg-field-label" htmlFor="email">Email</label>
            <input
              id="email"
              className={`mg-input ${errors.email ? 'mg-input--error' : ''}`}
              placeholder="diana@example.com"
              type="email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              autoComplete="email"
            />
            {errors.email && (
              <span className="mg-field-error">
                {errors.email}{' '}
                {errors.email.includes('already exists') && (
                  <Link href="/login" style={{ color: 'var(--terracotta)' }}>Log in instead</Link>
                )}
              </span>
            )}
          </div>

          <div className="mg-field">
            <label className="mg-field-label" htmlFor="password">Password</label>
            <input
              id="password"
              className={`mg-input ${errors.password ? 'mg-input--error' : ''}`}
              placeholder="At least 8 characters"
              type="password"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              autoComplete="new-password"
            />
            {errors.password && <span className="mg-field-error">{errors.password}</span>}
          </div>

          <button className="mg-btn mg-btn--primary mg-btn--block" type="submit" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? <span className="mg-spinner" /> : 'Create account'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0', color: 'var(--ink-mute)', fontSize: 12, fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--line)' }} />OR<div style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>

        <button className="mg-btn mg-btn--ghost mg-btn--block" type="button" onClick={handleGoogle}>
          <IconGoogle /> Continue with Google
        </button>

        <p style={{ marginTop: 22, fontSize: 12.5, color: 'var(--ink-mute)', lineHeight: 1.5 }}>
          By creating an account, you agree to our Terms and Privacy Policy.
        </p>

        <div style={{ textAlign: 'center', margin: '32px 0 40px', fontSize: 14, color: 'var(--ink-soft)' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: 'var(--terracotta)', fontWeight: 500 }}>Log in</Link>
        </div>
      </div>
    </main>
  );
}
