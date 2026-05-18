'use client';

import { useState, useEffect } from 'react';
import { Wordmark } from '@/components/ui/wordmark';
import { IconLock } from '@/components/ui/icons';

interface Props {
  profileId: string;
  graduateName: string;
}

const SESSION_KEY = (id: string) => `grad-unlocked-${id}`;

export function PasscodeGate({ profileId, graduateName }: Props) {
  const [visible, setVisible] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unlocked = sessionStorage.getItem(SESSION_KEY(profileId));
    if (!unlocked) setVisible(true);
  }, [profileId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/profiles/verify-passcode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId, passcode }),
    });

    setLoading(false);
    if (res.ok) {
      sessionStorage.setItem(SESSION_KEY(profileId), '1');
      setVisible(false);
    } else {
      setError('Incorrect passcode. Please try again.');
    }
  }

  if (!visible) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'var(--paper)', zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <Wordmark size={22} />
      <div style={{ marginTop: 40, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--champagne)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
          <IconLock size={24} />
        </div>
        <h1 className="mg-display" style={{ fontSize: 30, margin: '0 0 8px' }}>
          {graduateName}&apos;s page is <em>private.</em>
        </h1>
        <p style={{ fontSize: 14.5, color: 'var(--ink-soft)', margin: '0 0 28px', lineHeight: 1.5 }}>
          Enter the passcode to view this graduation page.
        </p>

        {error && (
          <p style={{ fontSize: 13, color: '#dc2626', marginBottom: 12 }}>{error}</p>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 320, margin: '0 auto' }}>
          <input
            className="mg-input"
            type="password"
            value={passcode}
            onChange={e => setPasscode(e.target.value)}
            placeholder="Passcode"
            autoFocus
            autoComplete="off"
          />
          <button type="submit" className="mg-btn mg-btn--primary mg-btn--block" disabled={loading || !passcode}>
            {loading ? <span className="mg-spinner" /> : 'Enter'}
          </button>
        </form>
      </div>
    </div>
  );
}
