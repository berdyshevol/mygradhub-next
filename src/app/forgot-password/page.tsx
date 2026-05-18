'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@/infrastructure/supabase/client';
import { Wordmark } from '@/components/ui/wordmark';
import { IconBack } from '@/components/ui/icons';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });
    setLoading(false);
    setSent(true);
  }

  return (
    <main className="mg-page" style={{ overflowY: 'auto' }}>
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/login" className="mg-iconbtn" aria-label="Back"><IconBack /></Link>
        <Wordmark size={17} />
        <div style={{ width: 40 }} />
      </div>

      <div style={{ padding: '40px 22px 0' }}>
        <p className="mg-eyebrow">Password reset</p>
        <h1 className="mg-display" style={{ fontSize: 36, margin: '10px 0 8px' }}>
          Forgot your<br /><em>password?</em>
        </h1>
        <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 28px', lineHeight: 1.5 }}>
          Enter your email and we&apos;ll send you a reset link.
        </p>

        {sent ? (
          <div className="mg-card" style={{ padding: '24px 20px', textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>📬</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginBottom: 8 }}>Check your email</div>
            <div style={{ fontSize: 14.5, color: 'var(--ink-soft)', lineHeight: 1.5 }}>
              If that email has an account, a reset link is on its way. Links expire after 1 hour.
            </div>
            <Link href="/login" className="mg-btn mg-btn--ghost mg-btn--block" style={{ marginTop: 20 }}>Back to log in</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="mg-field">
              <label className="mg-field-label" htmlFor="email">Email</label>
              <input
                id="email"
                className="mg-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <button className="mg-btn mg-btn--primary mg-btn--block" type="submit" disabled={loading || !email.trim()}>
              {loading ? <span className="mg-spinner" /> : 'Send reset link'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
